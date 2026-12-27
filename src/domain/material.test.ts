import { describe, expect, it } from "vitest";
import { recapData } from "../data/recap";
import { filterGithubLinks, filterRegisteredMaterial } from "./material";

describe("filtros de material de estudio", () => {
  it("filtra el material registrado por texto, materia y estado", () => {
    expect(
      filterRegisteredMaterial(recapData, {
        query: "",
        subjectId: "all",
        materialFilter: "todos",
      }).map((notebook) => notebook.id),
    ).toEqual(["nb_algebra-lineal-202415", "nb_calculo-vectorial-202420"]);

    expect(
      filterRegisteredMaterial(recapData, {
        query: "Gauss",
        subjectId: "all",
        materialFilter: "todos",
      }).map((notebook) => notebook.id),
    ).toEqual(["nb_calculo-vectorial-202420"]);

    expect(
      filterRegisteredMaterial(recapData, {
        query: "",
        subjectId: "sub_algebra-lineal",
        materialFilter: "por-resumir",
      }),
    ).toEqual([]);

    expect(
      filterRegisteredMaterial(recapData, {
        query: "",
        subjectId: "all",
        materialFilter: "resumido",
      }).map((notebook) => notebook.id),
    ).toEqual(["nb_algebra-lineal-202415", "nb_calculo-vectorial-202420"]);
  });

  it("filtra los enlaces de GitHub por materia, etiqueta y URL", () => {
    const all = filterGithubLinks(recapData, { query: "", subjectId: "all" });
    expect(all).toHaveLength(28);
    expect(all.reduce((total, entry) => total + entry.links.length, 0)).toBe(68);

    expect(
      filterGithubLinks(recapData, {
        query: "",
        subjectId: "sub_computacion-nube",
      }).map((entry) => entry.subject.id),
    ).toEqual(["sub_computacion-nube"]);

    expect(
      filterGithubLinks(recapData, { query: "TEP_Proyecto", subjectId: "all" }).map(
        (entry) => entry.subject.id,
      ),
    ).toEqual(["sub_topicos-especiales-programacion"]);

    expect(
      filterGithubLinks(recapData, { query: "no-existe-xyz", subjectId: "all" }),
    ).toEqual([]);

    expect(
      filterRegisteredMaterial(recapData, {
        query: "calculo",
        subjectId: "all",
        materialFilter: "todos",
      }).map((notebook) => notebook.id),
    ).toEqual(["nb_calculo-vectorial-202420"]);

    expect(
      filterGithubLinks(recapData, {
        query: "topicos especiales de programacion",
        subjectId: "all",
      }).map((entry) => entry.subject.id),
    ).toEqual(["sub_topicos-especiales-programacion"]);
  });
});
