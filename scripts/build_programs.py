#!/usr/bin/env python
"""Genera el dataset de programas oficiales y los extractos Markdown de los PDFs.

Fuentes (versionadas en docs/programas/):
  - fase1-indice.json            índice de Fase 1 (55 materias de pregrado)
  - programas-plan-202415.json   52 fichas oficiales del plan 202415 (post type `programa`)
  - ocr/                         transcripción OCR versionada de PDFs escaneados
  - transcripciones/             transcripciones fieles versionadas (acentos normalizados)
  - pdfs/README.md               redirecciones a las URLs oficiales de los 15 PDFs

Los 15 PDFs oficiales (14 del plan anterior, colección `mar-2022`, y 1 de Lenguas
Extranjeras alojado en Google Drive) no se versionan en el repositorio. Para
regenerar sus extractos hay que descargarlos de las URLs oficiales listadas en
docs/programas/pdfs/README.md y colocarlos en docs/programas/pdfs/ (ignorados por
git) o en la carpeta indicada por la variable de entorno UCAB_PROGRAMAS_PDFS_DIR.
Los PDFs sin capa de texto o con capa de texto corrupta se alimentan de la
transcripción versionada que indica `fuente.ocr.archivo` o
`fuente.transcripcion.archivo`, que el script valida y copia a
src/data/program-content/.

Salidas:
  - src/data/programs.json
  - src/data/program-content/*.md   (15 PDFs: 13 con capa de texto, 1 por OCR y 1 por transcripción)
  - docs/programas/pdfs/README.md   (tabla de redirecciones, sin PDFs)
  - public/programas/pdfs/README.md (tabla de redirecciones, sin PDFs)

Uso:
  python scripts/build_programs.py
  $env:UCAB_PROGRAMAS_PDFS_DIR = "G:\\ruta\\a\\pdfs"; python scripts/build_programs.py

El script falla de forma explícita si encuentra anomalías de estructura en las
fuentes (unidades vacías, enlaces faltantes, PDFs sin texto no marcados, etc.) o
si faltan los PDFs locales necesarios para regenerar los extractos.
"""

from __future__ import annotations

import json
import math
import os
import re
import sys
from pathlib import Path
from typing import Any

import pymupdf
from bs4 import BeautifulSoup, NavigableString, Tag

ROOT = Path(__file__).resolve().parents[1]
PROGRAMAS_DIR = ROOT / "docs" / "programas"
OCR_DIR = PROGRAMAS_DIR / "ocr"
TRANSCRIPCIONES_DIR = PROGRAMAS_DIR / "transcripciones"
DOCS_PDFS_DIR = PROGRAMAS_DIR / "pdfs"
_ENV_PDFS_DIR = os.environ.get("UCAB_PROGRAMAS_PDFS_DIR", "").strip()
if _ENV_PDFS_DIR:
    PDFS_DIR = Path(_ENV_PDFS_DIR).expanduser()
    if not PDFS_DIR.is_absolute():
        PDFS_DIR = (ROOT / PDFS_DIR).resolve()
else:
    PDFS_DIR = DOCS_PDFS_DIR
OUT_JSON = ROOT / "src" / "data" / "programs.json"
OUT_CONTENT_DIR = ROOT / "src" / "data" / "program-content"
OUT_DOCS_PDFS_README = DOCS_PDFS_DIR / "README.md"
OUT_PUBLIC_PDFS_README = ROOT / "public" / "programas" / "pdfs" / "README.md"

BULLET_CHARS = "•\uf0b7▪◦‣"

GENERIC_NOTES = {
    "PDF oficial del plan anterior (publicado en el sitio en 2022).",
    "El sitio oficial publica este programa como ficha estructurada (post type `programa`), no como PDF; nombre, curso, créditos, unidades temáticas, resumen y bibliografía se verificaron en la ficha oficial y su API REST.",
}


