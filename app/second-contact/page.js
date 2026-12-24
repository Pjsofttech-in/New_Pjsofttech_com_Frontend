import Page from "../../components/SecondContact/SecondContact";

export const metadata = {
  title: {
    absolute: 'Schedule a Software Demo | PJSoftTech Pune',
  },
  description: 'Submit your institution or business details to request a personalized demo of PJSoftTech ERP and CRM software.',
  alternates: {
    canonical: '/second-contact',
  },
  openGraph: {
    type: "website",
    siteName: "PJSoftTech",
    title: 'Schedule a Software Demo | PJSoftTech Pune',
    description: 'Submit your institution or business details to request a personalized demo of PJSoftTech ERP and CRM software.',
    url: 'https://www.pjsofttech.com/second-contact',
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: 'Schedule a Software Demo | PJSoftTech Pune' }],
  },
  twitter: {
    card: "summary_large_image",
    title: 'Schedule a Software Demo | PJSoftTech Pune',
    description: 'Submit your institution or business details to request a personalized demo of PJSoftTech ERP and CRM software.',
    images: ["/og-image.jpg"],
  },
};

export default function SecondContactPage() {
  return <Page />;
}
