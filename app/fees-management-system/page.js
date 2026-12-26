import Page from "../../components/Services/FeesManagementSystem";

export const metadata = {
  title: {
    absolute: 'Fees Management System & Online Fee Portal | PJSoftTech',
  },
  description: 'Automate fee structures, online payments, receipts, due reminders, scholarships, and financial reports for schools and colleges.',
  alternates: {
    canonical: '/fees-management-system',
    languages: {
      "en-IN": 'https://www.pjsofttech.com/fees-management-system',
      en: 'https://www.pjsofttech.com/fees-management-system',
      "x-default": 'https://www.pjsofttech.com/fees-management-system',
    },
  },
  openGraph: {
    type: "website",
    siteName: "PJSoftTech",
    title: 'Fees Management System & Online Fee Portal | PJSoftTech',
    description: 'Automate fee structures, online payments, receipts, due reminders, scholarships, and financial reports for schools and colleges.',
    url: 'https://www.pjsofttech.com/fees-management-system',
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: 'Fees Management System & Online Fee Portal | PJSoftTech' }],
  },
  twitter: {
    card: "summary_large_image",
    title: 'Fees Management System & Online Fee Portal | PJSoftTech',
    description: 'Automate fee structures, online payments, receipts, due reminders, scholarships, and financial reports for schools and colleges.',
    images: ["/og-image.jpg"],
  },
};

export default function FeesManagementSystemPage() {
  return <Page />;
}
