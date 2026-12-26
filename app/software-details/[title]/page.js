import Page from "../../../components/Solutions/SoftwareDetails";

export async function generateMetadata({ params }) {
  const resolved = await params;
  const rawTitle = resolved?.title ? decodeURIComponent(resolved.title) : 'Software Solution Details';
  const cleanTitle = rawTitle.replace(/-/g, " ").trim();
  const fullTitle = cleanTitle.length <= 44 ? `${cleanTitle} | PJSoftTech` : cleanTitle.slice(0, 59);
  const canonical = `/software-details/${resolved?.title || ""}`;
  const fullUrl = `https://www.pjsofttech.com${canonical}`;
  return {
    title: {
      absolute: fullTitle,
    },
    description: 'Inspect module capabilities, features, and workflow details for PJSoftTech software solutions.',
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
      description: 'Inspect module capabilities, features, and workflow details for PJSoftTech software solutions.',
      url: fullUrl,
      images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: fullTitle }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: 'Inspect module capabilities, features, and workflow details for PJSoftTech software solutions.',
      images: ["/og-image.jpg"],
    },
  };
}

export default function SoftwareDetailsPage() {
  return <Page />;
}
