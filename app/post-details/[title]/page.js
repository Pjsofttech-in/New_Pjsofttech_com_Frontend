import Page from "../../../components/Solutions/PostDetails";

export async function generateMetadata({ params }) {
  const resolved = await params;
  const rawTitle = resolved?.title ? decodeURIComponent(resolved.title) : 'Solution Details';
  const cleanTitle = rawTitle.replace(/-/g, " ").trim();
  const fullTitle = cleanTitle.length <= 44 ? `${cleanTitle} | PJSoftTech` : cleanTitle.slice(0, 59);
  const canonical = `/post-details/${resolved?.title || ""}`;
  const fullUrl = `https://www.pjsofttech.com${canonical}`;
  return {
    title: {
      absolute: fullTitle,
    },
    description: 'Explore detailed features and benefits of PJSoftTech custom software, CRM, and ERP solutions.',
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
      description: 'Explore detailed features and benefits of PJSoftTech custom software, CRM, and ERP solutions.',
      url: fullUrl,
      images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: fullTitle }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: 'Explore detailed features and benefits of PJSoftTech custom software, CRM, and ERP solutions.',
      images: ["/og-image.jpg"],
    },
  };
}

export default function PostDetailsPage() {
  return <Page />;
}
