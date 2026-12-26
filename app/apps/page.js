import Page from "../../components/Apps/app";

export const metadata = {
  title: {
    absolute: 'Educational & Business Mobile Apps | PJSoftTech Pune',
  },
  description: 'Explore PJSoftTech Android and iOS apps for students, teachers, parents, employees, and administrators to manage daily ERP workflows on mobile.',
  alternates: {
    canonical: '/apps',
    languages: {
      "en-IN": 'https://www.pjsofttech.com/apps',
      en: 'https://www.pjsofttech.com/apps',
      "x-default": 'https://www.pjsofttech.com/apps',
    },
  },
  openGraph: {
    type: "website",
    siteName: "PJSoftTech",
    title: 'Educational & Business Mobile Apps | PJSoftTech Pune',
    description: 'Explore PJSoftTech Android and iOS apps for students, teachers, parents, employees, and administrators to manage daily ERP workflows on mobile.',
    url: 'https://www.pjsofttech.com/apps',
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: 'Educational & Business Mobile Apps | PJSoftTech Pune' }],
  },
  twitter: {
    card: "summary_large_image",
    title: 'Educational & Business Mobile Apps | PJSoftTech Pune',
    description: 'Explore PJSoftTech Android and iOS apps for students, teachers, parents, employees, and administrators to manage daily ERP workflows on mobile.',
    images: ["/og-image.jpg"],
  },
};

export default function AppsPage() {
  return <Page />;
}
