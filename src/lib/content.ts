import { getCollection, type CollectionEntry } from "astro:content";

type Project = CollectionEntry<"projects">;

const byGridOrder = (a: Project, b: Project) => a.data.order - b.data.order || +b.data.date - +a.data.date;

/** Projects shown in the grid, in grid order. */
export async function getProjects() {
  const all = await getCollection("projects", (p) => p.data.status === "published");
  return all.sort(byGridOrder);
}

/** Every project that gets a page: published and unlisted (archived ones aren't built). */
export async function getProjectPages() {
  const all = await getCollection("projects", (p) => p.data.status !== "archived");
  return all.sort(byGridOrder);
}

/** Courses, newest first. */
export async function getCourses() {
  const all = await getCollection("courses");
  return all.sort((a, b) => b.data.year - a.data.year);
}
