// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { APP_IDENTITY } from "../../domain/identity";
import { AboutPage } from "./AboutPage";

describe("AboutPage", () => {
  afterEach(cleanup);

  it("muestra identidad del proyecto, procedencia no oficial y enlaces al repositorio en GitHub", () => {
    render(<AboutPage />);

    expect(
      screen.getByRole("heading", { level: 1, name: /Acerca del proyecto y datos/i }),
    ).toBeTruthy();

    const starLink = screen.getByRole("link", { name: /Dar estrella en GitHub/i });
    expect(starLink.getAttribute("href")).toBe(APP_IDENTITY.repoUrl);
    expect(starLink.getAttribute("rel")).toBe("noopener noreferrer");

    const issuesLink = screen.getByRole("link", { name: /Sugerir o reportar/i });
    expect(issuesLink.getAttribute("href")).toBe(APP_IDENTITY.issuesUrl);

    expect(screen.getByText("No oficial")).toBeTruthy();
    expect(screen.getByRole("button", { name: /Exportar JSON/i })).toBeTruthy();
  });
});
