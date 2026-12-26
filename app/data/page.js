import Page from "../../components/Footer/Data";

export const metadata = {
  title: {
    absolute: 'Data Protection Addendum (DPA) | PJSoftTech',
  },
  description: 'Review PJSoftTech Data Protection Addendum detailing security controls, privacy compliance, and customer data handling standards.',
  alternates: {
    canonical: '/data',
    languages: {
      "en-IN": 'https://www.pjsofttech.com/data',
      en: 'https://www.pjsofttech.com/data',
      "x-default": 'https://www.pjsofttech.com/data',
    },
  },
  openGraph: {
    type: "website",
    siteName: "PJSoftTech",
    title: 'Data Protection Addendum (DPA) | PJSoftTech',
    description: 'Review PJSoftTech Data Protection Addendum detailing security controls, privacy compliance, and customer data handling standards.',
    url: 'https://www.pjsofttech.com/data',
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: 'Data Protection Addendum (DPA) | PJSoftTech' }],
  },
  twitter: {
    card: "summary_large_image",
    title: 'Data Protection Addendum (DPA) | PJSoftTech',
    description: 'Review PJSoftTech Data Protection Addendum detailing security controls, privacy compliance, and customer data handling standards.',
    images: ["/og-image.jpg"],
  },
};

export default function DataPage() {
  return <Page />;
}
