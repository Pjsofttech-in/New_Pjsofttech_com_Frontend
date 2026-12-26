import Page from "../../components/Services/SalesManagementSystem";

export const metadata = {
  title: {
    absolute: 'Sales Management Software & CRM Pipeline | PJSoftTech',
  },
  description: 'Track leads, quotations, sales targets, team performance, and revenue pipelines with PJSoftTech Sales Management System.',
  alternates: {
    canonical: '/sales-management-system',
    languages: {
      "en-IN": 'https://www.pjsofttech.com/sales-management-system',
      en: 'https://www.pjsofttech.com/sales-management-system',
      "x-default": 'https://www.pjsofttech.com/sales-management-system',
    },
  },
  openGraph: {
    type: "website",
    siteName: "PJSoftTech",
    title: 'Sales Management Software & CRM Pipeline | PJSoftTech',
    description: 'Track leads, quotations, sales targets, team performance, and revenue pipelines with PJSoftTech Sales Management System.',
    url: 'https://www.pjsofttech.com/sales-management-system',
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: 'Sales Management Software & CRM Pipeline | PJSoftTech' }],
  },
  twitter: {
    card: "summary_large_image",
    title: 'Sales Management Software & CRM Pipeline | PJSoftTech',
    description: 'Track leads, quotations, sales targets, team performance, and revenue pipelines with PJSoftTech Sales Management System.',
    images: ["/og-image.jpg"],
  },
};

export default function SalesManagementSystemPage() {
  return <Page />;
}
