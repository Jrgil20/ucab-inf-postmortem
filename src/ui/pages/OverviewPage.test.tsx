// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it } from "vitest";
import { OverviewPage } from "./OverviewPage";

describe("OverviewPage", () => {
  afterEach(cleanup);

  it("muestra métricas consistentes y un resumen de las 30 materias con trabajo, incluidos enlaces", () => {
    const { container } = render(
      <MemoryRouter>
        <OverviewPage />
      </MemoryRouter>,
    );

    expect(
      screen.getByText(
        "38 fichas 202415 · 15 PDFs oficiales · 2 pendientes (2 sin localizar)",
      ),
    ).toBeTruthy();
    expect(
      screen.getByText("10 semestrales · 3 de pandemia · 2 intensivos · 2 de extensión"),
    ).toBeTruthy();

    expect(container.querySelectorAll(".subject-card")).toHaveLength(6);
    expect(container.querySelectorAll(".subject-card [role='progressbar']")).toHaveLength(0);
    expect(screen.getByRole("link", { name: /Ver todas \(30\)/ })).toBeTruthy();
    expect(screen.getByRole("heading", { level: 3, name: "Álgebra Lineal" })).toBeTruthy();
    expect(screen.getByRole("heading", { level: 3, name: "Cálculo Vectorial" })).toBeTruthy();
    expect(screen.getByRole("heading", { level: 3, name: "Algoritmos y Programación I" })).toBeTruthy();
  });

  it("separa en las tarjetas el proyecto de la materia de los enlaces externos", () => {
    const { container } = render(
      <MemoryRouter>
        <OverviewPage />
      </MemoryRouter>,
    );

    const algProgCard = Array.from(container.querySelectorAll(".subject-card")).find((card) =>
      card.textContent?.includes("Algoritmos y Programación I"),
    );
    expect(algProgCard?.textContent).toContain("Proyecto de la materia");
    expect(algProgCard?.textContent).toContain("3 enlaces");
    expect(algProgCard?.textContent).toContain("Pensamiento algorítmico");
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
    expect(screen.queryByText(/Qué falta/i)).toBeNull();
    expect(screen.queryByText(/Frentes abiertos/i)).toBeNull();

    expect(screen.getByText("Planes de estudio")).toBeTruthy();
    expect(screen.getByText("Periodos por tipo")).toBeTruthy();
    expect(screen.getByText("Pandemia")).toBeTruthy();
    expect(screen.getByText("Semestrales")).toBeTruthy();
    expect(screen.getByText("Intensivos")).toBeTruthy();
    expect(screen.getByText("Extensión")).toBeTruthy();
  });

  it("muestra accesos directos a repositorios en GitHub, Google Drive para ucabistas y periodos", () => {
    render(
      <MemoryRouter>
        <OverviewPage />
      </MemoryRouter>,
    );

    expect(screen.getByRole("heading", { name: "Cómo usar esta guía" })).toBeTruthy();
    expect(
      screen.getByRole("link", { name: /Repositorios y proyectos/i }).getAttribute("href"),
    ).toBe("/material?tab=github");
    expect(
      screen.getByRole("link", { name: /Google Drive para ucabistas/i }).getAttribute("href"),
    ).toBe("/material?tab=drive");
    expect(
      screen.getByRole("link", { name: /Recorrido por periodo/i }).getAttribute("href"),
    ).toBe("/periodos");

    expect(screen.getByRole("heading", { name: /Apoya esta guía en GitHub/i })).toBeTruthy();
    const starLink = screen.getByRole("link", { name: /Dar estrella en GitHub/i });
    expect(starLink.getAttribute("href")).toBe(
      "https://github.com/Jrgil20/ucab-inf-postmortem",
    );
    expect(starLink.getAttribute("rel")).toBe("noopener noreferrer");
  });
});
