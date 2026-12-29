// Redirect stubs so links to the old Jekyll URLs (e.g. /projects/2019/bleed.html) keep working.
// GitHub Pages can't send real redirects, so each old path gets a tiny HTML page that forwards.
import type { APIRoute, GetStaticPaths } from "astro";
import legacy from "../legacy-redirects.json";

const redirects: Record<string, string> = {
  "/about.html": "/about/",
  "/teaching.html": "/teaching/",
  "/projects/tags.html": "/projects/",
  "/projects/categories.html": "/projects/",
  "/projects/archive/2011-5-1-mural.html": "/projects/",
  "/projects/archive/skills.html": "/about/",
  ...legacy,
};

export const getStaticPaths = (() =>
  Object.entries(redirects).map(([from, to]) => ({
    params: { legacy: from.slice(1) },
    props: { to },
  }))) satisfies GetStaticPaths;

export const GET: APIRoute = ({ props, site }) => {
  const to = new URL(props.to, site).href;
  const html = `<!doctype html><meta charset="utf-8"><title>Redirecting…</title><link rel="canonical" href="${to}"><meta http-equiv="refresh" content="0; url=${to}"><a href="${to}">${to}</a>`;
  return new Response(html, { headers: { "Content-Type": "text/html; charset=utf-8" } });
};
