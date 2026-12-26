import Page from "../../components/Services/AdmissionManagementSystem";

export const metadata = {
  title: {
    absolute: 'Admission Management System for Institutes | PJSoftTech',
  },
  description: 'Automate student enquiries, online applications, document verification, merit lists, and fee collection with PJSoftTech Admission Management System.',
  alternates: {
    canonical: '/admission-management-system',
    languages: {
      "en-IN": 'https://www.pjsofttech.com/admission-management-system',
      en: 'https://www.pjsofttech.com/admission-management-system',
      "x-default": 'https://www.pjsofttech.com/admission-management-system',
    },
  },
  openGraph: {
    type: "website",
    siteName: "PJSoftTech",
    title: 'Admission Management System for Institutes | PJSoftTech',
    description: 'Automate student enquiries, online applications, document verification, merit lists, and fee collection with PJSoftTech Admission Management System.',
    url: 'https://www.pjsofttech.com/admission-management-system',
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: 'Admission Management System for Institutes | PJSoftTech' }],
  },
  twitter: {
    card: "summary_large_image",
    title: 'Admission Management System for Institutes | PJSoftTech',
    description: 'Automate student enquiries, online applications, document verification, merit lists, and fee collection with PJSoftTech Admission Management System.',
    images: ["/og-image.jpg"],
  },
};

export default function AdmissionManagementSystemPage() {
  return <Page />;
}
