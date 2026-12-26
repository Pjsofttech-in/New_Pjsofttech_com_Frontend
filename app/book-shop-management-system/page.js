import Page from "../../components/Services/BookShopManagementSystem";

export const metadata = {
  title: {
    absolute: 'Bookshop Management System & Billing ERP | PJSoftTech',
  },
  description: 'Manage bookstore inventory, ISBN cataloging, barcode billing, supplier orders, and online book sales with PJSoftTech Bookshop Management System.',
  alternates: {
    canonical: '/book-shop-management-system',
    languages: {
      "en-IN": 'https://www.pjsofttech.com/book-shop-management-system',
      en: 'https://www.pjsofttech.com/book-shop-management-system',
      "x-default": 'https://www.pjsofttech.com/book-shop-management-system',
    },
  },
  openGraph: {
    type: "website",
    siteName: "PJSoftTech",
    title: 'Bookshop Management System & Billing ERP | PJSoftTech',
    description: 'Manage bookstore inventory, ISBN cataloging, barcode billing, supplier orders, and online book sales with PJSoftTech Bookshop Management System.',
    url: 'https://www.pjsofttech.com/book-shop-management-system',
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: 'Bookshop Management System & Billing ERP | PJSoftTech' }],
  },
  twitter: {
    card: "summary_large_image",
    title: 'Bookshop Management System & Billing ERP | PJSoftTech',
    description: 'Manage bookstore inventory, ISBN cataloging, barcode billing, supplier orders, and online book sales with PJSoftTech Bookshop Management System.',
    images: ["/og-image.jpg"],
  },
};

export default function BookShopManagementSystemPage() {
  return <Page />;
}
