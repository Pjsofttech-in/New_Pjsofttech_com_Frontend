import Page from "../../components/Services/HostelManagmentSystems";

export const metadata = {
  title: {
    absolute: 'Hostel Management System & Mess ERP | PJSoftTech',
  },
  description: 'Automate hostel room allocation, student check-in, mess billing, visitor logs, and hostel fee tracking with PJSoftTech.',
  alternates: {
    canonical: '/hostel-managment-system',
    languages: {
      "en-IN": 'https://www.pjsofttech.com/hostel-managment-system',
      en: 'https://www.pjsofttech.com/hostel-managment-system',
      "x-default": 'https://www.pjsofttech.com/hostel-managment-system',
    },
  },
  openGraph: {
    type: "website",
    siteName: "PJSoftTech",
    title: 'Hostel Management System & Mess ERP | PJSoftTech',
    description: 'Automate hostel room allocation, student check-in, mess billing, visitor logs, and hostel fee tracking with PJSoftTech.',
    url: 'https://www.pjsofttech.com/hostel-managment-system',
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: 'Hostel Management System & Mess ERP | PJSoftTech' }],
  },
  twitter: {
    card: "summary_large_image",
    title: 'Hostel Management System & Mess ERP | PJSoftTech',
    description: 'Automate hostel room allocation, student check-in, mess billing, visitor logs, and hostel fee tracking with PJSoftTech.',
    images: ["/og-image.jpg"],
  },
};

export default function HostelManagmentSystemPage() {
  return <Page />;
}
