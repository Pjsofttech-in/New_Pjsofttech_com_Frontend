import Page from "../../components/Services/AttendanceManagementSystem";

export const metadata = {
  title: {
    absolute: 'Attendance Management System & Biometric ERP | PJSoftTech',
  },
  description: 'Track student and staff attendance automatically with biometric, RFID, mobile app, and real-time parent SMS alerts using PJSoftTech software.',
  alternates: {
    canonical: '/attendance-management-system',
    languages: {
      "en-IN": 'https://www.pjsofttech.com/attendance-management-system',
      en: 'https://www.pjsofttech.com/attendance-management-system',
      "x-default": 'https://www.pjsofttech.com/attendance-management-system',
    },
  },
  openGraph: {
    type: "website",
    siteName: "PJSoftTech",
    title: 'Attendance Management System & Biometric ERP | PJSoftTech',
    description: 'Track student and staff attendance automatically with biometric, RFID, mobile app, and real-time parent SMS alerts using PJSoftTech software.',
    url: 'https://www.pjsofttech.com/attendance-management-system',
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: 'Attendance Management System & Biometric ERP | PJSoftTech' }],
  },
  twitter: {
    card: "summary_large_image",
    title: 'Attendance Management System & Biometric ERP | PJSoftTech',
    description: 'Track student and staff attendance automatically with biometric, RFID, mobile app, and real-time parent SMS alerts using PJSoftTech software.',
    images: ["/og-image.jpg"],
  },
};

export default function AttendanceManagementSystemPage() {
  return <Page />;
}
