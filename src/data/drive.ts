export type DriveItemKind =
  | "carpeta"
  | "presentacion"
  | "word"
  | "documento"
  | "hoja_calculo"
  | "pdf"
  | "sitio";

export interface DriveItem {
  id: string;
  label: string;
  url: string;
  kind: DriveItemKind;
  parent?: string;
  updated?: string;
  subjectId?: string;
  note?: string;
}

export const DRIVE_ACCESS_NOTE =
  "Para abrir estos enlaces debes iniciar sesión con tu correo académico de la UCAB.";

export const DRIVE_KIND_LABEL: Record<DriveItemKind, string> = {
  carpeta: "Carpeta",
  presentacion: "Presentación",
  word: "Word",
  documento: "Google Doc",
  hoja_calculo: "Google Sheet",
  pdf: "PDF",
  sitio: "Google Site",
};

export const driveRootItems: DriveItem[] = [
  {
    id: "drv_root-ucab",
    label: "Ucab",
    url: "https://drive.google.com/drive/folders/1vKMcInto8RaZFLJc-4HGQLm6lW0ZorgD",
    kind: "carpeta",
    note: "Carpeta raíz del archivo académico en Google Drive.",
  },
  {
    id: "drv_root-pn8",
    label: "Ing.informáticaPN8/",
    url: "https://drive.google.com/drive/folders/114SJF9G2KM_4-nz35sQV7C5HfgrtLfWe",
    kind: "carpeta",
    parent: "Ucab",
  },
  {
    id: "drv_root-ccs",
    label: "Ing.InformaticaCCS/",
    url: "https://drive.google.com/drive/folders/1g-7o3kPCKBFnvqy8mEtMN0ZPvOXCWk-g",
    kind: "carpeta",
    parent: "Ucab",
  },
  {
    id: "drv_root-ccs-sem3",
    label: "Semestre 3/",
    url: "https://drive.google.com/drive/folders/1NugRzskt_eHADfeFAor009wufE7P7c7g",
    kind: "carpeta",
    parent: "Ing.InformaticaCCS/",
  },
  {
    id: "drv_root-ccs-malla-202025",
    label: "202025-malla_curricular.pdf",
    url: "https://drive.google.com/file/d/1bZ-l4MYRsnjbGm1p_EnkkLS7yc7yDauS/view?usp=drivesdk",
    kind: "pdf",
    parent: "Ing.InformaticaCCS/",
  },
  {
    id: "drv_root-site-presentacion",
    label: "Presentación del alumno (Google Site)",
    url: "https://sites.google.com/d/1Zjv9ZNUL8Evo36oNyOMMkOCVTUxAYGF5/edit?ouid=115516433136428247475",
    kind: "sitio",
    parent: "Ucab",
  },
];

export const driveSemesterFolders: DriveItem[] = [
  {
    id: "drv_sem-2",
    label: "Semestre_2",
    url: "https://drive.google.com/drive/folders/1k948Y42If0HRM9HxDpzIDhDx5DmywGqa",
    kind: "carpeta",
    parent: "Ing.informáticaPN8/",
  },
  {
    id: "drv_sem-3",
    label: "Semestre_3",
    url: "https://drive.google.com/drive/folders/1QWBpLtcA_Msw-TDgRRwEvVAihBSkwTJX",
    kind: "carpeta",
    parent: "Ing.informáticaPN8/",
  },
  {
    id: "drv_sem-4",
    label: "Semestre_4",
    url: "https://drive.google.com/drive/folders/1ExBC9gVmd5DU3paShTkzsTaDIACFpsHM",
    kind: "carpeta",
    parent: "Ing.informáticaPN8/",
  },
  {
    id: "drv_sem-5",
    label: "semestre_5",
    url: "https://drive.google.com/drive/folders/1EIqgL6XXNJvPXVcqAqHTrFSGjCvfeHZJ",
    kind: "carpeta",
    parent: "Ing.informáticaPN8/",
  },
  {
    id: "drv_sem-7",
    label: "Semestre_7",
    url: "https://drive.google.com/drive/folders/1bbhrFdJU1wId9NnqrXrNUbc-ALpmWPpz",
    kind: "carpeta",
    parent: "Ing.informáticaPN8/",
  },
];

export const driveSubjectFolders: DriveItem[] = [
  {
    id: "drv_sub-bd",
    label: "Bd",
    url: "https://drive.google.com/drive/folders/1IIOqCT4ALXC0WMK9w7H1Qj6Y2zR0xj6q",
    kind: "carpeta",
    parent: "Ing.informáticaPN8/",
    subjectId: "sub_sistemas-bases-datos",
  },
  {
    id: "drv_sub-bi",
    label: "BI",
    url: "https://drive.google.com/drive/folders/1EUu3TIGHExFp5YwiaTZF5wD7hokDxFJB",
    kind: "carpeta",
    parent: "Ing.informáticaPN8/",
    subjectId: "sub_inteligencia-negocios",
  },
  {
    id: "drv_sub-ciberseguridad",
    label: "Ciberseguridad",
    url: "https://drive.google.com/drive/folders/1EEsrParGveds9xQevYna___w2LW9ichX",
    kind: "carpeta",
    parent: "Ing.informáticaPN8/",
    subjectId: "sub_ciberseguridad",
  },
  {
    id: "drv_sub-evaluacion",
    label: "Evaluacion",
    url: "https://drive.google.com/drive/folders/1bT3JvsauVDuNaGkfgd0wmuOmmUcWLJYT",
    kind: "carpeta",
    parent: "Ing.informáticaPN8/",
    subjectId: "sub_evaluacion-sistemas-informaticos",
  },
  {
    id: "drv_sub-redes",
    label: "Redes",
    url: "https://drive.google.com/drive/folders/1s4ATMAZuAGYJKlFBfC1qlf5oiqXMCWUF",
    kind: "carpeta",
    parent: "Ing.informáticaPN8/",
    subjectId: "sub_redes-comunicacion-datos",
  },
  {
    id: "drv_sub-sqa",
    label: "SQA",
    url: "https://drive.google.com/drive/folders/1Gub3iVnnAg2BhbGkcBCSErQoEqmUtkak",
    kind: "carpeta",
    parent: "Ing.informáticaPN8/",
    subjectId: "sub_aseguramiento-calidad-software",
  },
];

