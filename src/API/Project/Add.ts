import type { APIRoute } from "astro";
import fs from "fs";
import path from "path";
import { generateSlug } from "../../../lib/slug";
import { readProjects, saveProjects } from "../../../lib/store";

export const POST: APIRoute = async ({ request }) => {
  const form = await request.formData();

  const password = form.get("password")?.toString();
  if (password !== import.meta.env.ADMIN_PASSWORD) {
    return new Response("Unauthorized", { status: 401 });
  }

  const title = form.get("title")?.toString() ?? "";
  const description = form.get("description")?.toString() ?? "";
  const category = form.get("category")?.toString() ?? "";
  const image = form.get("image") as File;

  if (!title || !description || !category || !image) {
    return new Response("Invalid data", { status: 400 });
  }

  const slug = generateSlug(title);
  const projects = readProjects();

  if (projects.find(p => p.slug === slug)) {
    return new Response("Project already exists", { status: 409 });
  }

  const buffer = Buffer.from(await image.arrayBuffer());
  const fileName = `${slug}-${Date.now()}.${image.type.split("/")[1]}`;
  const uploadPath = path.resolve("public/uploads", fileName);

  fs.writeFileSync(uploadPath, buffer);

  projects.push({
    id: crypto.randomUUID(),
    title,
    slug,
    description,
    category,
    image: `/uploads/${fileName}`,
    createdAt: new Date().toISOString()
  });

  saveProjects(projects);

  return new Response(JSON.stringify({ success: true, slug }), {
    headers: { "Content-Type": "application/json" }
  });
};
