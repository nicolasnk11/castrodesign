import { describe, expect, it } from "vitest";
import { categories, filterProjects, projectCategory, type Project } from "@/lib/portfolio";

const projects: Project[] = categories.map((category, index) => ({ id: String(index), title: category, category, subtitle: "", image: "", challenge: "", solution: "", palette: [] }));
describe("Portfolio categories", () => {
  it("supports the four requested specialties", () => {
    expect(categories).toEqual(["Identidade Visual", "Branding", "Artes Esportivas", "Design Gráfico"]);
  });
  it("shows only projects in the selected category", () => {
    const filtered = filterProjects(projects, "Artes Esportivas");
    expect(filtered).toHaveLength(1);
    expect(filtered[0]?.category).toBe("Artes Esportivas");
    expect(filterProjects(projects, "Todos")).toHaveLength(4);
  });
  it("transfers the case category to the quotation", () => {
    const project = projects.find((entry) => entry.category === "Branding");
    if (!project) throw new Error("Missing branding case");
    expect(projectCategory(project)).toBe("Branding");
  });
});