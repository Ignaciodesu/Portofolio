import fs from "fs";
import path from "path";

export function loadProjects(category: string) {
  const filePath = path.join(process.cwd(), "data", "projects", `${category}.json`);
  const raw = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(raw);
}

export function loadProjectBySlug(category: string, slug: string) {
  const list = loadProjects(category);
  return list.find((p: any) => p.slug === slug);
}
