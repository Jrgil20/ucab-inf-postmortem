// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { App } from "./App";

describe("skip link con HashRouter", () => {
  beforeEach(() => {
    window.scrollTo = vi.fn();
    Element.prototype.scrollIntoView = vi.fn();
    window.location.hash = "#/periodos";
  });

  afterEach(() => {
    cleanup();
    window.location.hash = "";
  });

  it("enfoca el contenido principal sin cambiar la ruta", async () => {
    render(<App />);
    const heading = await screen.findByRole("heading", {
      level: 1,
      name: /Periodos y histórico académico/i,
    });
    expect(heading).toBeTruthy();

    fireEvent.click(screen.getByRole("link", { name: /Saltar al contenido/i }));

    expect(window.location.hash).toBe("#/periodos");
    expect(document.activeElement).toBe(document.getElementById("contenido"));
    expect(
      screen.getByRole("heading", { level: 1, name: /Periodos y histórico académico/i }),
    ).toBeTruthy();
    expect(screen.getByRole("link", { name: /Después de la carga/i })).toBeTruthy();
  });

  it("muestra el hito de cierre de CodeMentor en /cierre", async () => {
    window.location.hash = "#/cierre";
    render(<App />);
    await screen.findByRole("heading", {
      level: 1,
      name: /Hitos de egreso y trayectoria/i,
    });
    expect(
      await screen.findByRole("heading", {
        level: 3,
        name: /CodeMentor — plataforma de tutorías UCAB/i,
      }),
    ).toBeTruthy();
    expect(screen.getByRole("link", { name: /CodeMentor — sitio web/i })).toBeTruthy();
    expect(screen.getByRole("link", { name: /Repositorio CodeMentor/i })).toBeTruthy();
  });

  it("redirige el índice antiguo /materias a /periodos", async () => {
    window.location.hash = "#/materias";
    render(<App />);
    await screen.findByRole("heading", {
      level: 1,
      name: /Periodos y histórico académico/i,
    });
    expect(window.location.hash).toBe("#/periodos");
  });
});
