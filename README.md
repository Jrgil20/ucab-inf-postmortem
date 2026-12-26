# ucab-inf-postmortem — Postmortem académico

Aplicación web personal de **postmortem académico de Ingeniería Informática en la Universidad Católica Andrés Bello (UCAB, Caracas)**. Con la carga ya cursada y cerrada, reúne el histórico académico, los cuadernos y material de estudio en análisis (temarios, extractos, ejercicios), los temas clave y los hitos hacia el Trabajo Especial de Grado, la etapa laboral y los proyectos. No es un portafolio genérico ni una app de otra carrera.

## Estado actual (Fase 2 + integración de programas)

- Identidad visible en todas las rutas: `UCAB · Ingeniería Informática · Caracas`.
- Secciones: **Vistazo**, **Periodos** (histórico agrupado por periodo, con búsqueda, filtros por plan/periodo, periodos colapsables e hitos por periodo visibles en cada uno; ruta `/#/periodos`, redirige `/#/materias`), **Planes** (`/#/planes`), **Material** (`/#/material`, antes `/#/cuadernos`, con pestañas **Material registrado** y **Enlaces de GitHub** y filtros propios por pestaña), **Después de la carga** (`/#/cierre`, visible en la navegación por el hito de cierre de CodeMentor) y **Ajustes**. El Vistazo resume planes de estudio y periodos por tipo (semestrales, intensivos, pandemia y extensión).
- **Histórico académico UCAB (No Oficial)** en el mismo orden en que se ve en el récord, ya depurado para la vista:
  - 17 periodos (10 semestrales regulares, 3 de pandemia, 2 intensivos y 2 de extensión), 58 materias únicas y 58 registros: una aparición por materia, en el periodo en que se cursó. Los intentos reprobados y el periodo que quedó vacío no se muestran.
  - La UI de postmortem no muestra estado de aprobación: cada materia figura en su periodo con sus créditos como referencia. Solo se conservan las calificaciones numéricas de 17 o más (14 registros); el resto no almacena nota.
  - **El periodo intensivo es distinto del semestral regular:** `periodType` (`semestral` | `intensivo`) se declara en el dataset; `202420` (Intensivo Feb 2024) y `202630` (Intensivo Ago-2026) se marcan como `intensivo`, se cuentan aparte en el Vistazo y se etiquetan como **Intensivo** en Materias y en el historial de cada materia.
  - **Tag `pandemia` contrastado con fechas oficiales:** los periodos `per_2019-2020_abr-ago`, `per_2020-2021_oct-feb` y `per_2021-2022_oct-feb` llevan `tags: ["pandemia"]` y badge **Pandemia**; el semestre Abr/Ago 2021-2022 queda fuera por ser el primero completamente presencial (25/04/2022). Evidencia en `docs/periodos-pandemia.md`.
  - **4 planes de estudio cursados** (sección **Planes**): `plan_2015-2019` (plan por competencias 2015 / malla 2019, «PN8» en el récord, 4 periodos), `plan_2022-sep` (2022-SEP / 202315 «Plan Transitorio», 2 periodos), `plan_202415` (8 semestres, 265 UC, 8 periodos: `202415` a `202630`) y `plan_202415-2026` (ajuste CU 23/06/2026, vigente desde `202715`; 1 periodo). Cada periodo de pregrado tiene `studyPlanId`; los de extensión no. El 202225 queda documentado como contexto. Evidencia en `docs/planes-estudio.md`.
  - 55 materias de pregrado y 3 cursos de extensión. Las 7 materias que el récord mostraba en progreso (periodos `202630` y `202715`, incluido **Curso de Trabajo de Grado**) figuran como cursadas sin calificación registrada.
  - 3 cursos de extensión, mostrados con etiqueta propia y excluidos de las métricas de pregrado.
  - Se omitió la línea administrativa `INFO CREDI` (Diferencia de Unidades Crédito por Competencias), que no es una materia.
