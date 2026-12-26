import Page from "../../components/Services/EcommerceManagementSystem";

export const metadata = {
  title: {
    absolute: 'Ecommerce Management System & Store ERP | PJSoftTech',
  },
  description: 'Launch and manage online stores, product catalogs, orders, payments, shipping, and inventory with PJSoftTech Ecommerce Management System.',
  alternates: {
    canonical: '/ecommerce-management-system',
    languages: {
      "en-IN": 'https://www.pjsofttech.com/ecommerce-management-system',
      en: 'https://www.pjsofttech.com/ecommerce-management-system',
      "x-default": 'https://www.pjsofttech.com/ecommerce-management-system',
    },
  },
  openGraph: {
    type: "website",
    siteName: "PJSoftTech",
    title: 'Ecommerce Management System & Store ERP | PJSoftTech',
    description: 'Launch and manage online stores, product catalogs, orders, payments, shipping, and inventory with PJSoftTech Ecommerce Management System.',
    url: 'https://www.pjsofttech.com/ecommerce-management-system',
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: 'Ecommerce Management System & Store ERP | PJSoftTech' }],
  },
  twitter: {
    card: "summary_large_image",
    title: 'Ecommerce Management System & Store ERP | PJSoftTech',
    description: 'Launch and manage online stores, product catalogs, orders, payments, shipping, and inventory with PJSoftTech Ecommerce Management System.',
    images: ["/og-image.jpg"],
  },
};

export default function EcommerceManagementSystemPage() {
  return <Page />;
}
