import Page from "../../components/Clients/Clients";

export const metadata = {
  title: {
    absolute: 'Our Trusted Clients & Institutions | PJSoftTech Pune',
  },
  description: 'See schools, colleges, coaching academies, universities, and businesses across India using PJSoftTech ERP and CRM software.',
  alternates: {
    canonical: '/clients',
    languages: {
      "en-IN": 'https://www.pjsofttech.com/clients',
      en: 'https://www.pjsofttech.com/clients',
      "x-default": 'https://www.pjsofttech.com/clients',
    },
  },
  openGraph: {
    type: "website",
    siteName: "PJSoftTech",
    title: 'Our Trusted Clients & Institutions | PJSoftTech Pune',
    description: 'See schools, colleges, coaching academies, universities, and businesses across India using PJSoftTech ERP and CRM software.',
    url: 'https://www.pjsofttech.com/clients',
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: 'Our Trusted Clients & Institutions | PJSoftTech Pune' }],
  },
  twitter: {
    card: "summary_large_image",
    title: 'Our Trusted Clients & Institutions | PJSoftTech Pune',
    description: 'See schools, colleges, coaching academies, universities, and businesses across India using PJSoftTech ERP and CRM software.',
    images: ["/og-image.jpg"],
  },
};

export default function ClientsPage() {
  return <Page />;
}
