import Page from "../../components/Footer/Copyright";

export const metadata = {
  title: {
    absolute: 'Copyright Policy | PJSoftTech Pvt. Ltd.',
  },
  description: 'Read the official copyright and intellectual property policy for PJSoftTech software products, website content, and trademarks.',
  alternates: {
    canonical: '/copyright-policy',
    languages: {
      "en-IN": 'https://www.pjsofttech.com/copyright-policy',
      en: 'https://www.pjsofttech.com/copyright-policy',
      "x-default": 'https://www.pjsofttech.com/copyright-policy',
    },
  },
  openGraph: {
    type: "website",
    siteName: "PJSoftTech",
    title: 'Copyright Policy | PJSoftTech Pvt. Ltd.',
    description: 'Read the official copyright and intellectual property policy for PJSoftTech software products, website content, and trademarks.',
    url: 'https://www.pjsofttech.com/copyright-policy',
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: 'Copyright Policy | PJSoftTech Pvt. Ltd.' }],
  },
  twitter: {
    card: "summary_large_image",
    title: 'Copyright Policy | PJSoftTech Pvt. Ltd.',
    description: 'Read the official copyright and intellectual property policy for PJSoftTech software products, website content, and trademarks.',
    images: ["/og-image.jpg"],
  },
};

export default function CopyrightPolicyPage() {
  return <Page />;
}
