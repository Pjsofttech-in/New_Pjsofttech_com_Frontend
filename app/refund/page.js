import Page from "../../components/Footer/Refund";

export const metadata = {
  title: {
    absolute: 'Refund Policy | PJSoftTech Pvt. Ltd.',
  },
  description: 'Review PJSoftTech software subscription and service refund eligibility, timelines, and request procedures.',
  alternates: {
    canonical: '/refund',
    languages: {
      "en-IN": 'https://www.pjsofttech.com/refund',
      en: 'https://www.pjsofttech.com/refund',
      "x-default": 'https://www.pjsofttech.com/refund',
    },
  },
  openGraph: {
    type: "website",
    siteName: "PJSoftTech",
    title: 'Refund Policy | PJSoftTech Pvt. Ltd.',
    description: 'Review PJSoftTech software subscription and service refund eligibility, timelines, and request procedures.',
    url: 'https://www.pjsofttech.com/refund',
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: 'Refund Policy | PJSoftTech Pvt. Ltd.' }],
  },
  twitter: {
    card: "summary_large_image",
    title: 'Refund Policy | PJSoftTech Pvt. Ltd.',
    description: 'Review PJSoftTech software subscription and service refund eligibility, timelines, and request procedures.',
    images: ["/og-image.jpg"],
  },
};

export default function RefundPage() {
  return <Page />;
}