- **Programas oficiales de asignatura integrados en la ficha de cada materia (53 de 55):**
  - El **programa oficial** es la sección principal de la ficha de materia: 38 fichas estructuradas del plan 202415 (resumen, unidades temáticas anidadas, horas, créditos, prerrequisitos, estrategias, referencias) y 15 PDFs oficiales con extracto Markdown (14 del plan anterior `mar-2022`: 13 desde su capa de texto y 1 transcrito por OCR; y 1 de Lenguas Extranjeras: Inglés Intercultural, alojado en Google Drive y transcrito con acentos normalizados). 2 materias quedan como **No localizado**.
  - Las **guías de estudio del material** (antes «Temas clave») pasan a ser material complementario debajo del programa.
  - **Periodos** añade la columna **Programa** y **Vistazo** resume la cobertura (53/55 consultables) y los pendientes.
- **Material de estudio registrado (sin datos ficticios):** el tipo (`kind`) distingue **cuaderno completo** de material derivado: `cuaderno`, `apunte`, `temario`, `extracto`, `ejercicios` u `otro`. Hay materias que tendrán cuadernos completos y otras solo extractos, temarios o ejercicios.
  - **Álgebra Lineal** (`FING 02001`, cursada en `202415`): **extracto** de cuaderno físico 2024 (`kind: "extracto"`); la transcripción cubre el temario y la planificación semanal (hojas 1–3), no el desarrollo de clases. 9 temas con guía de estudio revisada, con foco en **matrices y determinantes**.
  - **Cálculo Vectorial** (`FING 02005`, cursada en `202420`): **temario** físico (`kind: "temario"`) con la distribución de contenidos del Intensivo Febrero 2024 (5 semanas). 7 temas con guía de estudio revisada; el Teorema de Gauss figura con la anotación manuscrita «No va».
  - Ambos materiales figuran con resumen completado (`summaryStatus: "resumido"`) y digitalización parcial (`digitizationStatus: "en_proceso"`), pendiente de nuevas páginas de los cuadernos físicos.
- **Material de GitHub vinculado (28 materias, 68 enlaces):** revisión de los repositorios de `Jrgil20` y enlaces en `subjects[].links[]` (64 repositorios + 4 carpetas del vault privado `UCAB`). Los enlaces se clasifican con `kind`: `proyecto` (12 enlaces de proyecto de la materia) y `repositorio` (56 restantes). La ficha de cada materia, **Periodos** (columna **Análisis**), **Material** (`/#/material`, pestaña **Enlaces de GitHub**) y las tarjetas de **Vistazo** separan **Proyecto de la materia** de los demás enlaces. **Vistazo** incluye las materias con enlaces entre las 30 con trabajo (resumen de 6 y enlace a «Ver todas (30)»). Evidencia y criterios en `docs/material-github.md`.
- **Rendimiento y organización:** rutas y Markdown (extractos de programas, temarios y guías) se cargan bajo demanda con code-splitting; el CSS se divide por áreas en `src/styles/` (tokens, shell, componentes, páginas y responsive consolidado) y hay tests de página con Vitest + Testing Library (jsdom).
- **Hitos por periodo (3):** eventos personales ligados a un periodo del histórico, visibles dentro de cada periodo en **Periodos** (reubicados allí; Vistazo ya no muestra una sección de hitos de carrera): **Cierre de la pandemia** (`Abr/Ago 2021-2022`, primer semestre 100 % presencial, inicio 25/04/2022), **Irrupción de la IA** (`202525`, semestre siguiente a Sistemas de Bases de Datos) y **Embajador estudiantil de IBM Z** (`202615`, septiembre 2025).
- **Hitos de egreso (TEG, etapa laboral, proyectos) (1):** proyecto **CodeMentor** (`ms_codementor`, cumplido el 2026-12-23) registrado como recurso de cierre, con enlaces a su sitio web y a su repositorio. Con este hito visible, la sección **Después de la carga** (`/#/cierre`) aparece en la navegación. El Vistazo mantiene **Planes de estudio (4)** y el panel **Periodos por tipo**; TEG y etapa laboral siguen sin hitos registrados (no se inventan fechas ni entregables).
- UI de solo lectura sobre archivos versionados. Sin backend, sin autenticación y sin sincronización.

