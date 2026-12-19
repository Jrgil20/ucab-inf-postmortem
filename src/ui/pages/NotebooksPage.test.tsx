// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it } from "vitest";
import { NotebooksPage } from "./NotebooksPage";

function renderNotebooksPage() {
  return render(
    <MemoryRouter>
      <NotebooksPage />
    </MemoryRouter>,
  );
}

describe("NotebooksPage", () => {
  afterEach(cleanup);

  it("separa el material registrado de los enlaces de GitHub en pestañas", () => {
    const { container } = renderNotebooksPage();

    expect(
      screen.getByRole("tab", { name: /Material registrado/i }).getAttribute("aria-selected"),
    ).toBe("true");
    expect(container.querySelectorAll(".notebook-card")).toHaveLength(2);
    expect(container.querySelectorAll(".github-card")).toHaveLength(0);
    expect(screen.getByLabelText("Estado de análisis")).toBeTruthy();

    fireEvent.click(screen.getByRole("tab", { name: /Enlaces de GitHub/i }));

    expect(container.querySelectorAll(".github-card")).toHaveLength(26);
    expect(container.querySelectorAll(".notebook-card")).toHaveLength(0);
    expect(screen.queryByLabelText("Estado de análisis")).toBeNull();
  });

  it("filtra los enlaces de GitHub sin ocultar la sección por el filtro de estado", () => {
    const { container } = renderNotebooksPage();
    fireEvent.click(screen.getByRole("tab", { name: /Enlaces de GitHub/i }));

    fireEvent.change(screen.getByLabelText("Buscar"), {
      target: { value: "TEP_Proyecto" },
    });

    expect(screen.getByRole("status").textContent).toContain("1 materia · 1 enlace");
    expect(container.querySelectorAll(".github-card")).toHaveLength(1);
    expect(screen.getByText("Proyecto de la materia")).toBeTruthy();
    expect(screen.queryByText("Otros enlaces")).toBeNull();
  });

  it("secciona los enlaces de cada materia en proyecto y otros recursos", () => {
    const { container } = renderNotebooksPage();
    fireEvent.click(screen.getByRole("tab", { name: /Enlaces de GitHub/i }));

    const tepCard = Array.from(container.querySelectorAll(".github-card")).find((card) =>
      card.textContent?.includes("Tópicos Especiales de Programación"),
    );
    expect(tepCard?.textContent).toContain("Proyecto de la materia");
    expect(tepCard?.textContent).toContain("Otros enlaces");
  });

  it("filtra el material registrado por estado de análisis", () => {
    const { container } = renderNotebooksPage();
    fireEvent.change(screen.getByLabelText("Estado de análisis"), {
      target: { value: "resumido" },
    });
    expect(container.querySelectorAll(".notebook-card")).toHaveLength(2);

    fireEvent.change(screen.getByLabelText("Estado de análisis"), {
      target: { value: "por-resumir" },
    });
    expect(screen.getByText("Ningún material coincide con los filtros")).toBeTruthy();
  });
});
