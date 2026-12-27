// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it } from "vitest";
import { PeriodsPage } from "./PeriodsPage";

function renderPeriodsPage() {
  return render(
    <MemoryRouter>
      <PeriodsPage />
    </MemoryRouter>,
  );
}

describe("PeriodsPage", () => {
  afterEach(cleanup);

  it("resume los proyectos de materias en lugar del conteo de notas", () => {
    renderPeriodsPage();
    expect(screen.getByText("12 proyectos de materias")).toBeTruthy();
    expect(screen.queryByText(/notas? de 17 o más/i)).toBeNull();
  });

  it("muestra los hitos de cada periodo aunque esté colapsado", () => {
    renderPeriodsPage();
    expect(screen.getByText("Cierre de la pandemia")).toBeTruthy();
    expect(screen.getByText("Irrupción de la IA")).toBeTruthy();
    expect(screen.getByText("Embajador estudiantil de IBM Z")).toBeTruthy();
    expect(screen.queryAllByRole("table")).toHaveLength(0);
  });

  it("inicia con los periodos colapsados y permite expandirlos", () => {
    renderPeriodsPage();
    expect(screen.queryAllByRole("table")).toHaveLength(0);

    const toggle = screen.getAllByRole("button", { name: /Ver \d+ materias?/i })[0]!;
    fireEvent.click(toggle);

    expect(screen.getAllByRole("table").length).toBeGreaterThan(0);
    expect(screen.getAllByRole("button", { name: "Ocultar" }).length).toBeGreaterThan(0);
  });

  it("busca materias y expande automáticamente el periodo que coincide", () => {
    renderPeriodsPage();
    fireEvent.change(screen.getByLabelText("Buscar"), {
      target: { value: "Cálculo Vectorial" },
    });

    expect(screen.getByRole("status").textContent).toContain("1 materia en 1 periodo");
    expect(screen.getAllByRole("link", { name: "Cálculo Vectorial" }).length).toBeGreaterThan(0);
    expect(
      screen.getByText(
        "Vectores, funciones de varias variables, integrales múltiples y campos vectoriales.",
      ),
    ).toBeTruthy();
    expect(screen.getAllByRole("table").length).toBe(1);
  });

  it("filtra por plan de estudio y por periodo", () => {
    renderPeriodsPage();
    fireEvent.change(screen.getByLabelText("Plan de estudio"), {
      target: { value: "plan_202415" },
    });
    expect(screen.getByRole("status").textContent).toContain("en 8 periodos");

    fireEvent.change(screen.getByLabelText("Plan de estudio"), {
      target: { value: "all" },
    });
    fireEvent.change(screen.getByLabelText("Periodo"), {
      target: { value: "pandemia" },
    });
    expect(screen.getByRole("status").textContent).toContain("en 3 periodos");

    fireEvent.change(screen.getByLabelText("Periodo"), {
      target: { value: "semestral" },
    });
    expect(screen.getByRole("status").textContent).toContain("en 10 periodos");
  });

  it("separa en Análisis el proyecto de la materia de los enlaces restantes", () => {
    renderPeriodsPage();
    fireEvent.change(screen.getByLabelText("Buscar"), {
      target: { value: "Algoritmos y Programación II" },
    });

    expect(screen.getByText("Proyecto de la materia")).toBeTruthy();
    expect(screen.getByText("1 enlace")).toBeTruthy();
    expect(screen.queryByText("2 enlaces")).toBeNull();
  });

  it("encuentra materias ignorando acentos, mayúsculas y puntuación", () => {
    renderPeriodsPage();
    fireEvent.change(screen.getByLabelText("Buscar"), {
      target: { value: "calculo vectorial" },
    });
    expect(screen.getByRole("status").textContent).toContain("1 materia en 1 periodo");
    expect(screen.getAllByRole("link", { name: "Cálculo Vectorial" }).length).toBeGreaterThan(0);

    fireEvent.change(screen.getByLabelText("Buscar"), {
      target: { value: "ALGEBRA" },
    });
    expect(screen.getAllByRole("link", { name: "Álgebra Lineal" }).length).toBeGreaterThan(0);
  });

  it("muestra un estado vacío cuando nada coincide", () => {
    renderPeriodsPage();
    fireEvent.change(screen.getByLabelText("Buscar"), {
      target: { value: "materia-que-no-existe-xyz" },
    });
    expect(screen.getByText("Ninguna materia coincide con los filtros")).toBeTruthy();
  });
});
