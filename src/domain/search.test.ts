import { describe, expect, it } from "vitest";
import { matchesSearch, normalizeSearchText } from "./search";

describe("normalización de búsqueda", () => {
  it("elimina acentos, ignora mayúsculas y normaliza puntuación", () => {
    expect(normalizeSearchText("Cálculo Vectorial")).toBe("calculo vectorial");
    expect(normalizeSearchText("ÁLGEBRA LINEAL")).toBe("algebra lineal");
    expect(normalizeSearchText("Formato_IEEE.pdf")).toBe("formato ieee pdf");
    expect(normalizeSearchText("  INFO-01 / 2024-15  ")).toBe("info 01 2024 15");
    expect(normalizeSearchText("Diseño y Programación")).toBe("diseno y programacion");
  });

  it("encuentra coincidencias sin acentos, sin distinguir mayúsculas ni puntuación", () => {
    expect(matchesSearch("Cálculo Vectorial", "calculo")).toBe(true);
    expect(matchesSearch("Cálculo Vectorial", "CALCULO VECTORIAL")).toBe(true);
    expect(matchesSearch("Álgebra Lineal", "algebra")).toBe(true);
    expect(matchesSearch("Formato_IEEE.pdf", "formato ieee")).toBe(true);
    expect(matchesSearch("TEP_Proyecto", "tep-proyecto")).toBe(true);
    expect(matchesSearch("Ingeniería del Software", "ingenieria del software")).toBe(true);
    expect(matchesSearch("Programación II", "programacion ii")).toBe(true);
    expect(matchesSearch("Cálculo Vectorial", "fisica")).toBe(false);
  });

  it("maneja consultas vacías o solo con símbolos", () => {
    expect(matchesSearch("Cálculo I", "")).toBe(true);
    expect(matchesSearch("Cálculo I", "   ")).toBe(true);
    expect(matchesSearch("Cálculo I", "---")).toBe(false);
  });
});
