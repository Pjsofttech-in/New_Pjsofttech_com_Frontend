import Page from "../../components/Services/OnlineAdmissionSystem";

export const metadata = {
  title: {
    absolute: 'Online Admission System for Colleges | PJSoftTech',
  },
  description: 'Enable paperless online admission forms, merit list generation, document uploads, and fee payments from any device.',
  alternates: {
    canonical: '/online-admission-system',
    languages: {
      "en-IN": 'https://www.pjsofttech.com/online-admission-system',
      en: 'https://www.pjsofttech.com/online-admission-system',
      "x-default": 'https://www.pjsofttech.com/online-admission-system',
    },
  },
  openGraph: {
    type: "website",
    siteName: "PJSoftTech",
    title: 'Online Admission System for Colleges | PJSoftTech',
    description: 'Enable paperless online admission forms, merit list generation, document uploads, and fee payments from any device.',
    url: 'https://www.pjsofttech.com/online-admission-system',
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: 'Online Admission System for Colleges | PJSoftTech' }],
  },
  twitter: {
    card: "summary_large_image",
    title: 'Online Admission System for Colleges | PJSoftTech',
    description: 'Enable paperless online admission forms, merit list generation, document uploads, and fee payments from any device.',
    images: ["/og-image.jpg"],
  },
};

export default function OnlineAdmissionSystemPage() {
  return <Page />;
}
