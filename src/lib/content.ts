import { getCollection } from "astro:content";

/** Published projects in grid order. */
export async function getProjects() {
  const all = await getCollection("projects", (p) => !p.data.draft);
  return all.sort((a, b) => a.data.order - b.data.order || +b.data.date - +a.data.date);
}

/** Courses, newest first. */
export async function getCourses() {
  const all = await getCollection("courses");
  return all.sort((a, b) => b.data.year - a.data.year);
}
