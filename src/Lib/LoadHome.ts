import fs from "fs";
import path from "path";

export function loadHomeData() {
  const filePath = path.join(process.cwd(), "data", "home", "bio.json");
  const raw = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(raw);
}