SECTION_TITLE = re.compile(
    r"^(?:"
    r"DATOS\s+GENERALES"
    r"|JUSTIFICACI[OÓ]N"
    r"|CONTRIBUCI[OÓ]N\s+DE\s+LA\s+ASIGNATURA\s+AL\s+DESARROLLO\s+DE\s+LAS\s+COMPETENCIAS"
    r"|UNIDADES\s+TEM[ÁA]TICAS(?:\s*\(.*\))?"
    r"|ESTRATEGIAS?\s+DE\s+ENSE[ÑN]ANZA\s+Y\s+(?:DE\s+)?APRENDIZAJE"
    r"|ESTRATEGIAS?\s+DE\s+EVALUACI[OÓ]N"
    r"|REFERENCIAS\s+BIBLIOGR[ÁA]FICAS"
    r"|BIBLIOGRAF[ÍI]A\s+RECOMENDADA"
    r")\s*$",
    re.IGNORECASE,
)
ROMAN_HEADING = re.compile(r"^((?:I|II|III|IV|V|VI|VII|VIII|IX|X)+)\.?\s*[-–—]\s*(.+)$")
NUMBERED_HEADING = re.compile(r"^(\d)\.\s+(.+)$")
OUTLINE_ITEM = re.compile(r"^(\d+(?:\.\d+)*\.?|[a-z]\)|[A-Z]\))\s+(.+)$")
UNIT_HEADING = re.compile(r"^UNIDAD\s+(?:TEM[ÁA]TICA\s+)?[IVXLC\d]+\.?\s*$", re.IGNORECASE)


def clean_spaces(value: str) -> str:
    value = value.replace("\u00a0", " ").replace("\ufeff", "")
    return re.sub(r"\s+", " ", value).strip()


def clean_note(value: str) -> str:
    value = value.replace("`", "")
    return clean_spaces(value)


GENERIC_NOTES_CLEAN = {clean_note(note) for note in GENERIC_NOTES}


def parse_units(html: str) -> list[dict[str, Any]] | None:
    """Convierte el HTML de `unidades_tematicas` en unidades con items anidados."""
    if not html or not html.strip():
        return None

    soup = BeautifulSoup(html, "html.parser")

    def direct_text(node: Tag) -> str:
        parts: list[str] = []
        for child in node.children:
            if isinstance(child, NavigableString):
                parts.append(str(child))
            elif isinstance(child, Tag) and child.name not in ("ul", "ol"):
                parts.append(child.get_text(" "))
        return clean_spaces(" ".join(parts))

    def parse_list(list_tag: Tag) -> list[dict[str, Any]]:
        items: list[dict[str, Any]] = []
        for li in list_tag.find_all("li", recursive=False):
            text = direct_text(li) or clean_spaces(li.get_text(" "))
            item: dict[str, Any] = {"text": text}
            children: list[dict[str, Any]] = []
            for child_list in li.find_all(["ul", "ol"], recursive=False):
                children.extend(parse_list(child_list))
            if children:
                item["children"] = children
            items.append(item)
        return items

    units: list[dict[str, Any]] = []
    current: dict[str, Any] | None = None

    for node in soup.contents:
        if isinstance(node, NavigableString):
            text = clean_spaces(str(node))
            if not text:
                continue
            if current is None:
                current = {"title": text, "items": []}
                units.append(current)
            else:
                current["title"] = clean_spaces(f"{current['title']} {text}")
        elif isinstance(node, Tag):
            if node.name in ("strong", "b"):
                text = clean_spaces(node.get_text())
                if re.match(r"^Unidad\s+Tem", text, re.IGNORECASE):
                    current = {"title": text, "items": []}
                    units.append(current)
                elif current is not None:
                    current["title"] = clean_spaces(f"{current['title']} {text}")
                else:
                    raise ValueError(f"Texto en negrita antes de la primera unidad: {text!r}")
            elif node.name in ("ol", "ul"):
                if current is None:
                    raise ValueError("Lista temática antes de la primera unidad")
                current["items"].extend(parse_list(node))
            elif node.name in ("br", "p", "div", "span"):
                text = clean_spaces(node.get_text(" "))
                if not text:
                    continue
                if current is None:
                    raise ValueError(f"Contenido inesperado antes de la primera unidad: {text[:60]!r}")
                if node.name == "p":
                    current["items"].append({"text": text})
                else:
                    current["title"] = clean_spaces(f"{current['title']} {text}")
            else:
                raise ValueError(f"Etiqueta HTML no esperada en unidades_tematicas: <{node.name}>")

    if not units:
        raise ValueError("HTML de unidades_tematicas sin unidades")

    for unit in units:
        if not unit["title"] or not unit["items"]:
            raise ValueError(f"Unidad incompleta: {unit!r}")
        if "<" in unit["title"] or ">" in unit["title"]:
            raise ValueError(f"HTML residual en título de unidad: {unit['title']!r}")
        for item in unit["items"]:
            if not item["text"] or "<" in item["text"] or ">" in item["text"]:
                raise ValueError(f"Item inválido en {unit['title']!r}: {item!r}")
    return units


