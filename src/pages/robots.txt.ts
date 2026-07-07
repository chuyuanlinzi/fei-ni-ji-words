import type { APIRoute } from "astro";
import { getSiteOrigin } from "../data/pages";

export const prerender = true;

export const GET: APIRoute = async () => {
  const siteOrigin = getSiteOrigin();

  return new Response(`User-agent: *\nAllow: /\nSitemap: ${siteOrigin}/sitemap.xml\n`, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
};
