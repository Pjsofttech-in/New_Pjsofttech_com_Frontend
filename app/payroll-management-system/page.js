import Page from "../../components/Services/PayrollManagementSystem";

export const metadata = {
  title: {
    absolute: 'Payroll Management Software & Salary ERP | PJSoftTech',
  },
  description: 'Automate monthly salary calculation, attendance sync, deductions, payslips, and compliance with PJSoftTech Payroll Software.',
  alternates: {
    canonical: '/payroll-management-system',
    languages: {
      "en-IN": 'https://www.pjsofttech.com/payroll-management-system',
      en: 'https://www.pjsofttech.com/payroll-management-system',
      "x-default": 'https://www.pjsofttech.com/payroll-management-system',
    },
  },
  openGraph: {
    type: "website",
    siteName: "PJSoftTech",
    title: 'Payroll Management Software & Salary ERP | PJSoftTech',
    description: 'Automate monthly salary calculation, attendance sync, deductions, payslips, and compliance with PJSoftTech Payroll Software.',
    url: 'https://www.pjsofttech.com/payroll-management-system',
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: 'Payroll Management Software & Salary ERP | PJSoftTech' }],
  },
  twitter: {
    card: "summary_large_image",
    title: 'Payroll Management Software & Salary ERP | PJSoftTech',
    description: 'Automate monthly salary calculation, attendance sync, deductions, payslips, and compliance with PJSoftTech Payroll Software.',
    images: ["/og-image.jpg"],
  },
};

export default function PayrollManagementSystemPage() {
  return <Page />;
}
