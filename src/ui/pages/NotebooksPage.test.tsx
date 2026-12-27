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

  it("muestra primero los enlaces de GitHub y luego el material registrado en pestañas", () => {
    const { container } = renderNotebooksPage();

    const tabs = screen.getAllByRole("tab");
    expect(tabs[0].textContent).toMatch(/Enlaces de GitHub/i);
    expect(tabs[1].textContent).toMatch(/Google Drive/i);
    expect(tabs[2].textContent).toMatch(/Material registrado/i);
    expect(tabs[0].getAttribute("aria-selected")).toBe("true");
    expect(container.querySelectorAll(".github-card")).toHaveLength(28);
    expect(container.querySelectorAll(".notebook-card")).toHaveLength(0);
    expect(screen.queryByLabelText("Estado de análisis")).toBeNull();

    fireEvent.click(screen.getByRole("tab", { name: /Material registrado/i }));

    expect(container.querySelectorAll(".notebook-card")).toHaveLength(2);
    expect(container.querySelectorAll(".github-card")).toHaveLength(0);
    expect(screen.getByLabelText("Estado de análisis")).toBeTruthy();
  });

  it("muestra la pestaña de Google Drive con el aviso de correo académico y filtros", () => {
    renderNotebooksPage();

    fireEvent.click(screen.getByRole("tab", { name: /Google Drive/i }));

    expect(
      screen.getByText(/debes iniciar sesión con tu correo académico de la UCAB/i),
    ).toBeTruthy();
    expect(screen.getByText("Raíz de Ucab")).toBeTruthy();
    expect(screen.getByText("Carpetas por materia")).toBeTruthy();
    expect(screen.getByText("Carpetas por semestre")).toBeTruthy();
    expect(screen.queryByText("Archivos sueltos listados")).toBeNull();
    expect(screen.getByText("Otros archivos sueltos y mallas curriculares")).toBeTruthy();

    fireEvent.change(screen.getByLabelText("Buscar"), {
      target: { value: "Formato_IEEE" },
    });
    expect(screen.getByRole("status").textContent).toContain("1 elemento en Google Drive");
    expect(screen.getByText("Formato_IEEE.pdf")).toBeTruthy();
  });

  it("filtra los enlaces de GitHub sin ocultar la sección por el filtro de estado", () => {
    const { container } = renderNotebooksPage();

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

    const tepCard = Array.from(container.querySelectorAll(".github-card")).find((card) =>
      card.textContent?.includes("Tópicos Especiales de Programación"),
    );
    expect(tepCard?.textContent).toContain("Proyecto de la materia");
    expect(tepCard?.textContent).toContain("Otros enlaces");
  });

  it("filtra el material registrado por estado de análisis", () => {
    const { container } = renderNotebooksPage();
    fireEvent.click(screen.getByRole("tab", { name: /Material registrado/i }));

    fireEvent.change(screen.getByLabelText("Estado de análisis"), {
      target: { value: "resumido" },
    });
    expect(container.querySelectorAll(".notebook-card")).toHaveLength(2);

    fireEvent.change(screen.getByLabelText("Estado de análisis"), {
      target: { value: "por-resumir" },
    });
    expect(screen.getByText("Ningún material coincide con los filtros")).toBeTruthy();
  });

  it("permite abrir la pestaña de Google Drive directamente con ?tab=drive", () => {
    render(
      <MemoryRouter initialEntries={["/material?tab=drive"]}>
        <NotebooksPage />
      </MemoryRouter>,
    );

    expect(screen.getByRole("tab", { name: /Google Drive/i }).getAttribute("aria-selected")).toBe(
      "true",
    );
    expect(screen.getByText("¿Eres ucabista? Acceso con correo académico")).toBeTruthy();
  });

  it("encuentra material en GitHub, Drive y registrado sin acentos ni puntuación exacta", () => {
    renderNotebooksPage();

    fireEvent.change(screen.getByLabelText("Buscar"), {
      target: { value: "tep proyecto" },
    });
    expect(screen.getByRole("status").textContent).toContain("1 materia · 1 enlace");

    fireEvent.click(screen.getByRole("tab", { name: /Google Drive/i }));
    fireEvent.change(screen.getByLabelText("Buscar"), {
      target: { value: "formato ieee" },
    });
    expect(screen.getByText("Formato_IEEE.pdf")).toBeTruthy();

    fireEvent.click(screen.getByRole("tab", { name: /Material registrado/i }));
    fireEvent.change(screen.getByLabelText("Buscar"), {
      target: { value: "calculo" },
    });
    expect(screen.getByRole("status").textContent).toContain("1 material encontrado");
  });
});
