import Page from "../../components/Services/ShippmentManagementSystem";

export const metadata = {
  title: {
    absolute: 'Shipment & Logistics Management Software | PJSoftTech',
  },
  description: 'Automate order dispatch, courier tracking, labels, delivery status, and logistics reports with PJSoftTech Shipment ERP.',
  alternates: {
    canonical: '/Shippment-management-software',
    languages: {
      "en-IN": 'https://www.pjsofttech.com/Shippment-management-software',
      en: 'https://www.pjsofttech.com/Shippment-management-software',
      "x-default": 'https://www.pjsofttech.com/Shippment-management-software',
    },
  },
  openGraph: {
    type: "website",
    siteName: "PJSoftTech",
    title: 'Shipment & Logistics Management Software | PJSoftTech',
    description: 'Automate order dispatch, courier tracking, labels, delivery status, and logistics reports with PJSoftTech Shipment ERP.',
    url: 'https://www.pjsofttech.com/Shippment-management-software',
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: 'Shipment & Logistics Management Software | PJSoftTech' }],
  },
  twitter: {
    card: "summary_large_image",
    title: 'Shipment & Logistics Management Software | PJSoftTech',
    description: 'Automate order dispatch, courier tracking, labels, delivery status, and logistics reports with PJSoftTech Shipment ERP.',
    images: ["/og-image.jpg"],
  },
};

export default function ShippmentManagementSoftwarePage() {
  return <Page />;
}
