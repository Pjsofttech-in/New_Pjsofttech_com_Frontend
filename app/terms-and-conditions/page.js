import Page from "../../components/Footer/Terms";

export const metadata = {
  title: {
    absolute: 'Terms and Conditions | PJSoftTech Pvt. Ltd.',
  },
  description: 'Review the official terms and conditions governing use of PJSoftTech websites, ERP platforms, and software services.',
  alternates: {
    canonical: '/terms-and-conditions',
    languages: {
      "en-IN": 'https://www.pjsofttech.com/terms-and-conditions',
      en: 'https://www.pjsofttech.com/terms-and-conditions',
      "x-default": 'https://www.pjsofttech.com/terms-and-conditions',
    },
  },
  openGraph: {
    type: "website",
    siteName: "PJSoftTech",
    title: 'Terms and Conditions | PJSoftTech Pvt. Ltd.',
    description: 'Review the official terms and conditions governing use of PJSoftTech websites, ERP platforms, and software services.',
    url: 'https://www.pjsofttech.com/terms-and-conditions',
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: 'Terms and Conditions | PJSoftTech Pvt. Ltd.' }],
  },
  twitter: {
    card: "summary_large_image",
    title: 'Terms and Conditions | PJSoftTech Pvt. Ltd.',
    description: 'Review the official terms and conditions governing use of PJSoftTech websites, ERP platforms, and software services.',
    images: ["/og-image.jpg"],
  },
};

export default function TermsPage() {
  return <Page />;
}
