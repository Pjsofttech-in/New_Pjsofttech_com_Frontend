import Page from "../../components/Solutions/Solutions";

export const metadata = {
  title: {
    absolute: 'Custom Software & App Solutions | PJSoftTech',
  },
  description: 'Explore custom web development, mobile apps, CRM, ERP, and digital solutions crafted by PJSoftTech in Pune.',
  alternates: {
    canonical: '/solutions',
    languages: {
      "en-IN": 'https://www.pjsofttech.com/solutions',
      en: 'https://www.pjsofttech.com/solutions',
      "x-default": 'https://www.pjsofttech.com/solutions',
    },
  },
  openGraph: {
    type: "website",
    siteName: "PJSoftTech",
    title: 'Custom Software & App Solutions | PJSoftTech',
    description: 'Explore custom web development, mobile apps, CRM, ERP, and digital solutions crafted by PJSoftTech in Pune.',
    url: 'https://www.pjsofttech.com/solutions',
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: 'Custom Software & App Solutions | PJSoftTech' }],
  },
  twitter: {
    card: "summary_large_image",
    title: 'Custom Software & App Solutions | PJSoftTech',
    description: 'Explore custom web development, mobile apps, CRM, ERP, and digital solutions crafted by PJSoftTech in Pune.',
    images: ["/og-image.jpg"],
  },
};

export default function SolutionsPage() {
  return <Page />;
}
