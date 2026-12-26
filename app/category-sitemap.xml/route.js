const SITE_URL = "https://www.pjsofttech.com";

const categoryRoutes = [
  "/",
  "/solutions",
  "/modules",
  "/pricing",
  "/apps",
  "/blogs",
  "/clients",
  "/about",
  "/team",
  "/organization",
  "/become",
  "/contact-us",
  "/contact-page",
  "/freescholarship",
  "/career-post",
];

export function GET() {
  const urls = categoryRoutes
    .map(
      (route) =>
        `  <url>\n    <loc>${SITE_URL}${route}</loc>\n    <lastmod>2026-12-26</lastmod>\n  </url>`
    )
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
    },
  });
}
