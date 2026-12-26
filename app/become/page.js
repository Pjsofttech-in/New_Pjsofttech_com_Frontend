import Page from "../../components/Become/Become";

export const metadata = {
  title: {
    absolute: 'Become a Software Partner | PJSoftTech Partner Program',
  },
  description: 'Join PJSoftTech as an Implementation, Authorized, or Referral Partner in India. Resell proven ERP and CRM software and grow recurring revenue.',
  alternates: {
    canonical: '/become',
    languages: {
      "en-IN": 'https://www.pjsofttech.com/become',
      en: 'https://www.pjsofttech.com/become',
      "x-default": 'https://www.pjsofttech.com/become',
    },
  },
  openGraph: {
    type: "website",
    siteName: "PJSoftTech",
    title: 'Become a Software Partner | PJSoftTech Partner Program',
    description: 'Join PJSoftTech as an Implementation, Authorized, or Referral Partner in India. Resell proven ERP and CRM software and grow recurring revenue.',
    url: 'https://www.pjsofttech.com/become',
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: 'Become a Software Partner | PJSoftTech Partner Program' }],
  },
  twitter: {
    card: "summary_large_image",
    title: 'Become a Software Partner | PJSoftTech Partner Program',
    description: 'Join PJSoftTech as an Implementation, Authorized, or Referral Partner in India. Resell proven ERP and CRM software and grow recurring revenue.',
    images: ["/og-image.jpg"],
  },
};

export default function BecomePage() {
  return <Page />;
}
