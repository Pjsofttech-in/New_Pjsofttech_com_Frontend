import Page from "../../components/Footer/Return";

export const metadata = {
  title: {
    absolute: 'Return & Cancellation Policy | PJSoftTech',
  },
  description: 'Read PJSoftTech return and subscription cancellation terms for software licenses and custom development services.',
  alternates: {
    canonical: '/return',
    languages: {
      "en-IN": 'https://www.pjsofttech.com/return',
      en: 'https://www.pjsofttech.com/return',
      "x-default": 'https://www.pjsofttech.com/return',
    },
  },
  openGraph: {
    type: "website",
    siteName: "PJSoftTech",
    title: 'Return & Cancellation Policy | PJSoftTech',
    description: 'Read PJSoftTech return and subscription cancellation terms for software licenses and custom development services.',
    url: 'https://www.pjsofttech.com/return',
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: 'Return & Cancellation Policy | PJSoftTech' }],
  },
  twitter: {
    card: "summary_large_image",
    title: 'Return & Cancellation Policy | PJSoftTech',
    description: 'Read PJSoftTech return and subscription cancellation terms for software licenses and custom development services.',
    images: ["/og-image.jpg"],
  },
};

export default function ReturnPage() {
  return <Page />;
}
