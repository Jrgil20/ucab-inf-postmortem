import {
  parseProgramsData,
  type OfficialProgram,
  type ProgramsData,
} from "../domain/program";
import { createMarkdownCollection } from "./markdownCollection";
import rawPrograms from "./programs.json";

const content = createMarkdownCollection(
  import.meta.glob("./program-content/**/*.md", {
    query: "?raw",
    import: "default",
  }) as Record<string, () => Promise<unknown>>,
  "./program-content/",
);

export const programsData: ProgramsData = parseProgramsData(rawPrograms);

export function getAvailableProgramContentRefs(): string[] {
  return content.refs;
}

/** Carga bajo demanda el extracto Markdown de un PDF oficial. */
export function loadProgramContentRef(
  ref: string | undefined,
): Promise<string | null> {
  return content.load(ref);
}

export function resolveProgramContent(
  program: OfficialProgram,
): Promise<string | null> {
  return loadProgramContentRef(program.contentRef?.ref);
}
