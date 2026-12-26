import Page from "../../components/Services/CollegeManagementSoftware";

export const metadata = {
  title: {
    absolute: 'College Management Software & Campus ERP | PJSoftTech',
  },
  description: 'Automate college admissions, student records, timetables, examinations, fees, library, and NAAC reporting with PJSoftTech College ERP.',
  alternates: {
    canonical: '/college-management-software',
    languages: {
      "en-IN": 'https://www.pjsofttech.com/college-management-software',
      en: 'https://www.pjsofttech.com/college-management-software',
      "x-default": 'https://www.pjsofttech.com/college-management-software',
    },
  },
  openGraph: {
    type: "website",
    siteName: "PJSoftTech",
    title: 'College Management Software & Campus ERP | PJSoftTech',
    description: 'Automate college admissions, student records, timetables, examinations, fees, library, and NAAC reporting with PJSoftTech College ERP.',
    url: 'https://www.pjsofttech.com/college-management-software',
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: 'College Management Software & Campus ERP | PJSoftTech' }],
  },
  twitter: {
    card: "summary_large_image",
    title: 'College Management Software & Campus ERP | PJSoftTech',
    description: 'Automate college admissions, student records, timetables, examinations, fees, library, and NAAC reporting with PJSoftTech College ERP.',
    images: ["/og-image.jpg"],
  },
};

export default function CollegeManagementSoftwarePage() {
  return <Page />;
}
