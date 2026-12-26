import Page from "../../components/Footer/Privacy";

export const metadata = {
  title: {
    absolute: 'Privacy Policy | PJSoftTech Pvt. Ltd.',
  },
  description: 'Read how PJSoftTech collects, protects, and manages personal and institutional data across our ERP and web platforms.',
  alternates: {
    canonical: '/privacy-policy',
    languages: {
      "en-IN": 'https://www.pjsofttech.com/privacy-policy',
      en: 'https://www.pjsofttech.com/privacy-policy',
      "x-default": 'https://www.pjsofttech.com/privacy-policy',
    },
  },
  openGraph: {
    type: "website",
    siteName: "PJSoftTech",
    title: 'Privacy Policy | PJSoftTech Pvt. Ltd.',
    description: 'Read how PJSoftTech collects, protects, and manages personal and institutional data across our ERP and web platforms.',
    url: 'https://www.pjsofttech.com/privacy-policy',
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: 'Privacy Policy | PJSoftTech Pvt. Ltd.' }],
  },
  twitter: {
    card: "summary_large_image",
    title: 'Privacy Policy | PJSoftTech Pvt. Ltd.',
    description: 'Read how PJSoftTech collects, protects, and manages personal and institutional data across our ERP and web platforms.',
    images: ["/og-image.jpg"],
  },
};

export default function PrivacyPolicyPage() {
  return <Page />;
}