# ---------- PDF -> Markdown ----------


def is_section_heading(line: str) -> bool:
    stripped = clean_spaces(line)
    if len(stripped) > 150:
        return False
    match = ROMAN_HEADING.match(stripped)
    if match and SECTION_TITLE.match(match.group(2)):
        return True
    match = NUMBERED_HEADING.match(stripped)
    if match and SECTION_TITLE.match(match.group(2)):
        return True
    return False


def normalize_line(raw: str) -> str:
    line = raw.replace("\u00a0", " ").replace("\t", " ").rstrip()
    line = re.sub(r"[ ]{2,}", " ", line)
    return line.strip()


def escape_outline(line: str) -> str:
    """Evita que Markdown interprete '1. texto' como lista ordenada y renombre."""
    return re.sub(r"^(\d+)\.(\s)", r"\1\\.\2", line, count=1)


# Por defecto se respeta el orden del flujo de texto del PDF ("stream"), que en
# estos documentos conserva mejor el orden de lectura. En los PDFs con tablas
# a dos columnas cuyo flujo viene desordenado se ordena por coordenadas ("sort").
PDF_SORT_MODE_FILES = {
    "mar-2022-algoritmos-y-programacion-i.pdf",
    "mar-2022-algoritmos-y-programacion-ii.pdf",
    "mar-2022-matematica-basica.pdf",
    "mar-2022-matematicas-discretas.pdf",
}


def pdf_to_markdown(pdf_path: Path, title: str) -> tuple[str, int]:
    doc = pymupdf.open(pdf_path)
    page_count = doc.page_count
    pages_lines: list[list[str]] = []
    fingerprint_pages: dict[str, set[int]] = {}
    sort_mode = pdf_path.name in PDF_SORT_MODE_FILES

    for page_index, page in enumerate(doc):
        text = page.get_text(sort=sort_mode)
        raw_lines = [normalize_line(line) for line in text.splitlines()]
        lines = [
            line
            for line in raw_lines
            if line
            and not re.fullmatch(r"P[áa]gina\s+\d+(\s+de\s+\d+)?", line, re.IGNORECASE)
            and not re.fullmatch(r"\d{1,2}", line)
        ]
        pages_lines.append(lines)
        for line in lines:
            if is_section_heading(line):
                continue
            fingerprint = re.sub(r"\s+", "", line).lower()
            if len(fingerprint) >= 8:
                fingerprint_pages.setdefault(fingerprint, set()).add(page_index)

    threshold = max(2, math.ceil(page_count * 0.5))
    repeated = {
        fingerprint
        for fingerprint, pages in fingerprint_pages.items()
        if len(pages) >= threshold
    }

    blocks: list[str] = []
    seen_headings: set[str] = set()

    block_type = "none"  # none | para | bullet | outline | strong
    block_lines: list[str] = []
    pending_bullet = False

    def flush() -> None:
        nonlocal block_type, block_lines
        if block_type == "none" or not block_lines:
            block_type, block_lines = "none", []
            return
        if block_type == "para":
            blocks.append(" ".join(block_lines))
        elif block_type == "strong":
            blocks.append(f"**{' '.join(block_lines)}**")
        elif block_type == "bullet":
            blocks.append("\n".join(block_lines))
        elif block_type == "outline":
            blocks.append("\n".join(f"{escape_outline(line)}  " for line in block_lines))
        block_type, block_lines = "none", []

    def start(kind: str, text: str) -> None:
        nonlocal block_type, block_lines
        flush()
        block_type = kind
        block_lines = [text]

    for page_index, lines in enumerate(pages_lines):
        if page_index > 0:
            flush()
        for line in lines:
            fingerprint = re.sub(r"\s+", "", line).lower()
            if fingerprint in repeated:
                continue

            if is_section_heading(line):
                flush()
                key = clean_spaces(line).lower()
                if key not in seen_headings:
                    seen_headings.add(key)
                    blocks.append(f"## {clean_spaces(line)}")
                pending_bullet = False
                continue

            stripped = line.lstrip()
            if stripped and stripped[0] in BULLET_CHARS:
                rest = clean_spaces(stripped.lstrip(BULLET_CHARS))
                if not rest:
                    flush()
                    pending_bullet = True
                    continue
                if block_type != "bullet":
                    start("bullet", f"- {rest}")
                else:
                    block_lines.append(f"- {rest}")
                pending_bullet = False
                continue

            if pending_bullet:
                if block_type != "bullet":
                    start("bullet", f"- {clean_spaces(stripped)}")
                else:
                    block_lines.append(f"- {clean_spaces(stripped)}")
                pending_bullet = False
                continue

            if re.match(r"^o\s+\S", stripped) and block_type == "bullet":
                block_lines.append(f"  - {clean_spaces(stripped[1:])}")
                continue

            if UNIT_HEADING.match(stripped):
                start("strong", clean_spaces(stripped))
                continue

            if OUTLINE_ITEM.match(stripped):
                if block_type != "outline":
                    start("outline", stripped)
                else:
                    block_lines.append(stripped)
                continue

            if block_type in ("para", "outline", "strong"):
                block_lines.append(stripped)
            elif block_type == "bullet":
                block_lines[-1] = f"{block_lines[-1]} {stripped}"
            else:
                start("para", stripped)

    flush()
    markdown = f"# {title}\n\n" + "\n\n".join(blocks) + "\n"
    return markdown, page_count


