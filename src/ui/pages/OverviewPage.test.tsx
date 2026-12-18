// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it } from "vitest";
import { OverviewPage } from "./OverviewPage";

describe("OverviewPage", () => {
  afterEach(cleanup);

  it("muestra métricas consistentes y un resumen de las 28 materias con trabajo, incluidos enlaces", () => {
    const { container } = render(
      <MemoryRouter>
        <OverviewPage />
      </MemoryRouter>,
    );

    expect(
      screen.getByText(
        "38 fichas 202415 · 13 PDFs plan anterior · 4 pendientes (1 OCR · 3 sin localizar)",
      ),
    ).toBeTruthy();
    expect(
      screen.getByText("13 semestrales (3 de pandemia) · 2 intensivos · 2 de extensión"),
    ).toBeTruthy();

    expect(container.querySelectorAll(".subject-card")).toHaveLength(6);
    expect(screen.getByRole("link", { name: /Ver todas \(28\)/ })).toBeTruthy();
    expect(screen.getByRole("heading", { level: 3, name: "Álgebra Lineal" })).toBeTruthy();
    expect(screen.getByRole("heading", { level: 3, name: "Cálculo Vectorial" })).toBeTruthy();
    expect(screen.getByRole("heading", { level: 3, name: "Algoritmos y Programación I" })).toBeTruthy();
  });

  it("sustituye los hitos de egreso por planes y resumen de periodos", () => {
    render(
      <MemoryRouter>
        <OverviewPage />
      </MemoryRouter>,
    );

    expect(screen.queryByText(/Hitos de egreso/i)).toBeNull();
    expect(screen.queryByText(/Próximos hitos/i)).toBeNull();
    expect(screen.queryByText(/Sin hitos/i)).toBeNull();

    expect(screen.getByText("Planes de estudio")).toBeTruthy();
    expect(screen.getByText("Periodos por tipo")).toBeTruthy();
    expect(screen.getByText("Pandemia")).toBeTruthy();
    expect(screen.getByText("Semestrales")).toBeTruthy();
    expect(screen.getByText("Intensivos")).toBeTruthy();
    expect(screen.getByText("Extensión")).toBeTruthy();
  });
});
