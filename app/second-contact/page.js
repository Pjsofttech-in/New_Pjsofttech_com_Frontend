import Page from "../../components/SecondContact/SecondContact";

export const metadata = {
  title: {
    absolute: 'Schedule a Software Demo | PJSoftTech Pune',
  },
  description: 'Submit your institution or business details to request a personalized demo of PJSoftTech ERP and CRM software.',
  alternates: {
    canonical: '/second-contact',
    languages: {
      "en-IN": 'https://www.pjsofttech.com/second-contact',
      en: 'https://www.pjsofttech.com/second-contact',
      "x-default": 'https://www.pjsofttech.com/second-contact',
    },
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
  return (
    <>
      <h1 style={{ fontSize: "2rem", color: "#0083B9", fontWeight: 700, textAlign: "center", paddingTop: "24px", marginBottom: 0 }}>Schedule a Software Demo</h1>
      <Page />
    </>
  );
}
