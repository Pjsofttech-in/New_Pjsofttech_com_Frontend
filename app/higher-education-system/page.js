import Page from "../../components/Services/HigherEducationSystem";

export const metadata = {
  title: {
    absolute: 'Higher Education ERP Software System | PJSoftTech',
  },
  description: 'Manage universities and higher education campuses with unified admissions, academics, library, finance, and inventory modules.',
  alternates: {
    canonical: '/higher-education-system',
    languages: {
      "en-IN": 'https://www.pjsofttech.com/higher-education-system',
      en: 'https://www.pjsofttech.com/higher-education-system',
      "x-default": 'https://www.pjsofttech.com/higher-education-system',
    },
  },
  openGraph: {
    type: "website",
    siteName: "PJSoftTech",
    title: 'Higher Education ERP Software System | PJSoftTech',
    description: 'Manage universities and higher education campuses with unified admissions, academics, library, finance, and inventory modules.',
    url: 'https://www.pjsofttech.com/higher-education-system',
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: 'Higher Education ERP Software System | PJSoftTech' }],
  },
  twitter: {
    card: "summary_large_image",
    title: 'Higher Education ERP Software System | PJSoftTech',
    description: 'Manage universities and higher education campuses with unified admissions, academics, library, finance, and inventory modules.',
    images: ["/og-image.jpg"],
  },
};

export default function HigherEducationSystemPage() {
  return <Page />;
}
