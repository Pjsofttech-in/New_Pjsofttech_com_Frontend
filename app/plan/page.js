import Page from "../../components/Plan/Plan";

export const metadata = {
  title: {
    absolute: 'Subscription Plans & Account Setup | PJSoftTech',
  },
  description: 'Compare PJSoftTech subscription plans for schools, colleges, institutes, and businesses to get started quickly.',
  alternates: {
    canonical: '/plan',
    languages: {
      "en-IN": 'https://www.pjsofttech.com/plan',
      en: 'https://www.pjsofttech.com/plan',
      "x-default": 'https://www.pjsofttech.com/plan',
    },
  },
  openGraph: {
    type: "website",
    siteName: "PJSoftTech",
    title: 'Subscription Plans & Account Setup | PJSoftTech',
    description: 'Compare PJSoftTech subscription plans for schools, colleges, institutes, and businesses to get started quickly.',
    url: 'https://www.pjsofttech.com/plan',
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: 'Subscription Plans & Account Setup | PJSoftTech' }],
  },
  twitter: {
    card: "summary_large_image",
    title: 'Subscription Plans & Account Setup | PJSoftTech',
    description: 'Compare PJSoftTech subscription plans for schools, colleges, institutes, and businesses to get started quickly.',
    images: ["/og-image.jpg"],
  },
};

export default function PlanPage() {
  return <Page />;
}
