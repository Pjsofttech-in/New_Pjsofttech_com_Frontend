import Page from "../../components/About/About";

export const metadata = {
  title: {
    absolute: 'About PJSoftTech | ERP & CRM Software Company Pune',
  },
  description: 'Learn about PJSoftTech Pvt. Ltd. in Pune—our mission, team, and ERP, CRM, and education management software built for schools, colleges, and businesses.',
  alternates: {
    canonical: '/about',
    languages: {
      "en-IN": 'https://www.pjsofttech.com/about',
      en: 'https://www.pjsofttech.com/about',
      "x-default": 'https://www.pjsofttech.com/about',
    },
  },
  openGraph: {
    type: "website",
    siteName: "PJSoftTech",
    title: 'About PJSoftTech | ERP & CRM Software Company Pune',
    description: 'Learn about PJSoftTech Pvt. Ltd. in Pune—our mission, team, and ERP, CRM, and education management software built for schools, colleges, and businesses.',
    url: 'https://www.pjsofttech.com/about',
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: 'About PJSoftTech | ERP & CRM Software Company Pune' }],
  },
  twitter: {
    card: "summary_large_image",
    title: 'About PJSoftTech | ERP & CRM Software Company Pune',
    description: 'Learn about PJSoftTech Pvt. Ltd. in Pune—our mission, team, and ERP, CRM, and education management software built for schools, colleges, and businesses.',
    images: ["/og-image.jpg"],
  },
};

export default function AboutPage() {
  return <Page />;
}
