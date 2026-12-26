import Page from "../../components/Services/ClassroomManagementSystem";

export const metadata = {
  title: {
    absolute: 'Classroom Management System & LMS Software | PJSoftTech',
  },
  description: 'Organize timetables, digital study material, assignments, attendance, and teacher-student collaboration with PJSoftTech Classroom Management.',
  alternates: {
    canonical: '/classroom-management-system',
    languages: {
      "en-IN": 'https://www.pjsofttech.com/classroom-management-system',
      en: 'https://www.pjsofttech.com/classroom-management-system',
      "x-default": 'https://www.pjsofttech.com/classroom-management-system',
    },
  },
  openGraph: {
    type: "website",
    siteName: "PJSoftTech",
    title: 'Classroom Management System & LMS Software | PJSoftTech',
    description: 'Organize timetables, digital study material, assignments, attendance, and teacher-student collaboration with PJSoftTech Classroom Management.',
    url: 'https://www.pjsofttech.com/classroom-management-system',
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: 'Classroom Management System & LMS Software | PJSoftTech' }],
  },
  twitter: {
    card: "summary_large_image",
    title: 'Classroom Management System & LMS Software | PJSoftTech',
    description: 'Organize timetables, digital study material, assignments, attendance, and teacher-student collaboration with PJSoftTech Classroom Management.',
    images: ["/og-image.jpg"],
  },
};

export default function ClassroomManagementSystemPage() {
  return <Page />;
}
