import Page from "../../components/Services/InstituteManagementSoftware";

export const metadata = {
  title: {
    absolute: 'University & Institute Management Software | PJSoftTech',
  },
  description: 'Centralize multi-department academics, exams, research, hostels, HR, and finance in PJSoftTech University ERP.',
  alternates: {
    canonical: '/institute-management-software',
    languages: {
      "en-IN": 'https://www.pjsofttech.com/institute-management-software',
      en: 'https://www.pjsofttech.com/institute-management-software',
      "x-default": 'https://www.pjsofttech.com/institute-management-software',
    },
  },
  openGraph: {
    type: "website",
    siteName: "PJSoftTech",
    title: 'University & Institute Management Software | PJSoftTech',
    description: 'Centralize multi-department academics, exams, research, hostels, HR, and finance in PJSoftTech University ERP.',
    url: 'https://www.pjsofttech.com/institute-management-software',
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: 'University & Institute Management Software | PJSoftTech' }],
  },
  twitter: {
    card: "summary_large_image",
    title: 'University & Institute Management Software | PJSoftTech',
    description: 'Centralize multi-department academics, exams, research, hostels, HR, and finance in PJSoftTech University ERP.',
    images: ["/og-image.jpg"],
  },
};

export default function InstituteManagementSoftwarePage() {
  return <Page />;
}
