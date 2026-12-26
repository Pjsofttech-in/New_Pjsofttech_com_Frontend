const SITE_URL = "https://www.pjsofttech.com";

const productRoutes = [
  "/school-new-management-system",
  "/college-management-software",
  "/academy-management-software",
  "/institute-management-software",
  "/company-management-system",
  "/student-information-system",
  "/online-admission-system",
  "/admission-management-system",
  "/fees-management-system",
  "/online-examination-system",
  "/attendance-management-system",
  "/higher-education-system",
  "/income-expenses-management-system",
  "/employee-management-system",
  "/enquiry-management-software",
  "/Shippment-management-software",
  "/hostel-managment-system",
  "/project-management-system",
  "/study-point-management-system",
  "/hr-management-system",
  "/payroll-management-system",
  "/sales-management-system",
  "/classroom-management-system",
  "/test-series-management-system",
  "/ecommerce-management-system",
  "/book-shop-management-system",
  "/apps",
  "/pricing",
];

export function GET() {
  const urls = productRoutes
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
