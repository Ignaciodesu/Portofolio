import fs from "fs";
import path from "path";

const DB_PATH = path.resolve("data/projects.json");

export type Project = {
  id: string;
  title: string;
  slug: string;
  description: string;
  category: string;
  image: string;
  createdAt: string;
};

export function readProjects(): Project[] {
  const raw = fs.readFileSync(DB_PATH, "utf-8");
  return JSON.parse(raw);
}

export function saveProjects(projects: Project[]) {
  fs.writeFileSync(DB_PATH, JSON.stringify(projects, null, 2));
}
