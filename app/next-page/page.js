import Page from "../../components/CreateAccountPlans/CreateAccountForm";

export const metadata = {
  title: {
    absolute: 'Create Your Organization Account | PJSoftTech',
  },
  description: 'Complete organization registration and setup for your selected PJSoftTech ERP subscription plan.',
  robots: { index: false, follow: true },
  alternates: {
    canonical: '/next-page',
    languages: {
      "en-IN": 'https://www.pjsofttech.com/next-page',
      en: 'https://www.pjsofttech.com/next-page',
      "x-default": 'https://www.pjsofttech.com/next-page',
    },
  },
  openGraph: {
    type: "website",
    siteName: "PJSoftTech",
    title: 'Create Your Organization Account | PJSoftTech',
    description: 'Complete organization registration and setup for your selected PJSoftTech ERP subscription plan.',
    url: 'https://www.pjsofttech.com/next-page',
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: 'Create Your Organization Account | PJSoftTech' }],
  },
  twitter: {
    card: "summary_large_image",
    title: 'Create Your Organization Account | PJSoftTech',
    description: 'Complete organization registration and setup for your selected PJSoftTech ERP subscription plan.',
    images: ["/og-image.jpg"],
  },
};

export default function NextPage() {
  return <Page />;
}
