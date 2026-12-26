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
  {
    id: "drv_sub-contabilidad-financiera",
    label: "Contabilidad financiera",
    url: "https://drive.google.com/drive/folders/1IjaXx9lQtITNIdBHycgdBsEmeZdyzFFA",
    kind: "carpeta",
    subjectId: "sub_contabilidad-financiera",
  },
  {
    id: "drv_sub-ecologia",
    label: "Ecología",
    url: "https://drive.google.com/drive/folders/1h-Mnc2GH829Q_qvr3krvzrwXZVoVab5y",
    kind: "carpeta",
    subjectId: "sub_ecologia-ambiente-sustentabilidad",
  },
  {
    id: "drv_sub-poo",
    label: "Programación orientada a objetos",
    url: "https://drive.google.com/drive/folders/1vf3Wmmegvyw9w5SnkMhPHJt3R7f6kwCi",
    kind: "carpeta",
    subjectId: "sub_programacion-orientada-objetos",
  },
  {
    id: "drv_sub-algebra-lineal",
    label: "Álgebra lineal",
    url: "https://drive.google.com/drive/folders/13ifncpwBSQxp0z_1jH7LpIwGCQI8Kus-",
    kind: "carpeta",
    subjectId: "sub_algebra-lineal",
  },
  {
    id: "drv_sub-edo",
    label: "Ecuaciones diferenciales ordinarias",
    url: "https://drive.google.com/drive/folders/1Z4MSv-SFiWON0V6NqikS0HjhiyrrAZZf",
    kind: "carpeta",
    subjectId: "sub_ecuaciones-diferenciales-ordinarias",
  },
  {
    id: "drv_sub-ingenieria-software",
    label: "Ingeniería del software",
    url: "https://drive.google.com/drive/folders/1uO9mWpD3coRBdd1LsZQi4sYcpiLxSBkO",
    kind: "carpeta",
    subjectId: "sub_ingenieria-software",
  },
  {
    id: "drv_sub-ingenieria-economica",
    label: "Ingeniería económica",
    url: "https://drive.google.com/drive/folders/18GZqERt2PGeoa1PX0oodev1nMos50IME",
    kind: "carpeta",
    subjectId: "sub_ingenieria-economica",
  },
  {
    id: "drv_sub-organizacion-computador",
    label: "Organización del computador",
    url: "https://drive.google.com/drive/folders/1JGxfrqY3FYYhbWNz3k9oKtxAz6uGViOJ",
    kind: "carpeta",
    subjectId: "sub_organizacion-computador",
  },
  {
    id: "drv_sub-sistemas-base-datos",
    label: "Sistemas base de datos",
    url: "https://drive.google.com/drive/folders/1dXA1-BzcM3cY6Xp-21k6ZdZokSNT3keE",
    kind: "carpeta",
    subjectId: "sub_sistemas-bases-datos",
  },
  {
    id: "drv_sub-laboratorio-fisica",
    label: "Laboratorio de física",
    url: "https://drive.google.com/drive/folders/1veJCyoDeqSRN318jUdC0QJQtW-JOZIkp",
    kind: "carpeta",
    subjectId: "sub_laboratorio-fisica",
  },
  {
    id: "drv_sub-desarrollo-software",
    label: "Desarrollo de software",
    url: "https://drive.google.com/drive/folders/1MBfAqEIxK34pCpc-bjlLn-SaOHy2LQyN",
    kind: "carpeta",
    subjectId: "sub_desarrollo-software",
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
