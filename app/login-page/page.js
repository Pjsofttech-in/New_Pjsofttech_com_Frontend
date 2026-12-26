import Page from "../../components/LoginPage/LoginPage";

export const metadata = {
  title: {
    absolute: 'Organization & Portal Login | PJSoftTech ERP',
  },
  description: 'Sign in to your PJSoftTech ERP, School, College, Academy, or Employee portal using your Organization ID and credentials.',
  robots: { index: false, follow: true },
  alternates: {
    canonical: '/login-page',
    languages: {
      "en-IN": 'https://www.pjsofttech.com/login-page',
      en: 'https://www.pjsofttech.com/login-page',
      "x-default": 'https://www.pjsofttech.com/login-page',
    },
  },
  openGraph: {
    type: "website",
    siteName: "PJSoftTech",
    title: 'Organization & Portal Login | PJSoftTech ERP',
    description: 'Sign in to your PJSoftTech ERP, School, College, Academy, or Employee portal using your Organization ID and credentials.',
    url: 'https://www.pjsofttech.com/login-page',
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: 'Organization & Portal Login | PJSoftTech ERP' }],
  },
  twitter: {
    card: "summary_large_image",
    title: 'Organization & Portal Login | PJSoftTech ERP',
    description: 'Sign in to your PJSoftTech ERP, School, College, Academy, or Employee portal using your Organization ID and credentials.',
    images: ["/og-image.jpg"],
  },
};

export default function LoginPage() {
  return <Page />;
}