def _load_versioned_transcript(
    fuente: dict[str, Any],
    key: str,
    base_dir: Path,
    base_label: str,
    title: str,
    subject_id: str,
    kind_label: str,
) -> str:
    """Valida y devuelve una transcripción versionada de un PDF oficial."""
    config = fuente.get(key)
    if not isinstance(config, dict):
        raise ValueError(f"Configuración {key} inválida para {subject_id}: se esperaba un objeto")
    archivo = str(config.get("archivo") or "").strip()
    if not archivo:
        raise ValueError(f"Falta fuente.{key}.archivo para {subject_id}")
    relative = Path(archivo)
    if relative.is_absolute() or ".." in relative.parts:
        raise ValueError(f"Ruta {key} fuera de {base_label}: {archivo!r}")
    transcript_path = (base_dir / relative).resolve()
    if base_dir.resolve() not in transcript_path.parents:
        raise ValueError(f"Ruta {key} fuera de {base_label}: {archivo!r}")
    if not transcript_path.is_file():
        raise FileNotFoundError(
            f"No se encontró la {kind_label} {transcript_path} para {subject_id}; "
            f"está versionada en {base_label} y es la fuente del extracto."
        )
    markdown = transcript_path.read_text(encoding="utf-8").replace("\r\n", "\n").replace("\r", "\n")
    markdown = markdown.rstrip("\n") + "\n"
    lines = markdown.splitlines()
    expected_heading = f"# {title}"
    first_line = lines[0] if lines else ""
    if first_line != expected_heading:
        raise ValueError(
            f"La {kind_label} de {subject_id} debe iniciar con {expected_heading!r}; "
            f"inicia con {first_line!r}"
        )
    if len(markdown) < 500:
        raise ValueError(f"El extracto de {kind_label} de {subject_id} es sospechosamente corto")
    if sum(1 for line in lines if line.startswith("## ")) < 1:
        raise ValueError(f"La {kind_label} de {subject_id} no contiene secciones '## '")
    return markdown


def load_ocr_markdown(fuente: dict[str, Any], title: str, subject_id: str) -> str:
    """Valida y devuelve la transcripción OCR versionada de un PDF escaneado."""
    return _load_versioned_transcript(
        fuente,
        "ocr",
        OCR_DIR,
        "docs/programas/ocr/",
        title,
        subject_id,
        "transcripción OCR",
    )


def load_transcripcion_markdown(fuente: dict[str, Any], title: str, subject_id: str) -> str:
    """Valida y devuelve una transcripción fiel versionada (acentos normalizados)."""
    return _load_versioned_transcript(
        fuente,
        "transcripcion",
        TRANSCRIPCIONES_DIR,
        "docs/programas/transcripciones/",
        title,
        subject_id,
        "transcripción",
    )


