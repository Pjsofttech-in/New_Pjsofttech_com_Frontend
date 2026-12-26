import Page from "../../components/Services/TestSeriesManagemenSystem";

export const metadata = {
  title: {
    absolute: 'Test Series Management System | PJSoftTech',
  },
  description: 'Create, schedule, and evaluate online or offline test series with instant rank cards for coaching academies and schools.',
  alternates: {
    canonical: '/test-series-management-system',
    languages: {
      "en-IN": 'https://www.pjsofttech.com/test-series-management-system',
      en: 'https://www.pjsofttech.com/test-series-management-system',
      "x-default": 'https://www.pjsofttech.com/test-series-management-system',
    },
  },
  openGraph: {
    type: "website",
    siteName: "PJSoftTech",
    title: 'Test Series Management System | PJSoftTech',
    description: 'Create, schedule, and evaluate online or offline test series with instant rank cards for coaching academies and schools.',
    url: 'https://www.pjsofttech.com/test-series-management-system',
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: 'Test Series Management System | PJSoftTech' }],
  },
  twitter: {
    card: "summary_large_image",
    title: 'Test Series Management System | PJSoftTech',
    description: 'Create, schedule, and evaluate online or offline test series with instant rank cards for coaching academies and schools.',
    images: ["/og-image.jpg"],
  },
};

export default function TestSeriesManagementSystemPage() {
  return <Page />;
}
