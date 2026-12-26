import Page from "../../components/Team/Team";

export const metadata = {
  title: {
    absolute: 'Meet Our Leadership & Team | PJSoftTech Pune',
  },
  description: 'Meet the founders, managers, and software engineers behind PJSoftTech ERP and CRM solutions in Pune.',
  alternates: {
    canonical: '/team',
    languages: {
      "en-IN": 'https://www.pjsofttech.com/team',
      en: 'https://www.pjsofttech.com/team',
      "x-default": 'https://www.pjsofttech.com/team',
    },
  },
  openGraph: {
    type: "website",
    siteName: "PJSoftTech",
    title: 'Meet Our Leadership & Team | PJSoftTech Pune',
    description: 'Meet the founders, managers, and software engineers behind PJSoftTech ERP and CRM solutions in Pune.',
    url: 'https://www.pjsofttech.com/team',
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: 'Meet Our Leadership & Team | PJSoftTech Pune' }],
  },
  twitter: {
    card: "summary_large_image",
    title: 'Meet Our Leadership & Team | PJSoftTech Pune',
    description: 'Meet the founders, managers, and software engineers behind PJSoftTech ERP and CRM solutions in Pune.',
    images: ["/og-image.jpg"],
  },
};

export default function TeamPage() {
  return <Page />;
}
