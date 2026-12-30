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
    expect(screen.queryByRole("link", { name: /Después de la carga/i })).toBeNull();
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

  it("redirige la ruta anterior /ajustes a /acerca y muestra el enlace para dar estrella en GitHub", async () => {
    window.location.hash = "#/ajustes";
    render(<App />);
    await screen.findByRole("heading", {
      level: 1,
      name: /Acerca del proyecto y datos/i,
    });
    expect(window.location.hash).toBe("#/acerca");

    const sidebarStar = screen.getByRole("link", { name: /^Estrella en GitHub$/i });
    expect(sidebarStar.getAttribute("href")).toBe(
      "https://github.com/Jrgil20/ucab-inf-postmortem",
    );
    expect(sidebarStar.getAttribute("rel")).toBe("noopener noreferrer");
    expect(screen.getByRole("link", { name: /^Acerca$/i })).toBeTruthy();
  });
});
