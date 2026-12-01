import type { MetadataRoute } from "next";
import { site } from "@/lib/projects";

/* Every public page. Keep in step with the routes in app/. */
const routes = ["/", "/services", "/pricing", "/projects", "/about", "/contact", "/privacy"];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((path) => ({
    url: `${site.url}${path === "/" ? "" : path}`,
    changeFrequency: "monthly",
    priority: ["/", "/services", "/pricing"].includes(path) ? 1 : 0.7,
  }));
}
