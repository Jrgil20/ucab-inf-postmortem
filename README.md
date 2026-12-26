# ucab-inf-postmortem

Recorrido real por **Ingeniería Informática en la Universidad Católica Andrés Bello (UCAB, Caracas)**, diseñado como guía para cualquier persona que quiera estudiar informática.

Aquí puedes explorar el orden en que se cursaron las materias, sus **programas oficiales**, **repositorios y proyectos en GitHub** de las materias esenciales y material complementario. Si eres **ucabista**, también tienes acceso a carpetas y documentos en **Google Drive** usando tu correo académico UCAB.

![Vistazo general de ucab-inf-postmortem](docs/screenshots/vistazo.png)

## Qué incluye

- **58 materias en 17 periodos** (55 de pregrado y 3 de extensión): 10 semestrales, 3 en pandemia, 2 intensivos y 2 de extensión, atravesando 4 planes de estudio.
- **53/55 programas oficiales integrados**: 38 fichas del plan 202415 y 15 PDFs oficiales con extracto Markdown (2 materias pendientes sin localizar).
- **Repositorios y proyectos en GitHub**: 28 materias esenciales con 68 enlaces (12 marcados como *Proyecto de la materia* y 56 repositorios/recursos adicionales).
- **Google Drive para ucabistas**: 27 elementos organizados (carpetas raíz, por semestre, por materia y mallas curriculares). Requiere iniciar sesión con correo académico de la UCAB.
- **Material registrado y guías**: extractos y temarios de cuadernos físicos (Álgebra Lineal y Cálculo Vectorial) con 16 guías de estudio revisadas.

## Capturas

### Periodos e histórico académico

Cada periodo se puede expandir para ver el aporte de cada materia, su programa oficial, proyectos y enlaces, además de hitos relevantes.

![Vista de periodos e histórico académico](docs/screenshots/periodos.png)

### Material: repositorios y proyectos en GitHub

En `/#/material?tab=github` se agrupan los enlaces externos por materia, separando el proyecto principal de los demás repositorios y recursos.

![Pestaña de enlaces de GitHub](docs/screenshots/material-github.png)

### Material: Google Drive (ucabistas)

En `/#/material?tab=drive` se organiza el acceso al Drive académico, con aviso explícito de que requiere cuenta institucional UCAB.

![Pestaña de Google Drive para ucabistas](docs/screenshots/material-drive.png)

### Ficha de materia

Cada materia combina su programa oficial con su historial académico, proyectos en GitHub, carpeta en Google Drive (si aplica) y guías complementarias.

![Detalle de la materia Sistemas de Bases de Datos](docs/screenshots/materia-detalle.png)

## Documentación de detalle

- [`docs/material-github.md`](docs/material-github.md) — mapeo de repositorios y proyectos por materia.
- [`docs/material-drive.md`](docs/material-drive.md) — índice de carpetas y archivos de Google Drive (acceso UCAB).
- [`docs/planes-estudio.md`](docs/planes-estudio.md) — evidencia de los 4 planes de estudio cursados.
- [`docs/periodos-pandemia.md`](docs/periodos-pandemia.md) — contraste de periodos con fechas oficiales de pandemia.
- [`docs/programas/fase1-indice.md`](docs/programas/fase1-indice.md) — fuentes y trazabilidad de los programas oficiales.

## Desarrollo local

Sitio estático (React 19 + Vite 8 + TypeScript + Zod + Vitest + Markdown/KaTeX) sin backend ni autenticación. Usa **pnpm**.

```bash
pnpm install
pnpm dev        # servidor local
pnpm test       # pruebas de dominio, dataset y UI
pnpm lint       # oxlint
pnpm typecheck  # tsc -b
pnpm build      # compilación de producción
pnpm preview    # sirve dist/
```

Para regenerar `src/data/programs.json` y los extractos Markdown desde `docs/programas/` (los PDFs oficiales no se versionan):

```bash
python scripts/build_programs.py
```

## Cómo actualizar datos

- **Histórico, materias, enlaces e hitos:** edita `src/data/recap.json`.
- **Carpetas y archivos de Drive:** edita `src/data/drive.ts`.
- **Apuntes y guías en Markdown:** añade archivos en `src/data/content/` y enlázalos vía `contentRef`.
- **Validación y exportación:** `pnpm test` comprueba todas las invariantes; en `/#/ajustes` puedes exportar el dataset validado en JSON.
