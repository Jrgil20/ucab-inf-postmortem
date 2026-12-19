# Fase 1 — Localización y validación de Programas de Asignatura

> **Nota posterior:** los 15 PDFs oficiales (14 del plan anterior, colección `mar-2022`, y 1 de Lenguas Extranjeras: Inglés Intercultural) ya no se versionan en el repo. Esta carpeta conserva `docs/programas/pdfs/README.md` con las redirecciones a las URLs oficiales; las rutas locales de esta tabla son registro histórico de la Fase 1. El PDF escaneado de Introducción a la Informática se transcribió por OCR en `docs/programas/ocr/introduccion-informatica.md` y el de Inglés Intercultural tiene una transcripción con acentos normalizados en `docs/programas/transcripciones/ingles-intercultural.md` (fuentes versionadas de los extractos que copia `scripts/build_programs.py`).

**Proyecto:** ucab-inf-postmortem · Ingeniería Informática · UCAB Caracas  
**Fecha de verificación:** 2026-12-18  
**Alcance:** 55 materias de pregrado del histórico (una aparición por materia, ya depurado). Los 3 cursos de extensión quedan fuera de alcance.  
**Regla:** esta fase solo localiza y valida fuentes; no genera contenido temático (eso corresponde a Fase 2).

## Resumen

- **CONFIRMADO: 53 de 55**
  - 14 con **PDF oficial** del plan anterior (colección `mar-2022`: 13 con capa de texto y 1 PDF escaneado transcrito por OCR).
  - 1 con **PDF oficial** de Lenguas Extranjeras (Inglés Intercultural, `UCAB 80011`, alojado en Google Drive y enlazado desde dos páginas oficiales UCAB; transcripción versionada con acentos normalizados).
  - 38 con **ficha oficial estructurada** del plan 202415 (post type `programa` del sitio de Ingeniería Informática; el sitio no publica PDF para estos programas).
  - En total: **15 PDFs oficiales** (14 `mar-2022` + 1 de Lenguas Extranjeras) y **38 fichas**.
- **NO ENCONTRADO / PENDIENTE: 2** (se requiere PDF, enlace o ficha oficial para continuar en Fase 2).
- **Fuera de alcance:** 3 cursos de extensión.

**Hallazgo relevante:** para el plan 202415 (Septiembre 2023) el sitio oficial no expone PDFs de Programa de Asignatura; publica los programas como fichas estructuradas (52 posts) con unidades temáticas, resumen, referencias, créditos y estrategias. Para el plan anterior sí existen PDFs oficiales (48 PDFs en la biblioteca de medios). Además se localizó un PDF oficial de una electiva externa de Lenguas Extranjeras (Inglés Intercultural), enlazado desde el CDLE y desde la ficha de Asignaturas Electivas de Ingeniería Informática. Estas modalidades son fuente oficial UCAB y se verificaron directamente; cada ficha de abajo indica su formato.

## Cómo se verificó

- Inventario completo de la biblioteca de medios del sitio (`wp-json/wp/v2/media`, 146 PDFs) y descarga/lectura de los 48 PDFs `mar-2022-*` y afines.
- Inventario y consulta de las 52 fichas del post type `programa` (`wp-json/wp/v2/programa`) y de la página oficial del Plan de Estudio 202415.
- Contraste de nombre, código de curso, créditos y vigencia contra el histórico; se anotaron discrepancias.
- Búsquedas adicionales en Google restringidas a `ingenieria.ucab.edu.ve` para los casos faltantes.
- Los PDFs validados se guardaron en `docs/programas/pdfs/`; el volcado de las 52 fichas oficiales en `docs/programas/programas-plan-202415.json`; el índice máquina-legible en `docs/programas/fase1-indice.json`.

## Plan anterior (2019–2023): PDFs oficiales

