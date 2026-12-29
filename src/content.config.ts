import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// Each entry is a folder: <slug>/index.md plus its images.
const folderId = ({ entry }: { entry: string }) => entry.split("/")[0];

const projects = defineCollection({
  loader: glob({ pattern: "*/index.md", base: "./src/content/projects", generateId: folderId }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string().optional(),
      date: z.coerce.date(),
      /** Position in the projects grid; lower comes first. */
      order: z.number(),
      cover: image(),
      coverAlt: z.string(),
      categories: z.array(z.string()).default([]),
      tags: z.array(z.string()).default([]),
      client: z.string().optional(),
      /**
       * published: in the grid. unlisted: has a page (shareable link) but isn't in the grid.
       * archived: kept in the repo but not built at all.
       */
      status: z.enum(["published", "unlisted", "archived"]).default("published"),
    }),
});

const courses = defineCollection({
  loader: glob({ pattern: "*/index.md", base: "./src/content/courses", generateId: folderId }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      year: z.number(),
      cover: image(),
      syllabus: z.url().optional(),
      projects: z
        .array(
          z.object({
            title: z.string(),
            url: z.url(),
            description: z.string(),
            image: image().optional(),
          })
        )
        .default([]),
    }),
});

export const collections = { projects, courses };
