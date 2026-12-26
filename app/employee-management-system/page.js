import Page from "../../components/Services/EmployeeManagementSystem";

export const metadata = {
  title: {
    absolute: 'Employee Management System & Staff Portal | PJSoftTech',
  },
  description: 'Centralize employee profiles, attendance, leave requests, performance tracking, and HR documents in PJSoftTech Employee Management.',
  alternates: {
    canonical: '/employee-management-system',
    languages: {
      "en-IN": 'https://www.pjsofttech.com/employee-management-system',
      en: 'https://www.pjsofttech.com/employee-management-system',
      "x-default": 'https://www.pjsofttech.com/employee-management-system',
    },
  },
  openGraph: {
    type: "website",
    siteName: "PJSoftTech",
    title: 'Employee Management System & Staff Portal | PJSoftTech',
    description: 'Centralize employee profiles, attendance, leave requests, performance tracking, and HR documents in PJSoftTech Employee Management.',
    url: 'https://www.pjsofttech.com/employee-management-system',
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: 'Employee Management System & Staff Portal | PJSoftTech' }],
  },
  twitter: {
    card: "summary_large_image",
    title: 'Employee Management System & Staff Portal | PJSoftTech',
    description: 'Centralize employee profiles, attendance, leave requests, performance tracking, and HR documents in PJSoftTech Employee Management.',
    images: ["/og-image.jpg"],
  },
};

export default function EmployeeManagementSystemPage() {
  return <Page />;
}
