# PDFs oficiales de programas — redirecciones

Los 15 PDFs oficiales (14 del plan anterior, colección `mar-2022`, y 1 de Lenguas Extranjeras: Inglés Intercultural) **no se versionan en este repositorio**. Esta carpeta solo contiene esta tabla de redirecciones: cada programa enlaza a su URL oficial (sitio de Ingeniería Informática o Google Drive enlazado desde el CDLE de la UCAB).

`src/data/programs.json` guarda `officialUrl` (sin rutas locales de PDF); la app abre el PDF desde esa URL oficial. Los archivos `*.pdf` de esta carpeta y de `public/programas/pdfs/` están ignorados por git. Los 15 PDFs tienen extracto Markdown en `src/data/program-content/`: 13 se extraen de su capa de texto; 1 (Introducción a la Informática) se copia de la transcripción OCR versionada en `docs/programas/ocr/introduccion-informatica.md`, declarada como `fuente.ocr.archivo` (relativa a `docs/programas/ocr/`) en `docs/programas/fase1-indice.json`; y 1 (Inglés Intercultural) se copia de la transcripción versionada en `docs/programas/transcripciones/ingles-intercultural.md`, declarada como `fuente.transcripcion.archivo` (relativa a `docs/programas/transcripciones/`).

## Regenerar los extractos Markdown

`python scripts/build_programs.py` necesita los PDFs en disco para regenerar `src/data/program-content/*.md` (los 13 extractos de texto y la validación de las 2 transcripciones versionadas). Descárgalos de las URLs oficiales de la tabla y colócalos en `docs/programas/pdfs/` (ignorados por git), o indica otra carpeta con la variable de entorno `UCAB_PROGRAMAS_PDFS_DIR`. Para el PDF de Google Drive usa el nombre lógico `ucab-80011-ingles-intercultural.pdf`. Las transcripciones se editan en `docs/programas/ocr/` y `docs/programas/transcripciones/`; el script las valida y copia, sin ejecutar OCR:

```powershell
mkdir docs/programas/pdfs -Force
# descargar cada PDF desde su URL oficial en docs/programas/pdfs/
python scripts/build_programs.py
# o usar una carpeta externa:
$env:UCAB_PROGRAMAS_PDFS_DIR = "G:\ruta\a\pdfs"
python scripts/build_programs.py
```

Si faltan PDFs o alguna transcripción no cumple la validación, el script falla de forma explícita. El script no copia PDFs a `public/`.

## Tabla de redirecciones (15 PDFs)

| Archivo PDF (nombre lógico) | Materia (`subjectId`) | Código histórico | Estado | Págs. | URL oficial |
| --- | --- | --- | --- | --- | --- |
| mar-2022-algoritmos-y-programacion-i.pdf | Algoritmos y Programación I (`sub_algoritmos-programacion-i`) | INFO 00037 | `disponible` | 4 | https://ingenieria.ucab.edu.ve/informatica/wp-content/uploads/sites/4/2022/01/mar-2022-algoritmos-y-programacion-i.pdf |
| mar-2022-algoritmos-y-programacion-ii.pdf | Algoritmos y Programación II (`sub_algoritmos-programacion-ii`) | INFO 00061 | `disponible` | 4 | https://ingenieria.ucab.edu.ve/informatica/wp-content/uploads/sites/4/2022/01/mar-2022-algoritmos-y-programacion-ii.pdf |
| mar-2022-calculo-i.pdf | Cálculo I (`sub_calculo-i`) | FING 00001 | `disponible` | 4 | https://ingenieria.ucab.edu.ve/informatica/wp-content/uploads/sites/4/2022/01/mar-2022-calculo-i.pdf |
| mar-2022-calculo-ii.pdf | Cálculo II (`sub_calculo-ii`) | FING 00002 | `disponible` | 5 | https://ingenieria.ucab.edu.ve/informatica/wp-content/uploads/sites/4/2022/01/mar-2022-calculo-ii.pdf |
| mar-2022-comprension-y-produccion-de-textos.pdf | Comprensión y Producción de Textos (`sub_comprension-produccion-textos`) | FING 00006 | `disponible` | 4 | https://ingenieria.ucab.edu.ve/informatica/wp-content/uploads/sites/4/2022/01/mar-2022-comprension-y-produccion-de-textos.pdf |
| mar-2022-fisica-general.pdf | Física General (`sub_fisica-general`) | FING 00011 | `disponible` | 3 | https://ingenieria.ucab.edu.ve/informatica/wp-content/uploads/sites/4/2022/01/mar-2022-fisica-general.pdf |
| mar-2022-geometria-plana-y-trigonometria.pdf | Geometría Plana y Trigonometría (`sub_geometria-plana-trigonometria`) | UCAB 00007 | `disponible` | 4 | https://ingenieria.ucab.edu.ve/informatica/wp-content/uploads/sites/4/2022/01/mar-2022-geometria-plana-y-trigonometria.pdf |
| mar-2022-identidad-liderazgo-y-compromiso-i.pdf | Identidad, Liderazgo y Compromiso I (`sub_identidad-liderazgo-compromiso-i`) | UCAB 00001 | `disponible` | 13 | https://ingenieria.ucab.edu.ve/informatica/wp-content/uploads/sites/4/2022/01/mar-2022-identidad-liderazgo-y-compromiso-i.pdf |
| mar-2022-identidad-liderazgo-y-compromiso-ii.pdf | Identidad, Liderazgo y Compromiso II (`sub_identidad-liderazgo-compromiso-ii`) | UCAB 00002 | `disponible` | 12 | https://ingenieria.ucab.edu.ve/informatica/wp-content/uploads/sites/4/2022/01/mar-2022-identidad-liderazgo-y-compromiso-ii.pdf |
| mar-2022-innovacion-y-emprendimiento.pdf | Innovación y Emprendimiento (`sub_innovacion-emprendimiento`) | UCAB 00008 | `disponible` | 4 | https://ingenieria.ucab.edu.ve/informatica/wp-content/uploads/sites/4/2022/01/mar-2022-innovacion-y-emprendimiento.pdf |
| mar-2022-introduccion-a-la-informatica.pdf | Introducción a la Informática (`sub_introduccion-informatica`) | INFO 00020 | `disponible` | 4 | https://ingenieria.ucab.edu.ve/informatica/wp-content/uploads/sites/4/2022/01/mar-2022-introduccion-a-la-informatica.pdf |
| mar-2022-logica-computacional.pdf | Lógica Computacional (`sub_logica-computacional`) | INFO 00038 | `disponible` | 4 | https://ingenieria.ucab.edu.ve/informatica/wp-content/uploads/sites/4/2022/08/mar-2022-logica-computacional.pdf |
| mar-2022-matematica-basica.pdf | Matemática Básica (`sub_matematica-basica`) | FING 00018 | `disponible` | 4 | https://ingenieria.ucab.edu.ve/informatica/wp-content/uploads/sites/4/2022/01/mar-2022-matematica-basica.pdf |
| mar-2022-matematicas-discretas.pdf | Matemáticas Discretas (`sub_matematicas-discretas`) | INFO 00060 | `disponible` | 4 | https://ingenieria.ucab.edu.ve/informatica/wp-content/uploads/sites/4/2022/01/mar-2022-matematicas-discretas.pdf |
| ucab-80011-ingles-intercultural.pdf | Inglés Intercultural (`sub_electiva-ingles-intercultural`) | UCAB 80011 | `disponible` | 4 | https://drive.google.com/file/d/169C6UTJQkKGkg2b5IVy_KbrYb2URVvVh/view |
