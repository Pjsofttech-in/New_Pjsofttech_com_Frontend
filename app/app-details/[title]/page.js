import Page from "../../../components/Solutions/AppDetail";

export async function generateMetadata({ params }) {
  const resolved = await params;
  const rawTitle = resolved?.title ? decodeURIComponent(resolved.title) : 'App Development Details';
  const cleanTitle = rawTitle.replace(/-/g, " ").trim();
  const fullTitle = cleanTitle.length <= 44 ? `${cleanTitle} | PJSoftTech` : cleanTitle.slice(0, 59);
  const canonical = `/app-details/${resolved?.title || ""}`;
  const fullUrl = `https://www.pjsofttech.com${canonical}`;
  return {
    title: {
      absolute: fullTitle,
    },
    description: 'Explore PJSoftTech custom mobile and web application case studies built for publishing, education, and logistics.',
    alternates: {
      canonical,
      languages: {
        "en-IN": fullUrl,
        en: fullUrl,
        "x-default": fullUrl,
      },
    },
    openGraph: {
      type: "article",
      siteName: "PJSoftTech",
      title: fullTitle,
      description: 'Explore PJSoftTech custom mobile and web application case studies built for publishing, education, and logistics.',
      url: fullUrl,
      images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: fullTitle }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: 'Explore PJSoftTech custom mobile and web application case studies built for publishing, education, and logistics.',
      images: ["/og-image.jpg"],
    },
  };
}

export default function AppDetailsPage() {
  return <Page />;
}
