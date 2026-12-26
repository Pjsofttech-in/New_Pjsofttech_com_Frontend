import Page from "../../components/Pricing/Pricing";

export const metadata = {
  title: {
    absolute: 'ERP & CRM Software Pricing Plans | PJSoftTech',
  },
  description: 'Explore affordable monthly and yearly pricing plans for schools, coaching institutes, bookstores, and businesses.',
  alternates: {
    canonical: '/pricing',
    languages: {
      "en-IN": 'https://www.pjsofttech.com/pricing',
      en: 'https://www.pjsofttech.com/pricing',
      "x-default": 'https://www.pjsofttech.com/pricing',
    },
  },
  openGraph: {
    type: "website",
    siteName: "PJSoftTech",
    title: 'ERP & CRM Software Pricing Plans | PJSoftTech',
    description: 'Explore affordable monthly and yearly pricing plans for schools, coaching institutes, bookstores, and businesses.',
    url: 'https://www.pjsofttech.com/pricing',
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: 'ERP & CRM Software Pricing Plans | PJSoftTech' }],
  },
  twitter: {
    card: "summary_large_image",
    title: 'ERP & CRM Software Pricing Plans | PJSoftTech',
    description: 'Explore affordable monthly and yearly pricing plans for schools, coaching institutes, bookstores, and businesses.',
    images: ["/og-image.jpg"],
  },
};

export default function PricingPage() {
  return <Page />;
}
