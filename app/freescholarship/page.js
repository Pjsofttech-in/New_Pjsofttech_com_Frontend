import Page from "../../components/Scholarship/Schorlarship";

export const metadata = {
  title: {
    absolute: 'Free Scholarship Registration | PJSoftTech Pune',
  },
  description: 'Apply online for PJSoftTech student scholarship programs across Maharashtra schools, classes, and competitive exam categories.',
  alternates: {
    canonical: '/freescholarship',
    languages: {
      "en-IN": 'https://www.pjsofttech.com/freescholarship',
      en: 'https://www.pjsofttech.com/freescholarship',
      "x-default": 'https://www.pjsofttech.com/freescholarship',
    },
  },
  openGraph: {
    type: "website",
    siteName: "PJSoftTech",
    title: 'Free Scholarship Registration | PJSoftTech Pune',
    description: 'Apply online for PJSoftTech student scholarship programs across Maharashtra schools, classes, and competitive exam categories.',
    url: 'https://www.pjsofttech.com/freescholarship',
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: 'Free Scholarship Registration | PJSoftTech Pune' }],
  },
  twitter: {
    card: "summary_large_image",
    title: 'Free Scholarship Registration | PJSoftTech Pune',
    description: 'Apply online for PJSoftTech student scholarship programs across Maharashtra schools, classes, and competitive exam categories.',
    images: ["/og-image.jpg"],
  },
};

export default function FreeScholarshipPage() {
  return <Page />;
}
