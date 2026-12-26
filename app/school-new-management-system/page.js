import Page from "../../components/Services/SchoolNewManagementSystem";

export const metadata = {
  title: {
    absolute: 'School Management System & School ERP | PJSoftTech',
  },
  description: 'All-in-one School Management System for admissions, attendance, fees, timetables, exams, transport, and parent portals.',
  alternates: {
    canonical: '/school-new-management-system',
    languages: {
      "en-IN": 'https://www.pjsofttech.com/school-new-management-system',
      en: 'https://www.pjsofttech.com/school-new-management-system',
      "x-default": 'https://www.pjsofttech.com/school-new-management-system',
    },
  },
  openGraph: {
    type: "website",
    siteName: "PJSoftTech",
    title: 'School Management System & School ERP | PJSoftTech',
    description: 'All-in-one School Management System for admissions, attendance, fees, timetables, exams, transport, and parent portals.',
    url: 'https://www.pjsofttech.com/school-new-management-system',
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: 'School Management System & School ERP | PJSoftTech' }],
  },
  twitter: {
    card: "summary_large_image",
    title: 'School Management System & School ERP | PJSoftTech',
    description: 'All-in-one School Management System for admissions, attendance, fees, timetables, exams, transport, and parent portals.',
    images: ["/og-image.jpg"],
  },
};

export default function SchoolNewManagementSystemPage() {
  return <Page />;
}
