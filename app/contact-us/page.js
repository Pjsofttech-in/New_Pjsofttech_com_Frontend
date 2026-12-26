import Page from "../../components/ContactUs/ContactUs";

export const metadata = {
  title: {
    absolute: 'Contact Us & Free Demo Request | PJSoftTech Pune',
  },
  description: 'Schedule a free live demo or request custom ERP and CRM software pricing from the PJSoftTech team in Pune.',
  alternates: {
    canonical: '/contact-us',
    languages: {
      "en-IN": 'https://www.pjsofttech.com/contact-us',
      en: 'https://www.pjsofttech.com/contact-us',
      "x-default": 'https://www.pjsofttech.com/contact-us',
    },
  },
  openGraph: {
    type: "website",
    siteName: "PJSoftTech",
    title: 'Contact Us & Free Demo Request | PJSoftTech Pune',
    description: 'Schedule a free live demo or request custom ERP and CRM software pricing from the PJSoftTech team in Pune.',
    url: 'https://www.pjsofttech.com/contact-us',
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: 'Contact Us & Free Demo Request | PJSoftTech Pune' }],
  },
  twitter: {
    card: "summary_large_image",
    title: 'Contact Us & Free Demo Request | PJSoftTech Pune',
    description: 'Schedule a free live demo or request custom ERP and CRM software pricing from the PJSoftTech team in Pune.',
    images: ["/og-image.jpg"],
  },
};

export default function ContactUsPage() {
  return <Page />;
}
