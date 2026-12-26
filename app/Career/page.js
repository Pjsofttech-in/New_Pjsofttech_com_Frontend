import Page from "../../components/Career/Career";

export const metadata = {
  title: {
    absolute: 'Careers & IT Jobs in Pune | Join PJSoftTech Team',
  },
  description: 'Explore software developer, React, Java, sales, and internship openings at PJSoftTech in Pune. Grow your career building ERP and CRM platforms.',
  alternates: {
    canonical: '/Career',
    languages: {
      "en-IN": 'https://www.pjsofttech.com/Career',
      en: 'https://www.pjsofttech.com/Career',
      "x-default": 'https://www.pjsofttech.com/Career',
    },
  },
  openGraph: {
    type: "website",
    siteName: "PJSoftTech",
    title: 'Careers & IT Jobs in Pune | Join PJSoftTech Team',
    description: 'Explore software developer, React, Java, sales, and internship openings at PJSoftTech in Pune. Grow your career building ERP and CRM platforms.',
    url: 'https://www.pjsofttech.com/Career',
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: 'Careers & IT Jobs in Pune | Join PJSoftTech Team' }],
  },
  twitter: {
    card: "summary_large_image",
    title: 'Careers & IT Jobs in Pune | Join PJSoftTech Team',
    description: 'Explore software developer, React, Java, sales, and internship openings at PJSoftTech in Pune. Grow your career building ERP and CRM platforms.',
    images: ["/og-image.jpg"],
  },
};

export default function CareerPage() {
  return <Page />;
}
