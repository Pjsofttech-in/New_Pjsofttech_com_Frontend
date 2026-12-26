import Page from "../../components/Services/AcademyManagementSoftware";

export const metadata = {
  title: {
    absolute: 'Academy Management Software & Coaching ERP | PJSoftTech',
  },
  description: 'Streamline coaching institute admissions, batches, attendance, fees, tests, and student communication with PJSoftTech Academy Management Software.',
  alternates: {
    canonical: '/academy-management-software',
    languages: {
      "en-IN": 'https://www.pjsofttech.com/academy-management-software',
      en: 'https://www.pjsofttech.com/academy-management-software',
      "x-default": 'https://www.pjsofttech.com/academy-management-software',
    },
  },
  openGraph: {
    type: "website",
    siteName: "PJSoftTech",
    title: 'Academy Management Software & Coaching ERP | PJSoftTech',
    description: 'Streamline coaching institute admissions, batches, attendance, fees, tests, and student communication with PJSoftTech Academy Management Software.',
    url: 'https://www.pjsofttech.com/academy-management-software',
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: 'Academy Management Software & Coaching ERP | PJSoftTech' }],
  },
  twitter: {
    card: "summary_large_image",
    title: 'Academy Management Software & Coaching ERP | PJSoftTech',
    description: 'Streamline coaching institute admissions, batches, attendance, fees, tests, and student communication with PJSoftTech Academy Management Software.',
    images: ["/og-image.jpg"],
  },
};

export default function AcademyManagementSoftwarePage() {
  return <Page />;
}
