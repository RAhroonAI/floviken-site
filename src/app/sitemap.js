// Sitemap for search engines. Routes are listed explicitly rather than derived
// from tile-data so that pages without a tile (about, reserve/run) are included
// and the list stays obvious when routes are added.
//
// Add a route here when you add a page. Nothing breaks if you forget, but
// crawlers will find it more slowly.

const BASE = "https://floviken.se";

const routes = [
  { path: "", priority: 1.0 },
  { path: "/about", priority: 0.8 },
  { path: "/mirage", priority: 0.9 },
  { path: "/wake", priority: 0.7 },
  { path: "/foldspace", priority: 0.7 },
  { path: "/lowfire", priority: 0.7 },
  { path: "/doorstep", priority: 0.7 },
  { path: "/margin", priority: 0.7 },
  { path: "/sundown", priority: 0.7 },
  { path: "/daybreak", priority: 0.7 },
  { path: "/scribe", priority: 0.7 },
  { path: "/reserve", priority: 0.7 },
  { path: "/reserve/run", priority: 0.5 },
  { path: "/abyss", priority: 0.7 },
  { path: "/signal", priority: 0.5 },
];

export default function sitemap() {
  const lastModified = new Date();
  return routes.map(({ path, priority }) => ({
    url: `${BASE}${path}`,
    lastModified,
    changeFrequency: "monthly",
    priority,
  }));
}
