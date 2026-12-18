# Periodos de pandemia (COVID-19) — contraste de fechas

**Fecha de verificación:** 2026-12-18
**Criterio del tag `pandemia`:** periodos académicos del histórico cursados bajo la modalidad a distancia o parcial impuesta por la COVID-19 en la UCAB. Se excluye el semestre Abr/Ago 2021-2022 porque fue el **primer periodo completamente presencial** tras la cuarentena.

## Hitos verificados (fuentes)

| Fecha | Hecho | Fuente |
| --- | --- | --- |
| 2020-03-15 | UCAB suspende actividades presenciales en Caracas por COVID-19 | [El Ucabista](https://elucabista.com/2020/03/15/comunicado-suspendidas-actividades-laborales-en-sedes-de-caracas-por-covid-19/) |
| 2020-04-07 | UCAB reinicia actividades académicas el **27 de abril de 2020** con clases a distancia | [El Ucabista](https://elucabista.com/2020/04/07/con-clases-a-distancia-la-ucab-reiniciara-actividades-academicas-el-27-de-abril/) |
| 2020-10-05 | El nuevo semestre continúa a distancia; restricciones al menos hasta fin de 2020 | [El Ucabista](https://elucabista.com/2020/10/05/diez-cosas-que-todo-ucabista-debe-saber-sobre-el-nuevo-semestre-a-distancia/) |
| 2021-09-23 | Semestre Oct 2021–Feb 2022: la modalidad **sigue siendo remota**, con presencialidad parcial al menos una vez al mes | [El Ucabista](https://elucabista.com/2021/09/23/la-ucab-retomara-parcialmente-las-clases-presenciales-durante-el-semestre-octubre-2021-febrero-2022/) |
| 2022-03-10 | UCAB retomará clases presenciales el **25 de abril de 2022** tras dos años de virtualidad | [El Ucabista](https://elucabista.com/2022/03/10/ucabistas-vuelven-a-la-universidad-tras-dos-anos-virtuales/) |
| 2022-04-25 | Inicio del semestre **abril-agosto 2022**: primer periodo completamente presencial desde el inicio de la pandemia, tras cuatro semestres primordialmente virtuales | [El Ucabista](https://elucabista.com/2022/04/25/de-regreso-al-campus-casi-7-000-ucabistas-retomaron-las-clases-presenciales/) |

Calendarios académicos oficiales UCAB: <https://www.ucab.edu.ve/informacion-institucional/acerca-de-la-universidad/calendario-academico/> (los PDFs 2019-2020 a 2022-2023 son calendarios gráficos sin fechas de inicio/fin de periodo en texto; se usaron como referencia de los meses).

## Contraste con los periodos del histórico

| # | Periodo (`id`) | Etiqueta del récord | Fechas aproximadas (según etiqueta) | Tag `pandemia` | Motivo |
| --- | --- | --- | --- | --- | --- |
| 1 | `per_2019-2020_abr-ago` | Semestre Abr/Ago 2019-2020 PR | Abr–Ago 2020 | **Sí** | Reinicio el 27/04/2020 con clases a distancia, tras la suspensión del 15/03/2020 |
| 2 | `per_2020-2021_oct-feb` | Semestre Oct/Feb 2020-2021 Pre | Oct 2020–Feb 2021 | **Sí** | Semestre a distancia |
| 3 | `per_2021-2022_oct-feb` | Semestre Oct/Feb 2021-2022 Pre | Oct 2021–Feb 2022 | **Sí** | Modalidad remota con presencialidad parcial |
| 4 | `per_2021-2022_abr-ago` | Semestre Abr/Ago 2021-2022 PR | Abr–Ago 2022 | No | Primer semestre completamente presencial (inicio 25/04/2022) |
| 5 | `per_extension-2023` | Periodo Acad. Exten.Cursos2023 | 2023 | No | Extensión |
| 6 | `per_2022-2023_sep-ene` | Semestre Sep/Ene 2022-2023 Pre | Sep 2022–Ene 2023 | No | Posterior al retorno presencial |
| 7 | `per_2022-2023_mar-jul` | Semestre Mar/Jul 2022-2023 PR | Mar–Jul 2023 | No | Posterior al retorno presencial |
| 8 | `per_202415` | Sem Sep/Ene 23-24 Pre | Sep 2023–Ene 2024 | No | Posterior |
| 9 | `per_202420` | Intensivo Feb 2024 PR | Feb–Mar 2024 | No | Posterior (intensivo) |
| 10 | `per_202425` | Sem Mar/Jul 23-24 PR | Mar–Jul 2024 | No | Posterior |
| 11 | `per_202507` | Per. Acad. de Extensión | 2025 | No | Extensión |
| 12 | `per_202515` | Sem Sep/Ene 24-25 PR | Sep 2024–Ene 2025 | No | Posterior |
| 13 | `per_202525` | Sem Mar/Jul 24-25 PR | Mar–Jul 2025 | No | Posterior |
| 14 | `per_202615` | Sem Sep/Ene 25-26 PR | Sep 2025–Ene 2026 | No | Posterior |
| 15 | `per_202625` | Sem Mar/Jul 25-26 PR | Mar–Jul 2026 | No | Posterior |
| 16 | `per_202630` | Intensivo Ago-2026 PR | Ago–Sep 2026 | No | Posterior (intensivo) |
| 17 | `per_202715` | Sem Sep/Ene 26-27 PR | Sep 2026–Ene 2027 | No | Posterior |

## Implementación

- `src/data/recap.json`: campo `tags: ["pandemia"]` en los periodos 1, 2 y 3.
- `src/domain/selectors.ts`: `hasPeriodTag(period, tag)` e `isPandemicPeriod(period)`.
- UI: badge **Pandemia** en la cabecera de esos periodos en **Periodos** y en el **Historial académico** de cada materia; el Vistazo muestra `3 de pandemia` en la tarjeta de periodos.