| Asignatura | Código histórico | Periodo cursado | Fuente oficial | Vigencia / versión | Estado |
| --- | --- | --- | --- | --- | --- |
| Comprensión y Producción de Textos | FING 00006 | Semestre Abr/Ago 2019-2020 PR | [PDF oficial](https://ingenieria.ucab.edu.ve/informatica/wp-content/uploads/sites/4/2022/01/mar-2022-comprension-y-produccion-de-textos.pdf) | Octubre 2015 | CONFIRMADO |
| Matemática Básica | FING 00018 | Semestre Abr/Ago 2019-2020 PR | [PDF oficial](https://ingenieria.ucab.edu.ve/informatica/wp-content/uploads/sites/4/2022/01/mar-2022-matematica-basica.pdf) | Octubre 2016 | CONFIRMADO |
| Introducción a la Informática | INFO 00020 | Semestre Abr/Ago 2019-2020 PR | [PDF oficial](https://ingenieria.ucab.edu.ve/informatica/wp-content/uploads/sites/4/2022/01/mar-2022-introduccion-a-la-informatica.pdf) | Octubre 2015 · PDF escaneado (transcrito por OCR) | CONFIRMADO |
| Identidad, Liderazgo y Compromiso I | UCAB 00001 | Semestre Abr/Ago 2019-2020 PR | [PDF oficial](https://ingenieria.ucab.edu.ve/informatica/wp-content/uploads/sites/4/2022/01/mar-2022-identidad-liderazgo-y-compromiso-i.pdf) | Aprobación: 10/09/2019 | CONFIRMADO |
| Geometría Plana y Trigonometría | UCAB 00007 | Semestre Abr/Ago 2019-2020 PR | [PDF oficial](https://ingenieria.ucab.edu.ve/informatica/wp-content/uploads/sites/4/2022/01/mar-2022-geometria-plana-y-trigonometria.pdf) | Octubre 2017 | CONFIRMADO |
| Identidad, Liderazgo y Compromiso II | UCAB 00002 | Semestre Oct/Feb 2020-2021 Pre | [PDF oficial](https://ingenieria.ucab.edu.ve/informatica/wp-content/uploads/sites/4/2022/01/mar-2022-identidad-liderazgo-y-compromiso-ii.pdf) | Aprobación: 10/09/2019 | CONFIRMADO |
| Física General | FING 00011 | Semestre Oct/Feb 2021-2022 Pre | [PDF oficial](https://ingenieria.ucab.edu.ve/informatica/wp-content/uploads/sites/4/2022/01/mar-2022-fisica-general.pdf) | Octubre 2015 | CONFIRMADO |
| Algoritmos y Programación I | INFO 00037 | Semestre Abr/Ago 2021-2022 PR | [PDF oficial](https://ingenieria.ucab.edu.ve/informatica/wp-content/uploads/sites/4/2022/01/mar-2022-algoritmos-y-programacion-i.pdf) | Octubre 2015 | CONFIRMADO |
| Lógica Computacional | INFO 00038 | Semestre Abr/Ago 2021-2022 PR | [PDF oficial](https://ingenieria.ucab.edu.ve/informatica/wp-content/uploads/sites/4/2022/08/mar-2022-logica-computacional.pdf) | No indicada en el PDF | CONFIRMADO |
| Cálculo I | FING 00001 | Semestre Sep/Ene 2022-2023 Pre | [PDF oficial](https://ingenieria.ucab.edu.ve/informatica/wp-content/uploads/sites/4/2022/01/mar-2022-calculo-i.pdf) | Aprobación: octubre 2016 | CONFIRMADO |
| Cálculo II | FING 00002 | Semestre Mar/Jul 2022-2023 PR | [PDF oficial](https://ingenieria.ucab.edu.ve/informatica/wp-content/uploads/sites/4/2022/01/mar-2022-calculo-ii.pdf) | Aprobación: octubre 2016 | CONFIRMADO |
| Matemáticas Discretas | INFO 00060 | Semestre Mar/Jul 2022-2023 PR | [PDF oficial](https://ingenieria.ucab.edu.ve/informatica/wp-content/uploads/sites/4/2022/01/mar-2022-matematicas-discretas.pdf) | Octubre 2015 | CONFIRMADO |
| Algoritmos y Programación II | INFO 00061 | Semestre Mar/Jul 2022-2023 PR | [PDF oficial](https://ingenieria.ucab.edu.ve/informatica/wp-content/uploads/sites/4/2022/01/mar-2022-algoritmos-y-programacion-ii.pdf) | Octubre 2015 | CONFIRMADO |
| Innovación y Emprendimiento | UCAB 00008 | Semestre Mar/Jul 2022-2023 PR | [PDF oficial](https://ingenieria.ucab.edu.ve/informatica/wp-content/uploads/sites/4/2022/01/mar-2022-innovacion-y-emprendimiento.pdf) | Aprobación: 26/11/2019; reformado: 28 de enero de 2020 | CONFIRMADO |

Notas de los PDFs del plan anterior:

- **Comprensión y Producción de Textos:** PDF oficial del plan anterior (publicado en el sitio en 2022); Vigencia indicada en el PDF: Octubre 2015; archivo local `docs/programas/pdfs/mar-2022-comprension-y-produccion-de-textos.pdf`.
- **Matemática Básica:** PDF oficial del plan anterior (publicado en el sitio en 2022); Vigencia indicada en el PDF: Octubre 2016; archivo local `docs/programas/pdfs/mar-2022-matematica-basica.pdf`.
- **Introducción a la Informática:** PDF oficial del plan anterior (publicado en el sitio en 2022); Vigencia indicada en el PDF: Octubre 2015; PDF escaneado sin capa de texto (4 páginas; la cuarta está en blanco), transcrito por OCR en `docs/programas/ocr/introduccion-informatica.md`; archivo local `docs/programas/pdfs/mar-2022-introduccion-a-la-informatica.pdf`.
- **Identidad, Liderazgo y Compromiso I:** PDF oficial del plan anterior (publicado en el sitio en 2022); Vigencia indicada en el PDF: Aprobación: 10/09/2019; archivo local `docs/programas/pdfs/mar-2022-identidad-liderazgo-y-compromiso-i.pdf`; ficha actualizada del plan 202415: [«Identidad, Liderazgo y Compromiso I»](https://ingenieria.ucab.edu.ve/informatica/plan-de-estudios/identidad-liderazgo-y-compromiso-i/).
- **Geometría Plana y Trigonometría:** PDF oficial del plan anterior (publicado en el sitio en 2022); Vigencia indicada en el PDF: Octubre 2017; archivo local `docs/programas/pdfs/mar-2022-geometria-plana-y-trigonometria.pdf`; ficha actualizada del plan 202415: [«Geometría Plana y Trigonometría»](https://ingenieria.ucab.edu.ve/informatica/plan-de-estudios/geometria-plana-y-trigonometria/).
- **Identidad, Liderazgo y Compromiso II:** PDF oficial del plan anterior (publicado en el sitio en 2022); Vigencia indicada en el PDF: Aprobación: 10/09/2019; archivo local `docs/programas/pdfs/mar-2022-identidad-liderazgo-y-compromiso-ii.pdf`; ficha actualizada del plan 202415: [«Identidad, Liderazgo y Compromiso II»](https://ingenieria.ucab.edu.ve/informatica/plan-de-estudios/identidad-liderazgo-y-compromiso-ii/).
- **Física General:** PDF oficial del plan anterior (publicado en el sitio en 2022); Vigencia indicada en el PDF: Octubre 2015; archivo local `docs/programas/pdfs/mar-2022-fisica-general.pdf`; ficha actualizada del plan 202415: [«Física General»](https://ingenieria.ucab.edu.ve/informatica/plan-de-estudios/fisica-general/).
- **Algoritmos y Programación I:** PDF oficial del plan anterior (publicado en el sitio en 2022); Vigencia indicada en el PDF: Octubre 2015; archivo local `docs/programas/pdfs/mar-2022-algoritmos-y-programacion-i.pdf`.
- **Lógica Computacional:** PDF oficial del plan anterior (publicado en el sitio en 2022); archivo local `docs/programas/pdfs/mar-2022-logica-computacional.pdf`.
- **Cálculo I:** PDF oficial del plan anterior (publicado en el sitio en 2022); Vigencia indicada en el PDF: Aprobación: octubre 2016; archivo local `docs/programas/pdfs/mar-2022-calculo-i.pdf`.
- **Cálculo II:** PDF oficial del plan anterior (publicado en el sitio en 2022); Vigencia indicada en el PDF: Aprobación: octubre 2016; archivo local `docs/programas/pdfs/mar-2022-calculo-ii.pdf`.
- **Matemáticas Discretas:** PDF oficial del plan anterior (publicado en el sitio en 2022); Vigencia indicada en el PDF: Octubre 2015; archivo local `docs/programas/pdfs/mar-2022-matematicas-discretas.pdf`; ficha actualizada del plan 202415: [«Matemáticas Discretas»](https://ingenieria.ucab.edu.ve/informatica/plan-de-estudios/matematicas-discretas/).
- **Algoritmos y Programación II:** PDF oficial del plan anterior (publicado en el sitio en 2022); Vigencia indicada en el PDF: Octubre 2015; archivo local `docs/programas/pdfs/mar-2022-algoritmos-y-programacion-ii.pdf`.
- **Innovación y Emprendimiento:** PDF oficial del plan anterior (publicado en el sitio en 2022); Vigencia indicada en el PDF: Aprobación: 26/11/2019; reformado: 28 de enero de 2020; El PDF indica «Código del curso: Por definir» y 2 UC; el histórico y la ficha del plan 202415 registran UCAB-00008 y 3 UC. Se conserva el dato del histórico; archivo local `docs/programas/pdfs/mar-2022-innovacion-y-emprendimiento.pdf`; ficha actualizada del plan 202415: [«Innovación y Emprendimiento»](https://ingenieria.ucab.edu.ve/informatica/plan-de-estudios/innovacion-y-emprendimiento/).

## Plan 202415 (Septiembre 2023): PDF oficial de electiva externa (Lenguas Extranjeras)

| Asignatura | Código histórico | Periodo cursado | Fuente oficial | Vigencia / versión | Estado |
| --- | --- | --- | --- | --- | --- |
| Electiva: Inglés Intercultural | UCAB 80011 | 202715 · Sem Sep/Ene 26-27 PR | [PDF oficial (Google Drive)](https://drive.google.com/file/d/169C6UTJQkKGkg2b5IVy_KbrYb2URVvVh/view) · [Materias Electivas CDLE](https://lenguasextranjeras.ucab.edu.ve/materias-electivas-2/) · [Asignaturas Electivas Informática](https://ingenieria.ucab.edu.ve/informatica/la-escuela/caracas/procesos-academicos/ingenieria-informatica/inscripciones/asignaturas-electivas/#ucab-80011-ingles-intercultural) | No indicada en el PDF · publicada para 202715 en el CDLE | CONFIRMADO |

Notas de la electiva externa:

- **Origen del PDF:** «PROGRAMA DE UNIDAD CURRICULAR (Pregrado)», Centro para el Desarrollo de Lenguas Extranjeras, 4 páginas, 307 783 bytes, SHA-256 `b099a863bf0044e98c76329b90136799a5813929559475bb979e93bc3c07c3a5`. Está alojado en Google Drive y enlazado desde la página oficial de Materias Electivas del CDLE y desde la ficha de Asignaturas Electivas de Ingeniería Informática (ancla `#ucab-80011-ingles-intercultural`). `archivoLocal` lógico: `docs/programas/pdfs/ucab-80011-ingles-intercultural.pdf` (no se versiona en el repo; se descarga de Google Drive a una carpeta local/temporal).
- **Código UCAB 80011:** proviene de la ficha oficial de Ingeniería Informática; el campo «Código de la Unidad Curricular» está en blanco en el PDF.
- **Vigencia:** el PDF no indica fecha de aprobación ni vigencia (campos en blanco); la página oficial del CDLE (modificada 2026-07-28) lo publica para 202715 bajo el encabezado «Horarios 2027-15».
- **Datos del programa:** 3 UC, TA/6, electiva, inter-facultad, presencial, 1 h teórica y 1 h práctica semanal, HAD 2, HTI 3, evaluación continua con reparación; 5 unidades temáticas con componente cultural, estrategias, evaluación (diagnóstica, formativas y sumativas) y referencias. El PDF tiene acentos corruptos en su capa de texto, por lo que el extracto proviene de la transcripción fiel versionada en `docs/programas/transcripciones/ingles-intercultural.md` (`fuente.transcripcion.archivo`).
- **Advertencia:** la ficha de Asignaturas Electivas de Ingeniería Informática clasifica la electiva como Complementaria, pero su popup `#ucab-80011-ingles-intercultural` contiene por error contenido de italiano; no debe usarse como fuente temática. El PDF de Google Drive es la fuente.

## Plan 202415 (Septiembre 2023): fichas oficiales estructuradas

| Asignatura | Código histórico | Curso oficial | Periodo cursado | Fuente oficial | Vigencia | Estado |
| --- | --- | --- | --- | --- | --- | --- |
| Contabilidad Financiera | FACE 00024 | 00024 | 202415 · Sem Sep/Ene 23-24 Pre | [Ficha oficial](https://ingenieria.ucab.edu.ve/informatica/plan-de-estudios/contabilidad-financiera/) | 2021-07-23 | CONFIRMADO |
| Álgebra Lineal | FING 02001 | 02001 | 202415 · Sem Sep/Ene 23-24 Pre | [Ficha oficial](https://ingenieria.ucab.edu.ve/informatica/plan-de-estudios/algebra-lineal/) | 2024-02-19 | CONFIRMADO |
| Ecuaciones Diferenciales Ordinarias | FING 02006 | 02006 | 202415 · Sem Sep/Ene 23-24 Pre | [Ficha oficial](https://ingenieria.ucab.edu.ve/informatica/plan-de-estudios/ecuaciones-diferenciales-ordinarias/) | 2023-05-22 | CONFIRMADO |
| Programación Orientada a Objetos | INFO 02003 | 02003 | 202415 · Sem Sep/Ene 23-24 Pre | [Ficha oficial](https://ingenieria.ucab.edu.ve/informatica/plan-de-estudios/programacion-orientada-a-objetos/) | 2023-07-10 | CONFIRMADO |
| Organización del Computador | INFO 02005 | 02005 | 202415 · Sem Sep/Ene 23-24 Pre | [Ficha oficial](https://ingenieria.ucab.edu.ve/informatica/plan-de-estudios/organizacion-del-computador/) | 2023-07-10 | CONFIRMADO |
| Sistemas de Información | INFO 2T204 | 02004 | 202415 · Sem Sep/Ene 23-24 Pre | [Ficha oficial](https://ingenieria.ucab.edu.ve/informatica/plan-de-estudios/sistemas-de-informacion/) | 2023-07-10 | CONFIRMADO |
| Principios de Marketing | INFO 2T350 | 00350 | 202415 · Sem Sep/Ene 23-24 Pre | [Ficha oficial](https://ingenieria.ucab.edu.ve/informatica/plan-de-estudios/principios-de-marketing/) | 2021-07-23 | CONFIRMADO |
| Ecología, Ambiente y Sustentabilidad | UCAB 00003 | 00003 | 202415 · Sem Sep/Ene 23-24 Pre | [Ficha oficial](https://ingenieria.ucab.edu.ve/informatica/plan-de-estudios/ecologia-ambiente-y-sustentabilidad/) | 2015-04-21 | CONFIRMADO |
| Cálculo Vectorial | FING 02005 | 02005 | 202420 · Intensivo Feb 2024 PR | [Ficha oficial](https://ingenieria.ucab.edu.ve/informatica/plan-de-estudios/calculo-vectorial/) | 2023-05-22 | CONFIRMADO |
| Probabilidad y Estadística | FING 02011 | 02011 | 202425 · Sem Mar/Jul 23-24 PR | [Ficha oficial](https://ingenieria.ucab.edu.ve/informatica/plan-de-estudios/probabilidad-y-estadistica/) | 2023-05-22 | CONFIRMADO |
| Laboratorio de Física | FING 02013 | 02013 | 202425 · Sem Mar/Jul 23-24 PR | [Ficha oficial](https://ingenieria.ucab.edu.ve/informatica/plan-de-estudios/laboratorio-de-fisica/) | 2023-05-22 | CONFIRMADO |
| Ingeniería Económica | FING 02016 | 02016 | 202425 · Sem Mar/Jul 23-24 PR | [Ficha oficial](https://ingenieria.ucab.edu.ve/informatica/plan-de-estudios/ingenieria-economica/) | 2023-05-22 | CONFIRMADO |
| Programación Orientada a la Web | INFO 02006 | 02006 | 202425 · Sem Mar/Jul 23-24 PR | [Ficha oficial](https://ingenieria.ucab.edu.ve/informatica/plan-de-estudios/programacion-orientada-a-la-web/) | 2023-07-10 | CONFIRMADO |
| Ingeniería de Software | INFO 02007 | 02007 | 202425 · Sem Mar/Jul 23-24 PR | [Ficha oficial](https://ingenieria.ucab.edu.ve/informatica/plan-de-estudios/ingenieria-de-software/) | 2023-07-10 | CONFIRMADO |
| Interacción Humano-Computador | INFO 02008 | 02008 | 202425 · Sem Mar/Jul 23-24 PR | [Ficha oficial](https://ingenieria.ucab.edu.ve/informatica/plan-de-estudios/interaccion-humano-computador/) | 2023-07-10 | CONFIRMADO |
| Sistemas Operativos | INFO 02010 | 02010 | 202515 · Sem Sep/Ene 24-25 PR | [Ficha oficial](https://ingenieria.ucab.edu.ve/informatica/plan-de-estudios/sistemas-operativos/) | 2024-02-19 | CONFIRMADO |
| Tópicos Especiales de Programación | INFO 02011 | 02011 | 202515 · Sem Sep/Ene 24-25 PR | [Ficha oficial](https://ingenieria.ucab.edu.ve/informatica/plan-de-estudios/topicos-especiales-de-programacion/) | 2023-07-10 | CONFIRMADO |
| Sistemas de Bases de Datos | INFO 02012 | 02012 | 202515 · Sem Sep/Ene 24-25 PR | [Ficha oficial](https://ingenieria.ucab.edu.ve/informatica/plan-de-estudios/sistemas-de-bases-de-datos/) | 2023-07-10 | CONFIRMADO |
| Gestión de Proyectos de Software | INFO 02013 | 02013 | 202515 · Sem Sep/Ene 24-25 PR | [Ficha oficial](https://ingenieria.ucab.edu.ve/informatica/plan-de-estudios/gestion-de-proyectos-de-software/) | 2023-07-10 | CONFIRMADO |
| Electricidad y Magnetismo | FING 02007 | 02007 | 202525 · Sem Mar/Jul 24-25 PR | [Ficha oficial](https://ingenieria.ucab.edu.ve/informatica/plan-de-estudios/electricidad-y-magnetismo/) | 2023-05-22 | CONFIRMADO |
| Redes de Comunicación de Datos | INFO 02016 | 02016 | 202525 · Sem Mar/Jul 24-25 PR | [Ficha oficial](https://ingenieria.ucab.edu.ve/informatica/plan-de-estudios/redes-de-comunicacion-de-datos/) | 2023-07-10 | CONFIRMADO |
| Tópicos Especiales para la Gestión de Datos | INFO 02017 | 02017 | 202525 · Sem Mar/Jul 24-25 PR | [Ficha oficial](https://ingenieria.ucab.edu.ve/informatica/plan-de-estudios/topicos-especiales-para-la-gestion-de-datos/) | 2023-07-10 | CONFIRMADO |
| Ingeniería de Requisitos | INFO 02018 | 02018 | 202525 · Sem Mar/Jul 24-25 PR | [Ficha oficial](https://ingenieria.ucab.edu.ve/informatica/plan-de-estudios/ingenieria-de-requisitos/) | 2023-07-10 | CONFIRMADO |
| Aseguramiento de la Calidad del Software | INFO 02019 | 02019 | 202525 · Sem Mar/Jul 24-25 PR | [Ficha oficial](https://ingenieria.ucab.edu.ve/informatica/plan-de-estudios/aseguramiento-de-la-calidad-del-software/) | 2023-07-10 | CONFIRMADO |
| Ética Profesional | FING 02014 | 02014 | 202615 · Sem Sep/Ene 25-26 PR | [Ficha oficial](https://ingenieria.ucab.edu.ve/informatica/plan-de-estudios/etica-profesional/) | 2023-05-22 | CONFIRMADO |
| Inglés I | INFO 02014 | 02014 | 202615 · Sem Sep/Ene 25-26 PR | [Ficha oficial](https://ingenieria.ucab.edu.ve/informatica/plan-de-estudios/ingles-i/) | 2023-07-10 | CONFIRMADO |
| Ciberseguridad | INFO 02023 | 02023 | 202615 · Sem Sep/Ene 25-26 PR | [Ficha oficial](https://ingenieria.ucab.edu.ve/informatica/plan-de-estudios/ciberseguridad/) | 2023-07-10 | CONFIRMADO |
| Inteligencia de Negocios | INFO 02024 | 02024 | 202615 · Sem Sep/Ene 25-26 PR | [Ficha oficial](https://ingenieria.ucab.edu.ve/informatica/plan-de-estudios/inteligencia-de-negocios/) | 2023-07-10 | CONFIRMADO |
| Métodos Numéricos | FING 02010 | 02010 | 202625 · Sem Mar/Jul 25-26 PR | [Ficha oficial](https://ingenieria.ucab.edu.ve/informatica/plan-de-estudios/metodos-numericos/) | 2023-05-22 | CONFIRMADO |
| Inteligencia Artificial: Aprendizaje Automático | INFO 02020 | 02020 | 202625 · Sem Mar/Jul 25-26 PR | [Ficha oficial](https://ingenieria.ucab.edu.ve/informatica/plan-de-estudios/inteligencia-artificial-aprendizaje-automatico/) | 2023-07-10 | CONFIRMADO |
| Inglés II | INFO 02021 | 02021 | 202625 · Sem Mar/Jul 25-26 PR | [Ficha oficial](https://ingenieria.ucab.edu.ve/informatica/plan-de-estudios/ingles-ii/) | 2023-07-10 | CONFIRMADO |
| Desarrollo de Software | INFO 02025 | 02025 | 202625 · Sem Mar/Jul 25-26 PR | [Ficha oficial](https://ingenieria.ucab.edu.ve/informatica/plan-de-estudios/desarrollo-de-software/) | 2023-07-10 | CONFIRMADO |
| Computación en la Nube | INFO 02028 | 02028 | 202625 · Sem Mar/Jul 25-26 PR | [Ficha oficial](https://ingenieria.ucab.edu.ve/informatica/plan-de-estudios/computacion-en-la-nube/) | 2023-07-10 | CONFIRMADO |
| Arquitecturas Empresariales | INFO 02029 | 02029 | 202625 · Sem Mar/Jul 25-26 PR | [Ficha oficial](https://ingenieria.ucab.edu.ve/informatica/plan-de-estudios/arquitecturas-empresariales/) | 2023-07-10 | CONFIRMADO |
| Arquitectura del Computador Aplicada | INFO 02015 | 02015 | 202715 · Sem Sep/Ene 26-27 PR | [Ficha oficial](https://ingenieria.ucab.edu.ve/informatica/plan-de-estudios/arquitectura-del-computador-aplicada/) | 2023-07-10 | CONFIRMADO |
| Investigación de Operaciones | INFO 02022 | 02022 | 202715 · Sem Sep/Ene 26-27 PR | [Ficha oficial](https://ingenieria.ucab.edu.ve/informatica/plan-de-estudios/investigacion-de-operaciones/) | 2023-07-10 | CONFIRMADO |
| Inglés Técnico | INFO 02026 | 02026 | 202715 · Sem Sep/Ene 26-27 PR | [Ficha oficial](https://ingenieria.ucab.edu.ve/informatica/plan-de-estudios/ingles-tecnico/) | 2023-07-10 | CONFIRMADO |
| Evaluación de Sistemas Informáticos | INFO 02027 | 02027 | 202715 · Sem Sep/Ene 26-27 PR | [Ficha oficial](https://ingenieria.ucab.edu.ve/informatica/plan-de-estudios/evaluacion-de-sistemas-informaticos/) | 2023-07-10 | CONFIRMADO |

Notas de las fichas del plan 202415 (solo discrepancias o ausencias):

- **Sistemas de Información:** Código del histórico: INFO 2T204; la ficha oficial registra el curso 02004. Se valida por nombre exacto de la asignatura.
- **Principios de Marketing:** Código del histórico: INFO 2T350; la ficha oficial registra el curso 00350. Se valida por nombre exacto de la asignatura.
- **Inteligencia de Negocios:** La ficha oficial no lista estrategias de evaluación (campo vacío en el origen).
- **Arquitectura del Computador Aplicada:** Créditos: el histórico registra 5 y la ficha oficial 7 UC. Se conserva el dato del histórico.

## NO ENCONTRADO / PENDIENTE

| Asignatura | Código histórico | Periodo cursado | Búsqueda realizada | Qué falta |
| --- | --- | --- | --- | --- |
| Curso de Trabajo de Grado | INFO IILCT | 202630 · Intensivo Ago-2026 PR | APIs y biblioteca de medios de Ingeniería Informática, post type `programa`, Plan 202415, páginas oficiales y búsquedas web; referencias: [Plan de Estudio 202415 (PDF oficial)](https://ingenieria.ucab.edu.ve/informatica/wp-content/uploads/sites/4/2024/06/202415-INFO-plan_de_estudio.pdf), [Trabajo de Grado (página oficial)](https://ingenieria.ucab.edu.ve/informatica/la-escuela/caracas/procesos-academicos/ingenieria-informatica/trabajo-de-grado/), [Inscripciones (Caracas)](https://ingenieria.ucab.edu.ve/informatica/la-escuela/caracas/procesos-academicos/ingenieria-informatica/inscripciones/), [Noticia del plan 202415 (2023)](https://ingenieria.ucab.edu.ve/informatica/?noticia=de-la-inteligencia-artificial-al-machine-learning-ingenieria-informatica-actualizo-su-plan-de-estudios) | Sin ficha `programa` ni PDF oficial de Programa de Asignatura público. El Plan 202415 registra la fila `INFO IILCT Curso de Trabajo de Grado` con prelación 151 UC y sin HT/HP/HL, UC, taxonomía ni modalidad, al final del 6.º semestre; es autogestionado por el estudiante desde el sexto semestre y requisito para presentar la propuesta e inscribir Trabajo de Grado. **Advertencia:** el PDF histórico `mar-2022-seminario-de-trabajo-de-grado.pdf` corresponde al derogado «Seminario de Trabajo de Grado» (3 UC, 8.º semestre, plan anterior) y no es el programa de INFO IILCT. |
| Ele: Inte. Artif. Aplic. | TELE 82003 | 202715 · Sem Sep/Ene 26-27 PR | APIs y biblioteca de medios de Ingeniería Informática y de Ingeniería en Telecomunicaciones, catálogo de electivas, Plan 202415, malla 202715 de Telecom y búsquedas web; referencias: [Programas Electivas Telecom](https://ingenieria.ucab.edu.ve/telecomunicaciones/noticias-2/), [Malla 202715 Telecom (PDF oficial)](https://ingenieria.ucab.edu.ve/telecomunicaciones/wp-content/uploads/sites/5/2026/06/Malla-aprobada-202715.pdf) | Sin ficha `programa` ni PDF oficial del programa; el código `TELE 82003` no aparece en la web UCAB. La página de Programas Electivas de Telecom no incluye esta materia; `TELE80100` («Productividad en Inteligencia Artificial para No Informáticos») es otra electiva distinta y no debe usarse como su programa. Solo hay indicios externos no oficiales (Soutec/Proyecto U y una nota de prensa de agosto de 2026) sobre una nueva materia «Inteligencia Artificial Aplicada» en la UCAB desde septiembre de 2026, sin código, créditos, unidades ni evaluación oficiales. |

## Fuera de alcance (cursos de extensión)

No se buscaron programas para estos cursos por no pertenecer al plan de pregrado de Ingeniería Informática:

- Bases para Emprender (EXTE 20360).
- Protocolo Académico, Social e Imagen del funcionario de Protocolo (RRHH RR039).
- Desarrollo Blockchain y Web3 (DIPL H7001).

## Siguiente paso

1. Revisar esta tabla y confirmar si las fichas del plan 202415 (sin PDF) se aceptan como fuente oficial para Fase 2.
2. Para las 2 materias pendientes (Curso de Trabajo de Grado y Ele: Inte. Artif. Aplic.), aportar el PDF, enlace o ficha oficial; sin eso no se genera contenido temático.
3. Con la Fase 1 aprobada, pasar a Fase 2: extraer por materia unidades, competencias/objetivos y bibliografía desde la fuente oficial, citando URL/archivo y dejando `[No confirmado en el PDF]` y `TODO / APUNTES_CUADERNO` donde corresponda.
