import Page from "../../components/Services/StudyPointManagementSystem";

export const metadata = {
  title: {
    absolute: 'StudyPoint & Library Seat Management | PJSoftTech',
  },
  description: 'Manage reading halls, study point seat reservations, shifts, subscriptions, and student attendance effortlessly.',
  alternates: {
    canonical: '/study-point-management-system',
    languages: {
      "en-IN": 'https://www.pjsofttech.com/study-point-management-system',
      en: 'https://www.pjsofttech.com/study-point-management-system',
      "x-default": 'https://www.pjsofttech.com/study-point-management-system',
    },
  },
  openGraph: {
    type: "website",
    siteName: "PJSoftTech",
    title: 'StudyPoint & Library Seat Management | PJSoftTech',
    description: 'Manage reading halls, study point seat reservations, shifts, subscriptions, and student attendance effortlessly.',
    url: 'https://www.pjsofttech.com/study-point-management-system',
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: 'StudyPoint & Library Seat Management | PJSoftTech' }],
  },
  twitter: {
    card: "summary_large_image",
    title: 'StudyPoint & Library Seat Management | PJSoftTech',
    description: 'Manage reading halls, study point seat reservations, shifts, subscriptions, and student attendance effortlessly.',
    images: ["/og-image.jpg"],
  },
};

export default function StudyPointManagementSystemPage() {
  return <Page />;
}
