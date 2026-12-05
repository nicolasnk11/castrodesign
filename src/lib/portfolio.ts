export const categories = ["Identidade Visual", "Branding", "Artes Esportivas", "Design Gráfico"] as const;
export type Category = (typeof categories)[number];

export type PaletteTone = {
  name: string;
  hex: string;
};

export type Project = {
  id: string;
  title: string;
  category: Category;
  subtitle: string;
  image: string;
  challenge: string;
  solution: string;
  palette: readonly PaletteTone[];
};

export function filterProjects(projects: readonly Project[], category: string) {
  return category === "Todos" ? projects : projects.filter((project) => project.category === category);
}

export function projectCategory(project: Project): Category {
  return project.category;
}