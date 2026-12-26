const SITE_URL = "https://www.pjsofttech.com";

const imageEntries = [
  {
    page: "/",
    images: [
      {
        loc: "/images/hero-dashboard.webp",
        title: "PJSoftTech ERP and CRM Software Banner",
      },
      {
        loc: "/og-image.jpg",
        title: "PJSoftTech ERP, CRM & School Management Software Pune",
      },
      {
        loc: "/logoPj.webp",
        title: "PJSoftTech Pvt. Ltd. Logo",
      },
      {
        loc: "/images/pj-chatbot-logo.webp",
        title: "PJSoftTech AI Assistant Logo",
      },
    ],
  },
  {
    page: "/about",
    images: [
      {
        loc: "/og-image.jpg",
        title: "About PJSoftTech Pvt. Ltd. Pune",
      },
    ],
  },
  {
    page: "/pricing",
    images: [
      {
        loc: "/og-image.jpg",
        title: "PJSoftTech ERP & CRM Pricing Plans",
      },
    ],
  },
];

export function GET() {
  const urls = imageEntries
    .map((entry) => {
      const imgs = entry.images
        .map(
          (img) =>
            `    <image:image>\n      <image:loc>${SITE_URL}${img.loc}</image:loc>\n      <image:title>${img.title}</image:title>\n    </image:image>`
        )
        .join("\n");
      return `  <url>\n    <loc>${SITE_URL}${entry.page}</loc>\n${imgs}\n  </url>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"\n        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${urls}\n</urlset>\n`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
    },
  });
}