export const driveLooseFiles: DriveItem[] = [
  {
    id: "drv_file-togaf",
    label: "Arquitectura Empresarial con TOGAF",
    url: "https://docs.google.com/presentation/d/1g8x8XXeNsB9TrWIKuRc0ppIbPzRAzFA-q8e_upzIF1M/edit?usp=drivesdk&ouid=115516433136428247475",
    kind: "presentacion",
    parent: "Ing.informáticaPN8/",
    updated: "May 2026",
    subjectId: "sub_arquitecturas-empresariales",
  },
  {
    id: "drv_file-srs-ieee830",
    label: "SRS_IEEE830_Enhanced.docx",
    url: "https://drive.google.com/file/d/1zaX5WtODyHC4ZwcNdfLmG-ZDnTyt30n3/view?usp=drivesdk",
    kind: "word",
    parent: "Ing.informáticaPN8/",
    updated: "Nov 2025",
    subjectId: "sub_ingenieria-requisitos",
  },
  {
    id: "drv_file-actividad-ddd",
    label: "ActividadDDD_JGil-GCastellano",
    url: "https://docs.google.com/document/d/1zL3_na_SeadKX_OtbWwKHzEfy1zGiB2M7r_SJQS7Ui4/edit?usp=drivesdk&ouid=115516433136428247475",
    kind: "documento",
    parent: "Ing.informáticaPN8/",
    updated: "Nov 2025",
    subjectId: "sub_desarrollo-software",
  },
  {
    id: "drv_file-ingles-1",
    label: "Ingles 1",
    url: "https://docs.google.com/document/d/1FX1Cvrjdedi3tz7PUwl0-PVZC9GT3jUeJMMZJSRW7D8/edit?usp=drivesdk&ouid=115516433136428247475",
    kind: "documento",
    parent: "Ing.informáticaPN8/",
    updated: "Sep 2025",
    subjectId: "sub_ingles-i",
  },
  {
    id: "drv_file-ingles-2",
    label: "ingles II",
    url: "https://docs.google.com/document/d/18RV8v0qDYF6OBS-F0A99yzBB6ZTHSyyAMo2amoID2PM/edit?usp=drivesdk&ouid=115516433136428247475",
    kind: "documento",
    parent: "Ing.informáticaPN8/",
    updated: "Abr 2026",
    subjectId: "sub_ingles-ii",
  },
];

export const driveOtherLooseFiles: DriveItem[] = [
  {
    id: "drv_other-estructura-ers",
    label: "Estructura y Contenido de ERS",
    url: "https://docs.google.com/document/d/1GK06utEsY_V1jwMR9vTOp4e3fU12PnwNY8dnNB6sHTg/edit?usp=drivesdk&ouid=115516433136428247475",
    kind: "documento",
    parent: "Ing.informáticaPN8/",
    updated: "Nov 2025",
    subjectId: "sub_ingenieria-requisitos",
  },
  {
    id: "drv_other-formato-ieee",
    label: "Formato_IEEE.pdf",
    url: "https://drive.google.com/file/d/11OsJ5sjpsemYt9q8L6YLH5LwSkxDZmBO/view?usp=drivesdk",
    kind: "pdf",
    parent: "Ing.informáticaPN8/",
    updated: "Nov 2025",
  },
  {
    id: "drv_other-malla-202415",
    label: "202415-malla_curricular.pdf",
    url: "https://drive.google.com/file/d/1LNlyPEX6LP2NrTdy32eDj4dfZMQm9tA5/view?usp=drivesdk",
    kind: "pdf",
    parent: "Ing.informáticaPN8/",
    updated: "Jul 2024",
  },
  {
    id: "drv_other-malla-202415-info",
    label: "202415-INFO-malla_curricular.pdf",
    url: "https://drive.google.com/file/d/10MS9tmKfw4cz9kH_HzEuyQ22iuc3l4IG/view?usp=drivesdk",
    kind: "pdf",
    parent: "Ing.informáticaPN8/",
    updated: "Oct 2023",
  },
];

export const allDriveItems: DriveItem[] = [
  ...driveRootItems,
  ...driveSemesterFolders,
  ...driveSubjectFolders,
  ...driveLooseFiles,
  ...driveOtherLooseFiles,
];

export function getDriveItemsForSubject(subjectId: string): DriveItem[] {
  return allDriveItems.filter((item) => item.subjectId === subjectId);
}

export function getDriveSubjectIds(): string[] {
  return Array.from(
    new Set(
      allDriveItems
        .map((item) => item.subjectId)
        .filter((id): id is string => id !== undefined),
    ),
  );
}
