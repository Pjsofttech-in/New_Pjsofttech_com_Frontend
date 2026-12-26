import Page from "../../components/Services/EnquiryManagementSystem";

export const metadata = {
  title: {
    absolute: 'Lead & Enquiry Management Software | PJSoftTech CRM',
  },
  description: 'Capture, assign, track, and convert student and business enquiries faster with automated follow-ups in PJSoftTech Lead CRM.',
  alternates: {
    canonical: '/enquiry-management-software',
    languages: {
      "en-IN": 'https://www.pjsofttech.com/enquiry-management-software',
      en: 'https://www.pjsofttech.com/enquiry-management-software',
      "x-default": 'https://www.pjsofttech.com/enquiry-management-software',
    },
  },
  openGraph: {
    type: "website",
    siteName: "PJSoftTech",
    title: 'Lead & Enquiry Management Software | PJSoftTech CRM',
    description: 'Capture, assign, track, and convert student and business enquiries faster with automated follow-ups in PJSoftTech Lead CRM.',
    url: 'https://www.pjsofttech.com/enquiry-management-software',
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: 'Lead & Enquiry Management Software | PJSoftTech CRM' }],
  },
  twitter: {
    card: "summary_large_image",
    title: 'Lead & Enquiry Management Software | PJSoftTech CRM',
    description: 'Capture, assign, track, and convert student and business enquiries faster with automated follow-ups in PJSoftTech Lead CRM.',
    images: ["/og-image.jpg"],
  },
};

export default function EnquiryManagementSoftwarePage() {
  return <Page />;
}
