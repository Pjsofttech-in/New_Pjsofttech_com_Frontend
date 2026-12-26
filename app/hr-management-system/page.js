import Page from "../../components/Services/HRManagementSystem";

export const metadata = {
  title: {
    absolute: 'HR Management System & HRMS Software | PJSoftTech',
  },
  description: 'Streamline recruitment, onboarding, attendance, leave management, payroll, and appraisals with PJSoftTech HR Management System.',
  alternates: {
    canonical: '/hr-management-system',
    languages: {
      "en-IN": 'https://www.pjsofttech.com/hr-management-system',
      en: 'https://www.pjsofttech.com/hr-management-system',
      "x-default": 'https://www.pjsofttech.com/hr-management-system',
    },
  },
  openGraph: {
    type: "website",
    siteName: "PJSoftTech",
    title: 'HR Management System & HRMS Software | PJSoftTech',
    description: 'Streamline recruitment, onboarding, attendance, leave management, payroll, and appraisals with PJSoftTech HR Management System.',
    url: 'https://www.pjsofttech.com/hr-management-system',
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: 'HR Management System & HRMS Software | PJSoftTech' }],
  },
  twitter: {
    card: "summary_large_image",
    title: 'HR Management System & HRMS Software | PJSoftTech',
    description: 'Streamline recruitment, onboarding, attendance, leave management, payroll, and appraisals with PJSoftTech HR Management System.',
    images: ["/og-image.jpg"],
  },
};

export default function HRManagementSystemPage() {
  return <Page />;
}