## Recursos de cierre

- **CodeMentor** ([sitio](https://jrgmentor.netlify.app) · [GitHub Pages](https://jrgil20.github.io/CodeMentor/) · [repositorio](https://github.com/Jrgil20/CodeMentor)): plataforma de tutorías y recursos de programación de la UCAB, cerrada como etapa de tutorías y conservada como archivo. Este postmortem la enlaza como hito de proyectos (`ms_codementor`) en **Después de la carga** (`/#/cierre`), y CodeMentor enlaza de vuelta a este postmortem como recurso de cierre en `/recursos`, el pie de página y la página UCAB.

## Stack y decisiones

| Decisión | Elección | Motivo / trade-off |
| --- | --- | --- |
| Build y UI | Vite 8 + React 19 + TypeScript 7 (modo `strict`) | App local-first con filtros y progreso derivado; sin servidor. |
| Validación | Zod 4 | Valida el JSON en tiempo de ejecución y en pruebas; los tipos se infieren del esquema para evitar deriva. |
| Rutas | React Router (`HashRouter`) | Funciona en hosting estático sin reglas de rewrite; URLs del tipo `/#/periodos` y `/#/materias/sub_algebra-lineal`. |
| Contenido | Markdown + GFM + LaTeX (`remark-gfm`, `remark-math`, `rehype-katex`) | Tablas y fórmulas matemáticas renderizadas sin HTML crudo. |
| Estilos | CSS propio con variables, dividido en `src/styles/` | Control visual sin dependencias extra; diseño tipo expediente académico con grilla de cuaderno y responsive consolidado. |
| Datos | `recap.json` versionado (esquema v2) + archivos Markdown | Diffable, exportable y sin infraestructura. Si en Fase 3 se necesita edición, se añade un adaptador de almacenamiento sin tocar el dominio. |
| Resumen académico | Derivado de los registros por materia | Ubica cada materia en su periodo y conserva la nota más reciente de 17 o más; no duplica estado de aprobación. |

Gestión de paquetes: **pnpm** exclusivamente (política del nodo; no `npm`/`npx`).

## Comandos

```powershell
pnpm install
pnpm dev        # servidor local
pnpm test       # invariantes del dataset y selectores (Vitest)
pnpm typecheck  # tsc -b
pnpm lint       # oxlint
pnpm build      # typecheck + build de producción
pnpm preview    # sirve dist/
python scripts/build_programs.py   # regenera programs.json, extractos y READMEs de redirecciones (PDFs no versionados)
```

## Estructura

```text
scripts/
  build_programs.py     genera programs.json, extractos Markdown y READMEs de
                        redirecciones (PDFs no versionados; lee PDFs locales de
                        docs/programas/pdfs/ o de UCAB_PROGRAMAS_PDFS_DIR)
src/
  app/                  layout, navegación y rutas
  domain/
    identity.ts         identidad fija UCAB · Ingeniería Informática
    model.ts            esquemas Zod, tipos e invariantes del dataset (v2)
    selectors.ts        cálculos puros (histórico, progreso, trabajo por materia, periodos)
    material.ts         filtros puros de material registrado y enlaces de GitHub
    program.ts          esquema Zod e invariantes de programas oficiales
    programSelectors.ts cobertura y búsqueda de programas por materia
    *.test.ts           pruebas de validación, selectores y filtros
  data/
    recap.json          fuente de verdad: histórico, materias, material de estudio e hitos
    recap.ts            loader: parsea el JSON y carga contentRef → Markdown bajo demanda
    markdownCollection.ts  helper compartido de carga diferida de Markdown
    recap.test.ts       verifica el dataset real y sus referencias de contenido
    programs.json       programas oficiales por materia (generado)
    programs.ts         loader de programas y extractos Markdown bajo demanda
    programs.test.ts    verifica cobertura, fuentes y extractos reales
    content/
      algebra-lineal.md                       extracto del cuaderno (Álgebra)
      calculo-vectorial.md                    distribución de contenidos (Cálculo Vectorial)
      topics/algebra-lineal/*.md              9 guías de temas
      topics/calculo-vectorial/*.md           7 guías de temas
    program-content/    extractos Markdown de los 15 PDFs (generados; 2 copiados
                        de transcripciones versionadas en docs/programas/ocr/ y
                        docs/programas/transcripciones/)
  ui/
    labels.ts, format.ts
    hooks/              carga asíncrona de contenido Markdown
    components/         piezas reutilizables (Badge, ExternalLinkList, MarkdownView,
                        SubjectCard, OfficialProgramSection…)
    pages/              una página por sección / detalle (+ tests de página en jsdom)
  styles/               sistema visual dividido por áreas (importado por index.css)
  index.css             punto de entrada que importa src/styles/* en orden
public/
  programas/pdfs/       README con la tabla de redirecciones a las URLs oficiales
                        (sin copias de PDFs)
docs/
  programas/            fuentes y trazabilidad de Fase 1 (índice, fichas, README
                        de redirecciones y transcripciones OCR/versionadas; los PDFs no se versionan)
  planes-estudio.md     evidencia de los 4 planes de estudio cursados
  periodos-pandemia.md  contraste de periodos con las fechas de pandemia
  material-github.md    mapeo y evidencia del material de GitHub por materia
```

El dominio no importa React ni almacenamiento. Las vistas consumen selectores puros y no leen `recap.json` directamente.

## Modelo de datos (esquema v2)

Contenedor raíz `RecapData` en `src/domain/model.ts`:

- `schemaVersion: 2` y `programId: "ucab-ing-informatica"` (ancla de identidad).
- `academicRecord`: procedencia del histórico (`holder`, `source`, `official: false`, programa, escuela, campus, carrera).
- `periods[]`: periodos en el orden mostrado (`order`), con `code?` (p. ej. `202415`), `label`, `category` (`pregrado` | `extension` | `en_progreso`), `periodType?` (`semestral` | `intensivo`, solo en pregrado), `studyPlanId?` (obligatorio en pregrado; referencia a `studyPlans[]`) y `tags?` (p. ej. `["pandemia"]`). El intensivo (`202420`, `202630`) no se mezcla con el semestral regular.
- `studyPlans[]`: `id` (`plan_*`), `name`, `shortLabel`, `code`, `approval`, `effectiveFrom`, `effectiveTo?`, `semesters?`, `totalCredits?`, `summary`, `notes?` y `sources[]` (enlaces oficiales). Invariantes: todo periodo de pregrado referencia un plan existente y solo pregrado puede tener plan; cada plan debe tener al menos un periodo.
- `subjects[]`: materia con `code` del histórico (p. ej. `FING 02001`), `area?` (por confirmar), `contribution?` (aporte breve en lenguaje sencillo, editable; se muestra en la ficha, las tarjetas y la columna **Aporte** de **Periodos**), `links?` (enlaces externos `LinkRef` — `kind`: `proyecto | repositorio | documento | video | nota | otro`; `proyecto` identifica el proyecto de la materia — con URL única por materia), `topics[]` anidados y `notes?`. Cada tema tiene `status` (`pendiente | en_proceso | completado`), `summary` y `contentRef` opcional.
- `academicRecords[]`: cada fila del histórico, con `subjectId`, `periodId`, `order` dentro del periodo, `credits`, `grade?` (número entero de 17 a 20; ausente si la nota no se conserva), `campus?` y `level?` (`PR | EX`).
  - El esquema admite varios registros por materia; no almacena estado de aprobación ni notas menores a 17. El resumen por materia se deriva con `getSubjectAcademicSummary`: ubica la materia en su periodo, conserva la nota más reciente de 17 o más y muestra los créditos como referencia.
- `notebooks[]`: título, `kind` (`cuaderno | apunte | temario | extracto | ejercicios | otro`), `medium` (`fisico | digital`), `subjectIds[]`, periodo/año/sección/docentes, `topicIds[]`, dos ejes de estado independientes:
  - `digitizationStatus`: `pendiente | en_proceso | digitalizado | no_aplica`
  - `summaryStatus`: `pendiente | en_proceso | resumido`
  - `disposition`: `activo | archivado | descartado`
  - `contentRef` y `links[]` opcionales.
- `milestones[]`: `track` (`teg | etapa_laboral | proyectos`), `status` (`pendiente | en_curso | cumplido | bloqueado`), fechas opcionales `targetDate` / `completedAt`.
- `periodMilestones[]`: hitos o eventos personales ligados a un periodo del histórico con `id` (`hito_`), `periodId` (periodo existente), `title`, `description?`, `dateLabel?` (p. ej. `"Septiembre 2025"` cuando no hay día exacto) y `date?` (`YYYY-MM-DD` si se conoce). No reemplazan a `milestones[]` (hitos de egreso: TEG, etapa laboral y proyectos); estos se muestran dentro de cada periodo en **Periodos**.

### Programa oficial por materia (esquema v1, `src/data/programs.json`)

Generado por `scripts/build_programs.py` a partir de `docs/programas/`; no se edita a mano.

- `schemaVersion: 1`, `generatedAt`, `sources` y `programs[]` (55 materias de pregrado, una por `subjectId`).
- `status`: `disponible` | `pendiente_ocr` | `no_localizado`.
- `kind`: `ficha` (plan 202415) | `pdf` (PDF oficial: plan anterior `mar-2022` o electiva externa de Lenguas Extranjeras). Una ficha exige `summary`, `units` (con items anidados) y `officialUrl`, y prohíbe `contentRef`; un PDF disponible exige `pageCount`, `contentRef` Markdown y `officialUrl`, y prohíbe `units`; `pendiente_ocr` exige `kind: "pdf"`, `officialUrl` y prohíbe `contentRef`; `no_localizado` prohíbe fuente y contenido (`kind`, `officialUrl`, `contentRef`, `units`, `summary`, `hours`, `pageCount`).
- Metadatos: `plan`, `title`, `officialCourse?`, `officialCredits?`, `vigencia?`, `sourceFormat?`, `officialUrl?`, `pageCount?`, `hours?` (teoría/práctica/lab/independiente), `prerequisites?`, `learningStrategies?`, `evaluationStrategies?`, `references?`, `notes?` (solo discrepancias o alertas) y `relatedSources?`.
- Los 15 PDFs oficiales no se versionan en el repositorio ni se copian a `public/`: la app enlaza a su `officialUrl` (sitio de Ingeniería Informática o Google Drive enlazado desde el CDLE) y las tablas de redirecciones se generan en `docs/programas/pdfs/README.md` y `public/programas/pdfs/README.md`. Los 15 tienen extracto Markdown en `src/data/program-content/`: 13 extraídos de la capa de texto (secciones `##` detectadas, listas y saltos de línea normalizados; el texto puede conservar artefactos de maquetación del PDF original), 1 transcrito por OCR fiel en `docs/programas/ocr/introduccion-informatica.md` (declarado en `fuente.ocr.archivo`) y 1 con transcripción fiel de acentos normalizados en `docs/programas/transcripciones/ingles-intercultural.md` (declarado en `fuente.transcripcion.archivo`); ambos validados/copiados por el script.

Invariantes comprobadas automáticamente:

- IDs únicos con prefijo (`sub_`, `nb_`, `top_`, `ms_`, `per_`, `rec_`, `plan_`, `hito_`).
- Periodos con ID y `order` únicos.
- Todo `subjectId`/`periodId` de un registro existe; todo `subjectId`/`topicId` referenciado por material de estudio existe y el tema pertenece a una materia vinculada al material.
- Todo `periodId` de un hito por periodo existe y su `date` (si consta) es una fecha de calendario válida.
- Calificaciones: `grade` es opcional y, si existe, es un entero entre 17 y 20.
- Fechas en formato `YYYY-MM-DD` y de calendario válido.
- Los porcentajes, conteos y estados de materia **no se guardan**: se derivan con `src/domain/selectors.ts`. Solo el material `activo` cuenta para el avance; el `descartado` se conserva para trazabilidad, pero no suma carga.

### Criterios aplicados al histórico

- Solo se conservan las calificaciones numéricas de **17 o más** (17 a 20); el resto de las notas y los estados de aprobación/exoneración no se almacenan.
- Los cursos de extensión (`EXTE`, `RRHH`, `DIPL`) se conservan, pero su alcance es `extension` y no suman en las métricas de pregrado.
- Los registros se muestran en el orden exacto del histórico (incluidos los periodos de extensión intercalados). Cada materia aparece una sola vez, en su periodo de cursada.
- El foco es el orden de las materias y el análisis introspectivo; las notas conservadas y los créditos se muestran como referencia secundaria, no como métricas principales.

## Fase 1 — Programas de Asignatura (2026-12-18)

- **Índice legible:** `docs/programas/fase1-indice.md` · **Índice máquina-legible:** `docs/programas/fase1-indice.json`.
- **CONFIRMADO: 53 de 55 materias de pregrado.**
  - **14** con PDF oficial del plan anterior (colección `mar-2022`; no versionados, enlazados a su URL oficial en `docs/programas/pdfs/README.md`; un PDF escaneado transcrito por OCR en `docs/programas/ocr/introduccion-informatica.md`).
  - **1** con PDF oficial de Lenguas Extranjeras: Electiva: Inglés Intercultural (`UCAB 80011`, PDF en Google Drive enlazado desde el CDLE y desde la ficha de Asignaturas Electivas de Ingeniería Informática; extracto desde `docs/programas/transcripciones/ingles-intercultural.md`).
  - **38** con ficha oficial estructurada del plan 202415 (post type `programa` del sitio de Ingeniería Informática; el sitio no publica PDF para estos programas). Volcado de las 52 fichas oficiales en `docs/programas/programas-plan-202415.json`.
  - En total: **15 PDFs oficiales** (14 `mar-2022` + 1 de Lenguas Extranjeras) y **38 fichas**.
- **NO ENCONTRADO / PENDIENTE: 2** — Curso de Trabajo de Grado (`INFO IILCT`) y Ele: Inte. Artif. Aplic. (`TELE 82003`).
- **Fuera de alcance:** 3 cursos de extensión.
- La Fase 1 solo localizó y validó fuentes; su integración en la app está abajo.

## Integración de programas oficiales (2026-12-18)

- **Fuente:** `docs/programas/` (sin contenido inventado). `python scripts/build_programs.py` genera `src/data/programs.json`, los 15 extractos Markdown de `src/data/program-content/` (13 desde la capa de texto de los PDFs, 1 desde la transcripción OCR versionada en `docs/programas/ocr/introduccion-informatica.md` y 1 desde la transcripción versionada en `docs/programas/transcripciones/ingles-intercultural.md`) y los README de redirecciones en `docs/programas/pdfs/README.md` y `public/programas/pdfs/README.md`; los 15 PDFs oficiales no se versionan ni se copian a `public/`: la app enlaza a su `officialUrl`. Para regenerar los extractos, coloca los PDFs descargados de las URLs oficiales en `docs/programas/pdfs/` (ignorados por git) o define `UCAB_PROGRAMAS_PDFS_DIR` apuntando a una carpeta local. Requiere Python 3.12 con `pymupdf` y `beautifulsoup4`.
- **Cobertura en la app:** 53/55 programas consultables (38 fichas estructuradas del plan 202415 + 15 PDFs oficiales con extracto Markdown: 14 del plan anterior, incluido Introducción a la Informática, `INFO 00020`, transcrito por OCR fiel al PDF escaneado, y Electiva: Inglés Intercultural, `UCAB 80011`, PDF de Lenguas Extranjeras en Google Drive con transcripción de acentos normalizados) y 2 **No localizados** con sus notas de búsqueda y fuentes relacionadas.
- **UI:** en `/#/materias/:subjectId` el programa oficial es la sección principal (vigencia, código y créditos oficiales, horas, resumen, unidades temáticas, estrategias, referencias, fuente oficial enlazada; o el extracto del PDF). Las guías del material quedan debajo como material complementario. **Materias** muestra la columna **Programa** y **Vistazo** la cobertura y pendientes.
- **Calidad de los extractos PDF:** 13 son texto extraído automáticamente (algunos PDFs a dos columnas conservan artefactos de maquetación), 1 es transcripción OCR fiel versionada y 1 es transcripción fiel con acentos normalizados; el PDF oficial enlazado desde la ficha es la fuente fiel.
- **Discrepancias conservadas:** se muestran solo las notas sustantivas de Fase 1 (p. ej. códigos `INFO 2T204`/`2T350`, créditos de Arquitectura del Computador Aplicada, evaluación vacía de Inteligencia de Negocios, 2 UC vs 3 UC en Innovación y Emprendimiento).

## Cómo agregar contenido

1. **Metadatos**: edita `src/data/recap.json` (periodos, registros académicos, materias, temas, enlaces externos, material de estudio e hitos). Respeta los prefijos de ID y el `schemaVersion`.
2. **Contenido Markdown**: crea el archivo dentro de `src/data/content/` y apunta el `contentRef` a su ruta relativa. Ejemplo: `"ref": "topics/algebra-lineal/matrices-y-determinantes.md"`.
3. **Verifica**: ejecuta `pnpm test` y `pnpm build`. Las pruebas fallan si un `contentRef` apunta a un archivo inexistente o si se rompe una invariante.
4. **Exportar**: en `/#/ajustes` puedes descargar el dataset validado como JSON.

## Pendientes y siguientes iteraciones

- Confirmar el **eje/área** de las materias; el código de pensum ya proviene del histórico.
- **Pensums por confirmar con Secretaría:** si hubo inscripción formal en el 202225 (marzo 2022) y el significado exacto de «PN8»/«CC» en el récord no oficial (ver `docs/planes-estudio.md`).
- Completar la transcripción del desarrollo de clases en los cuadernos completos (hoy solo hay un extracto y un temario; ambos con digitalización parcial).
- Las 16 guías de temas (9 de Álgebra Lineal y 7 de Cálculo Vectorial) fueron auditadas y quedaron en estado `completado`; siguen siendo material de estudio complementario, no apuntes oficiales.
- Registrar los hitos reales de TEG y etapa laboral (CodeMentor ya figura como hito de proyectos y el Curso de Trabajo de Grado ya figura cursado en `202630`).
- Aportar programa oficial (PDF, enlace o ficha) para las 2 materias **No localizadas**: Curso de Trabajo de Grado (`INFO IILCT`) y Ele: Inte. Artif. Aplic. (`TELE 82003`).
- Revisar los extractos Markdown de PDFs si se detectan artefactos de maquetación (las transcripciones de Introducción a la Informática e Inglés Intercultural se verificaron contra el PDF oficial); el PDF oficial enlazado sigue siendo la fuente fiel.
- El programa oficial ya es la fuente principal de la ficha; los cuadernos quedan como material complementario.
- Fase 3 (cuando se decida): edición desde la UI con persistencia local/export, o mantener archivos como fuente de verdad; no se requiere reescribir el dominio.
- **Deuda técnica asumida:** `src/data/recap.ts` y `src/data/programs.ts` cargan todo el Markdown con `import.meta.glob` eager (≈1.4 MB de JS / 409 kB gzip con 33 archivos Markdown, programas y KaTeX). Cuando el contenido crezca, cambiar el loader a carga diferida es un cambio localizado que no toca el dominio ni las vistas.
