import Page from "../../components/ContactPage/ContactPage";

export const metadata = {
  title: {
    absolute: 'Contact PJSoftTech Pune | Book Software Demo Today',
  },
  description: 'Get in touch with PJSoftTech head and branch offices in Pune for ERP, CRM, or school management demos, pricing, and technical support.',
  alternates: {
    canonical: '/contact-page',
    languages: {
      "en-IN": 'https://www.pjsofttech.com/contact-page',
      en: 'https://www.pjsofttech.com/contact-page',
      "x-default": 'https://www.pjsofttech.com/contact-page',
    },
  },
  openGraph: {
    type: "website",
    siteName: "PJSoftTech",
    title: 'Contact PJSoftTech Pune | Book Software Demo Today',
    description: 'Get in touch with PJSoftTech head and branch offices in Pune for ERP, CRM, or school management demos, pricing, and technical support.',
    url: 'https://www.pjsofttech.com/contact-page',
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: 'Contact PJSoftTech Pune | Book Software Demo Today' }],
  },
  twitter: {
    card: "summary_large_image",
    title: 'Contact PJSoftTech Pune | Book Software Demo Today',
    description: 'Get in touch with PJSoftTech head and branch offices in Pune for ERP, CRM, or school management demos, pricing, and technical support.',
    images: ["/og-image.jpg"],
  },
};

export default function ContactPage() {
  return <Page />;
}
