import Page from "../../components/CreateAccountPlans/PlanInfo";

export const metadata = {
  title: {
    absolute: 'Plan Pricing & Add-On Breakdown | PJSoftTech',
  },
  description: 'Customize student/user limits, billing duration, and optional ERP add-ons with transparent GST pricing.',
  alternates: {
    canonical: '/plan-details',
    languages: {
      "en-IN": 'https://www.pjsofttech.com/plan-details',
      en: 'https://www.pjsofttech.com/plan-details',
      "x-default": 'https://www.pjsofttech.com/plan-details',
    },
  },
  openGraph: {
    type: "website",
    siteName: "PJSoftTech",
    title: 'Plan Pricing & Add-On Breakdown | PJSoftTech',
    description: 'Customize student/user limits, billing duration, and optional ERP add-ons with transparent GST pricing.',
    url: 'https://www.pjsofttech.com/plan-details',
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: 'Plan Pricing & Add-On Breakdown | PJSoftTech' }],
  },
  twitter: {
    card: "summary_large_image",
    title: 'Plan Pricing & Add-On Breakdown | PJSoftTech',
    description: 'Customize student/user limits, billing duration, and optional ERP add-ons with transparent GST pricing.',
    images: ["/og-image.jpg"],
  },
};

export default function PlanDetailsPage() {
  return <Page />;
}
