import Page from "../../components/Organization/Organization";

export const metadata = {
  title: {
    absolute: 'Organization, Vision & Culture | PJSoftTech Pune',
  },
  description: 'Discover PJSoftTech organizational structure, core values, engineering culture, and mission in Pune.',
  alternates: {
    canonical: '/organization',
    languages: {
      "en-IN": 'https://www.pjsofttech.com/organization',
      en: 'https://www.pjsofttech.com/organization',
      "x-default": 'https://www.pjsofttech.com/organization',
    },
  },
  openGraph: {
    type: "website",
    siteName: "PJSoftTech",
    title: 'Organization, Vision & Culture | PJSoftTech Pune',
    description: 'Discover PJSoftTech organizational structure, core values, engineering culture, and mission in Pune.',
    url: 'https://www.pjsofttech.com/organization',
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: 'Organization, Vision & Culture | PJSoftTech Pune' }],
  },
  twitter: {
    card: "summary_large_image",
    title: 'Organization, Vision & Culture | PJSoftTech Pune',
    description: 'Discover PJSoftTech organizational structure, core values, engineering culture, and mission in Pune.',
    images: ["/og-image.jpg"],
  },
};

export default function OrganizationPage() {
  return <Page />;
}
