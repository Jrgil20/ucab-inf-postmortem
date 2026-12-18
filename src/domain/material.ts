import type { Notebook, RecapData } from "./model";
import {
  getNotebookTopics,
  getSubjectsWithLinks,
  getSubject,
  type SubjectLinksEntry,
} from "./selectors";

export type MaterialFilter =
  | "todos"
  | "digitalizacion-pendiente"
  | "por-resumir"
  | "resumido"
  | "archivado"
  | "descartado";

export interface RegisteredMaterialQuery {
  query: string;
  subjectId: string | "all";
  materialFilter: MaterialFilter;
}

export interface GithubLinksQuery {
  query: string;
  subjectId: string | "all";
}

const dispositionOrder = { activo: 0, archivado: 1, descartado: 2 } as const;

export function matchesMaterialFilter(
  notebook: Notebook,
  filter: MaterialFilter,
): boolean {
  switch (filter) {
    case "todos":
      return true;
    case "digitalizacion-pendiente":
      return (
        notebook.disposition === "activo" &&
        (notebook.digitizationStatus === "pendiente" ||
          notebook.digitizationStatus === "en_proceso")
      );
    case "por-resumir":
      return notebook.disposition === "activo" && notebook.summaryStatus !== "resumido";
    case "resumido":
      return notebook.summaryStatus === "resumido";
    case "archivado":
      return notebook.disposition === "archivado";
    case "descartado":
      return notebook.disposition === "descartado";
    default:
      return false;
  }
}

function notebookSearchText(data: RecapData, notebook: Notebook): string {
  const subjectNames = notebook.subjectIds
    .map((id) => getSubject(data, id)?.name ?? "")
    .join(" ");
  const topicTitles = getNotebookTopics(data, notebook)
    .map((entry) => entry.topic.title)
    .join(" ");
  return [
    notebook.title,
    notebook.summary ?? "",
    notebook.period ?? "",
    notebook.year?.toString() ?? "",
    notebook.section ?? "",
    ...(notebook.instructors ?? []),
    subjectNames,
    topicTitles,
  ]
    .join(" ")
    .toLocaleLowerCase("es");
}

/** Material de estudio registrado, filtrado por texto, materia y estado de análisis. */
export function filterRegisteredMaterial(
  data: RecapData,
  { query, subjectId, materialFilter }: RegisteredMaterialQuery,
): Notebook[] {
  const normalizedQuery = query.trim().toLocaleLowerCase("es");
  return data.notebooks
    .filter((notebook) => {
      if (subjectId !== "all" && !notebook.subjectIds.includes(subjectId)) {
        return false;
      }
      if (!matchesMaterialFilter(notebook, materialFilter)) return false;
      if (!normalizedQuery) return true;
      return notebookSearchText(data, notebook).includes(normalizedQuery);
    })
    .sort(
      (a, b) =>
        dispositionOrder[a.disposition] - dispositionOrder[b.disposition] ||
        a.title.localeCompare(b.title, "es"),
    );
}

/** Repositorios y enlaces de GitHub agrupados por materia y filtrados por texto/materia. */
export function filterGithubLinks(
  data: RecapData,
  { query, subjectId }: GithubLinksQuery,
): SubjectLinksEntry[] {
  const normalizedQuery = query.trim().toLocaleLowerCase("es");
  return getSubjectsWithLinks(data)
    .map((entry): SubjectLinksEntry | null => {
      if (subjectId !== "all" && entry.subject.id !== subjectId) {
        return null;
      }
      if (!normalizedQuery) return entry;
      const subjectMatch =
        entry.subject.name.toLocaleLowerCase("es").includes(normalizedQuery) ||
        (entry.subject.code ?? "").toLocaleLowerCase("es").includes(normalizedQuery);
      if (subjectMatch) return entry;
      const matchingLinks = entry.links.filter(
        (link) =>
          link.label.toLocaleLowerCase("es").includes(normalizedQuery) ||
          link.url.toLocaleLowerCase("es").includes(normalizedQuery),
      );
      return matchingLinks.length > 0
        ? { subject: entry.subject, links: matchingLinks }
        : null;
    })
    .filter((entry): entry is SubjectLinksEntry => entry !== null);
}
