import { parseRecapData, type Notebook, type RecapData, type Topic } from "../domain/model";
import { createMarkdownCollection } from "./markdownCollection";
import rawRecap from "./recap.json";

const content = createMarkdownCollection(
  import.meta.glob("./content/**/*.md", {
    query: "?raw",
    import: "default",
  }) as Record<string, () => Promise<unknown>>,
  "./content/",
);

export const recapData: RecapData = parseRecapData(rawRecap);

export function getAvailableContentRefs(): string[] {
  return content.refs;
}

/** Carga bajo demanda un Markdown de `src/data/content/` por su ruta relativa. */
export function loadContentRef(ref: string | undefined): Promise<string | null> {
  return content.load(ref);
}

export function resolveNotebookContent(notebook: Notebook): Promise<string | null> {
  if (!notebook.contentRef || notebook.contentRef.format !== "markdown") {
    return Promise.resolve(null);
  }
  return content.load(notebook.contentRef.ref);
}

export function resolveTopicContent(topic: Topic): Promise<string | null> {
  if (!topic.contentRef || topic.contentRef.format !== "markdown") {
    return Promise.resolve(null);
  }
  return content.load(topic.contentRef.ref);
}