# ---------- Construcción del dataset ----------


def ensure_local_pdfs(index: dict[str, Any]) -> list[str]:
    """Verifica antes de tocar salidas que estén los PDFs locales requeridos."""
    required: list[str] = []
    for entry in index["entradas"]:
        fuente = entry.get("fuente") or {}
        if fuente.get("tipo") == "pdf":
            required.append(Path(fuente["archivoLocal"]).name)
    missing = [name for name in required if not (PDFS_DIR / name).is_file()]
    if missing:
        raise FileNotFoundError(
            f"Faltan {len(missing)} de {len(required)} PDFs oficiales en {PDFS_DIR}: "
            f"{', '.join(missing)}. Los PDFs oficiales no se versionan en este "
            "repositorio; descárgalos de las URLs oficiales de "
            "docs/programas/pdfs/README.md o define UCAB_PROGRAMAS_PDFS_DIR "
            "apuntando a una carpeta local que los contenga."
        )
    return required


def md_cell(value: Any) -> str:
    return str(value).replace("|", "\\|").replace("\n", " ").strip()


def render_pdfs_readme(
    programs: list[dict[str, Any]],
    pdf_names: dict[str, str],
    codigos: dict[str, str],
    *,
    public: bool,
) -> str:
    """Genera la tabla de redirecciones de los 15 PDFs oficiales a su URL."""
    pdfs = sorted(
        (program for program in programs if program.get("kind") == "pdf"),
        key=lambda program: pdf_names[program["subjectId"]],
    )
    if len(pdfs) != 15:
        raise ValueError(f"Se esperaban 15 programas PDF para el README, hay {len(pdfs)}")

    if public:
        intro = [
            "# Programas oficiales en PDF — redirecciones",
            "",
            "Los 15 PDFs oficiales (14 del plan anterior, colección `mar-2022`, y 1 de "
            "Lenguas Extranjeras: Inglés Intercultural) **no se almacenan en este "
            "repositorio ni se sirven como copias locales**. Esta carpeta solo conserva "
            "esta tabla de redirecciones: cada programa enlaza a su fuente oficial "
            "(sitio de Ingeniería Informática o Google Drive enlazado desde el CDLE de "
            "la UCAB).",
            "",
            "La app usa el campo `officialUrl` de `src/data/programs.json` para abrir "
            "directamente el PDF en su URL oficial. Los 15 PDFs tienen además un extracto "
            "Markdown en `src/data/program-content/`: 13 generados desde su capa de "
            "texto, 1 transcrito por OCR fiel al PDF escaneado (Introducción a la "
            "Informática) y 1 con transcripción fiel de acentos normalizados (Inglés "
            "Intercultural).",
        ]
    else:
        intro = [
            "# PDFs oficiales de programas — redirecciones",
            "",
            "Los 15 PDFs oficiales (14 del plan anterior, colección `mar-2022`, y 1 de "
            "Lenguas Extranjeras: Inglés Intercultural) **no se versionan en este "
            "repositorio**. Esta carpeta solo contiene esta tabla de redirecciones: "
            "cada programa enlaza a su URL oficial (sitio de Ingeniería Informática o "
            "Google Drive enlazado desde el CDLE de la UCAB).",
            "",
            "`src/data/programs.json` guarda `officialUrl` (sin rutas locales de PDF); "
            "la app abre el PDF desde esa URL oficial. Los archivos `*.pdf` de esta "
            "carpeta y de `public/programas/pdfs/` están ignorados por git. Los 15 PDFs "
            "tienen extracto Markdown en `src/data/program-content/`: 13 se extraen de "
            "su capa de texto; 1 (Introducción a la Informática) se copia de la "
            "transcripción OCR versionada en "
            "`docs/programas/ocr/introduccion-informatica.md`, declarada como "
            "`fuente.ocr.archivo` (relativa a `docs/programas/ocr/`) en "
            "`docs/programas/fase1-indice.json`; y 1 (Inglés Intercultural) se copia de "
            "la transcripción versionada en "
            "`docs/programas/transcripciones/ingles-intercultural.md`, declarada como "
            "`fuente.transcripcion.archivo` (relativa a "
            "`docs/programas/transcripciones/`).",
            "",
            "## Regenerar los extractos Markdown",
            "",
            "`python scripts/build_programs.py` necesita los PDFs en disco para "
            "regenerar `src/data/program-content/*.md` (los 13 extractos de texto y la "
            "validación de las 2 transcripciones versionadas). Descárgalos de las URLs "
            "oficiales de la tabla y colócalos en `docs/programas/pdfs/` (ignorados por "
            "git), o indica otra carpeta con la variable de entorno "
            "`UCAB_PROGRAMAS_PDFS_DIR`. Para el PDF de Google Drive usa el nombre lógico "
            "`ucab-80011-ingles-intercultural.pdf`. Las transcripciones se editan en "
            "`docs/programas/ocr/` y `docs/programas/transcripciones/`; el script las "
            "valida y copia, sin ejecutar OCR:",
            "",
            "```powershell",
            'mkdir docs/programas/pdfs -Force',
            "# descargar cada PDF desde su URL oficial en docs/programas/pdfs/",
            "python scripts/build_programs.py",
            "# o usar una carpeta externa:",
            '$env:UCAB_PROGRAMAS_PDFS_DIR = "G:\\ruta\\a\\pdfs"',
            "python scripts/build_programs.py",
            "```",
            "",
            "Si faltan PDFs o alguna transcripción no cumple la validación, el script "
            "falla de forma explícita. El script no copia PDFs a `public/`.",
        ]

    lines = [
        *intro,
        "",
        f"## Tabla de redirecciones ({len(pdfs)} PDFs)",
        "",
        "| Archivo PDF (nombre lógico) | Materia (`subjectId`) | Código histórico | Estado | Págs. | URL oficial |",
        "| --- | --- | --- | --- | --- | --- |",
    ]
    for program in pdfs:
        status = program["status"]
        status_label = (
            "`pendiente_ocr` (pendiente de OCR)"
            if status == "pendiente_ocr"
            else f"`{status}`"
        )
        subject_id = program["subjectId"]
        lines.append(
            "| "
            + " | ".join(
                [
                    md_cell(pdf_names[subject_id]),
                    md_cell(f"{program['title']} (`{subject_id}`)"),
                    md_cell(codigos.get(subject_id, "—")),
                    status_label,
                    md_cell(program["pageCount"]),
                    md_cell(program["officialUrl"]),
                ]
            )
            + " |"
        )
    lines.append("")
    return "\n".join(lines)


