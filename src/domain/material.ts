import type { Notebook, RecapData } from "./model";
import { matchesSearch } from "./search";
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
  ].join(" ");
}

/** Material de estudio registrado, filtrado por texto, materia y estado de análisis. */
export function filterRegisteredMaterial(
  data: RecapData,
  { query, subjectId, materialFilter }: RegisteredMaterialQuery,
): Notebook[] {
  const trimmedQuery = query.trim();
  return data.notebooks
    .filter((notebook) => {
      if (subjectId !== "all" && !notebook.subjectIds.includes(subjectId)) {
        return false;
      }
      if (!matchesMaterialFilter(notebook, materialFilter)) return false;
      if (!trimmedQuery) return true;
      return matchesSearch(notebookSearchText(data, notebook), trimmedQuery);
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
  const trimmedQuery = query.trim();
  return getSubjectsWithLinks(data)
    .map((entry): SubjectLinksEntry | null => {
      if (subjectId !== "all" && entry.subject.id !== subjectId) {
        return null;
      }
      if (!trimmedQuery) return entry;
      const subjectHaystack = `${entry.subject.name} ${entry.subject.code ?? ""}`;
      if (matchesSearch(subjectHaystack, trimmedQuery)) return entry;
      const matchingLinks = entry.links.filter((link) =>
        matchesSearch(`${link.label} ${link.url}`, trimmedQuery),
      );
      return matchingLinks.length > 0
        ? { subject: entry.subject, links: matchingLinks }
        : null;
    })
    .filter((entry): entry is SubjectLinksEntry => entry !== null);
}
