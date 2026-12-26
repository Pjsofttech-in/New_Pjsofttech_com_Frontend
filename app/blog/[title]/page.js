import Page from "../../../components/Blogs/BlogContent";

export async function generateMetadata({ params }) {
  const resolved = await params;
  const rawTitle = resolved?.title ? decodeURIComponent(resolved.title) : 'Blog Article';
  const cleanTitle = rawTitle.replace(/-/g, " ").trim();
  const fullTitle = cleanTitle.length <= 44 ? `${cleanTitle} | PJSoftTech` : cleanTitle.slice(0, 59);
  const canonical = `/blog/${resolved?.title || ""}`;
  const fullUrl = `https://www.pjsofttech.com${canonical}`;
  return {
    title: {
      absolute: fullTitle,
    },
    description: 'Read detailed insights on ERP, CRM, and education technology from the PJSoftTech team.',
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
      description: 'Read detailed insights on ERP, CRM, and education technology from the PJSoftTech team.',
      url: fullUrl,
      images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: fullTitle }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: 'Read detailed insights on ERP, CRM, and education technology from the PJSoftTech team.',
      images: ["/og-image.jpg"],
    },
  };
}

export default function BlogPage() {
  return <Page />;
}