def build() -> None:
    index = json.loads((PROGRAMAS_DIR / "fase1-indice.json").read_text(encoding="utf-8"))
    fichas = json.loads(
        (PROGRAMAS_DIR / "programas-plan-202415.json").read_text(encoding="utf-8")
    )
    fichas_by_id = {ficha["id"]: ficha for ficha in fichas}

    ensure_local_pdfs(index)

    OUT_CONTENT_DIR.mkdir(parents=True, exist_ok=True)

    # Limpiar extractos previos para que no queden archivos huérfanos.
    for old in OUT_CONTENT_DIR.glob("*.md"):
        old.unlink()

    programs: list[dict[str, Any]] = []
    markdown_refs: set[str] = set()
    pdf_names: dict[str, str] = {}

    for entry in index["entradas"]:
        subject_id: str = entry["subjectId"]
        fuente = entry["fuente"]
        plan: str = entry["plan"]
        notes = [
            clean_note(note)
            for note in entry.get("notas", [])
            if clean_note(note) and clean_note(note) not in GENERIC_NOTES_CLEAN
        ]
        if fuente and fuente.get("tipo") == "pdf":
            notes = [
                note
                for note in notes
                if not note.startswith("Vigencia indicada en el PDF:")
            ]
        related = []
        for rel in entry.get("fuentesRelacionadas", []):
            label = clean_note(rel.get("label") or rel.get("titulo") or rel.get("url") or "")
            url = rel.get("url")
            if not label or not url:
                continue
            item: dict[str, Any] = {"label": label, "url": url}
            if rel.get("nota"):
                item["note"] = clean_note(rel["nota"])
            related.append(item)

        if not fuente:
            program: dict[str, Any] = {
                "subjectId": subject_id,
                "status": "no_localizado",
                "plan": plan,
                "title": clean_spaces(entry["asignatura"]),
                "notes": notes,
            }
            if related:
                program["relatedSources"] = related
            programs.append(program)
            continue

        if fuente["tipo"] == "ficha_programa":
            ficha = fichas_by_id.get(fuente["postId"])
            if ficha is None:
                raise ValueError(f"No se encontró la ficha postId={fuente['postId']} para {subject_id}")
            units = parse_units(ficha.get("unidades_tematicas", ""))
            if not units:
                raise ValueError(f"Ficha sin unidades temáticas: {subject_id}")
            summary = clean_spaces(ficha.get("resumen", ""))
            references = [
                clean_spaces(part)
                for part in re.split(r"\r?\n\s*\r?\n", ficha.get("referencias_bibliograficas", ""))
                if clean_spaces(part)
            ]
            credits_raw = str(ficha.get("creditos") or "").strip()
            hours = {
                "theory": int(ficha["horas_teoria"]) if str(ficha.get("horas_teoria", "")).strip() else None,
                "practice": int(ficha["horas_practica"]) if str(ficha.get("horas_practica", "")).strip() else None,
                "lab": int(ficha["horas_lab"]) if str(ficha.get("horas_lab", "")).strip() else None,
                "independent": int(ficha["htie"]) if str(ficha.get("htie", "")).strip() else None,
            }
            program = {
                "subjectId": subject_id,
                "status": "disponible",
                "kind": "ficha",
                "plan": plan,
                "title": clean_spaces(ficha["title"]),
                "officialCourse": str(ficha["course"]).strip(),
                "officialCredits": int(credits_raw) if credits_raw.isdigit() else None,
                "vigencia": str(ficha.get("vigente_desde", "")).strip(),
                "sourceFormat": clean_spaces(fuente.get("formato", "")),
                "officialUrl": fuente["url"],
                "summary": summary,
                "units": units,
                "hours": hours,
            }
            if references:
                program["references"] = references
            prerequisites = clean_spaces(ficha.get("prerrequisitos_uc", ""))
            if prerequisites:
                program["prerequisites"] = prerequisites
            learning_raw = ficha.get("estrategias_de_aprendizaje") or []
            evaluation_raw = ficha.get("estrategias_de_evaluacion") or []
            if not isinstance(learning_raw, list):
                learning_raw = []
            if not isinstance(evaluation_raw, list):
                evaluation_raw = []
            learning = [
                clean_spaces(strategy["name"])
                for strategy in learning_raw
                if isinstance(strategy, dict) and strategy.get("name")
            ]
            evaluation = [
                clean_spaces(strategy["name"])
                for strategy in evaluation_raw
                if isinstance(strategy, dict) and strategy.get("name")
            ]
            if learning:
                program["learningStrategies"] = learning
            if evaluation:
                program["evaluationStrategies"] = evaluation
            if program["officialCredits"] is None:
                program.pop("officialCredits")
            if not program["vigencia"]:
                program.pop("vigencia")
            if notes:
                program["notes"] = notes
            if related:
                program["relatedSources"] = related
            programs.append(program)
            continue

        if fuente["tipo"] == "pdf":
            pdf_name = Path(fuente["archivoLocal"]).name
            local_pdf = PDFS_DIR / pdf_name
            if not local_pdf.is_file():
                raise FileNotFoundError(
                    f"PDF local no encontrado: {local_pdf}. Los PDFs oficiales no se "
                    "versionan en este repositorio; descárgalos de las URLs oficiales "
                    "de docs/programas/pdfs/README.md o define "
                    "UCAB_PROGRAMAS_PDFS_DIR con una carpeta local que los contenga."
                )
            has_text = bool(fuente.get("textoExtraido"))
            has_ocr = fuente.get("ocr") is not None
            has_transcripcion = fuente.get("transcripcion") is not None
            extract_modes = [
                name
                for name, flag in (
                    ("textoExtraido", has_text),
                    ("ocr", has_ocr),
                    ("transcripcion", has_transcripcion),
                )
                if flag
            ]
            if len(extract_modes) > 1:
                raise ValueError(
                    f"{subject_id} declara más de una fuente de extracto: "
                    f"{', '.join(extract_modes)}"
                )
            title = clean_spaces(fuente.get("titulo") or entry["asignatura"])
            program = {
                "subjectId": subject_id,
                "status": "disponible"
                if (has_text or has_ocr or has_transcripcion)
                else "pendiente_ocr",
                "kind": "pdf",
                "plan": plan,
                "title": title,
                "vigencia": clean_spaces(fuente.get("vigencia") or "No indicada en el PDF"),
                "sourceFormat": clean_spaces(fuente.get("formato") or "PDF oficial"),
                "officialUrl": fuente["url"],
                "pageCount": int(fuente["paginas"]),
            }
            pdf_names[subject_id] = pdf_name
            slug = subject_id.removeprefix("sub_")
            markdown: str | None = None
            if has_text:
                markdown, page_count = pdf_to_markdown(local_pdf, title)
                if len(markdown) < 500:
                    raise ValueError(f"Extracto Markdown sospechosamente corto para {subject_id}")
                if page_count != int(fuente["paginas"]):
                    raise ValueError(f"Páginas inconsistentes para {subject_id}")
            elif has_ocr or has_transcripcion:
                if has_ocr:
                    markdown = load_ocr_markdown(fuente, title, subject_id)
                else:
                    markdown = load_transcripcion_markdown(fuente, title, subject_id)
                with pymupdf.open(local_pdf) as doc:
                    page_count = doc.page_count
                if page_count != int(fuente["paginas"]):
                    raise ValueError(f"Páginas inconsistentes para {subject_id}")
            if markdown is not None:
                (OUT_CONTENT_DIR / f"{slug}.md").write_text(markdown, encoding="utf-8", newline="\n")
                markdown_refs.add(f"{slug}.md")
                program["contentRef"] = {"format": "markdown", "ref": f"{slug}.md"}
            if not program["vigencia"]:
                program.pop("vigencia")
            if notes:
                program["notes"] = notes
            if related:
                program["relatedSources"] = related
            programs.append(program)
            continue

        raise ValueError(f"Tipo de fuente desconocido para {subject_id}: {fuente['tipo']}")

    if len(programs) != 55:
        raise ValueError(f"Se esperaban 55 programas de pregrado, hay {len(programs)}")

    status_counts: dict[str, int] = {}
    for program in programs:
        status_counts[program["status"]] = status_counts.get(program["status"], 0) + 1

    dataset = {
        "schemaVersion": 1,
        "generatedAt": index.get("generatedAt", "2026-12-18"),
        "sources": {
            "index": "docs/programas/fase1-indice.json",
            "fichas": "docs/programas/programas-plan-202415.json",
            "pdfs": "docs/programas/pdfs/",
            "note": "Generado por scripts/build_programs.py; no editar a mano.",
        },
        "programs": programs,
    }
    OUT_JSON.write_text(
        json.dumps(dataset, ensure_ascii=False, indent=2) + "\n", encoding="utf-8", newline="\n"
    )

    codigos = {
        entry["subjectId"]: clean_spaces(str(entry.get("codigoHistorico") or "")) or "—"
        for entry in index["entradas"]
    }
    for readme_path, is_public in (
        (OUT_DOCS_PDFS_README, False),
        (OUT_PUBLIC_PDFS_README, True),
    ):
        readme_path.parent.mkdir(parents=True, exist_ok=True)
        readme_path.write_text(
            render_pdfs_readme(programs, pdf_names, codigos, public=is_public),
            encoding="utf-8",
            newline="\n",
        )

    print(f"programas: {len(programs)} -> {OUT_JSON.relative_to(ROOT)}")
    print(f"estados: {status_counts}")
    print(f"extractos markdown: {len(markdown_refs)} -> {OUT_CONTENT_DIR.relative_to(ROOT)}")
    print(
        "READMEs de redirecciones PDF: "
        f"{OUT_DOCS_PDFS_README.relative_to(ROOT)} y "
        f"{OUT_PUBLIC_PDFS_README.relative_to(ROOT)}"
    )


if __name__ == "__main__":
    try:
        build()
    except Exception as exc:  # noqa: BLE001
        print(f"ERROR: {exc}", file=sys.stderr)
        sys.exit(1)
