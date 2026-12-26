import Page from "../../components/Services/StudentInformationSystem";

export const metadata = {
  title: {
    absolute: 'Student Information System (SIS) | PJSoftTech',
  },
  description: 'Maintain complete student profiles, academic records, attendance, discipline logs, and certificates in one Student ERP.',
  alternates: {
    canonical: '/student-information-system',
    languages: {
      "en-IN": 'https://www.pjsofttech.com/student-information-system',
      en: 'https://www.pjsofttech.com/student-information-system',
      "x-default": 'https://www.pjsofttech.com/student-information-system',
    },
  },
  openGraph: {
    type: "website",
    siteName: "PJSoftTech",
    title: 'Student Information System (SIS) | PJSoftTech',
    description: 'Maintain complete student profiles, academic records, attendance, discipline logs, and certificates in one Student ERP.',
    url: 'https://www.pjsofttech.com/student-information-system',
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: 'Student Information System (SIS) | PJSoftTech' }],
  },
  twitter: {
    card: "summary_large_image",
    title: 'Student Information System (SIS) | PJSoftTech',
    description: 'Maintain complete student profiles, academic records, attendance, discipline logs, and certificates in one Student ERP.',
    images: ["/og-image.jpg"],
  },
};

export default function StudentInformationSystemPage() {
  return <Page />;
}
