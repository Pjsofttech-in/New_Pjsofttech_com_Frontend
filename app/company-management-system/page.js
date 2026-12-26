import Page from "../../components/Services/CompnayManagementSystem";

export const metadata = {
  title: {
    absolute: 'Company Management System & Business ERP | PJSoftTech',
  },
  description: 'Unify CRM, HR, payroll, projects, leads, and accounts in one Company Management System tailored for growing enterprises.',
  alternates: {
    canonical: '/company-management-system',
    languages: {
      "en-IN": 'https://www.pjsofttech.com/company-management-system',
      en: 'https://www.pjsofttech.com/company-management-system',
      "x-default": 'https://www.pjsofttech.com/company-management-system',
    },
  },
  openGraph: {
    type: "website",
    siteName: "PJSoftTech",
    title: 'Company Management System & Business ERP | PJSoftTech',
    description: 'Unify CRM, HR, payroll, projects, leads, and accounts in one Company Management System tailored for growing enterprises.',
    url: 'https://www.pjsofttech.com/company-management-system',
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: 'Company Management System & Business ERP | PJSoftTech' }],
  },
  twitter: {
    card: "summary_large_image",
    title: 'Company Management System & Business ERP | PJSoftTech',
    description: 'Unify CRM, HR, payroll, projects, leads, and accounts in one Company Management System tailored for growing enterprises.',
    images: ["/og-image.jpg"],
  },
};

export default function CompanyManagementSystemPage() {
  return <Page />;
}
