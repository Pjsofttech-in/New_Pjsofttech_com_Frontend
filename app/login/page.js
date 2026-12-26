import Page from "../../components/Login/Login";

export const metadata = {
  title: {
    absolute: 'Employee Management System Demo | PJSoftTech',
  },
  description: 'Explore PJSoftTech Employee Management System overview and portal access for organizations, staff attendance, leave, and payroll tracking.',
  robots: { index: false, follow: true },
  alternates: {
    canonical: '/login',
    languages: {
      "en-IN": 'https://www.pjsofttech.com/login',
      en: 'https://www.pjsofttech.com/login',
      "x-default": 'https://www.pjsofttech.com/login',
    },
  },
  openGraph: {
    type: "website",
    siteName: "PJSoftTech",
    title: 'Employee Management System Demo | PJSoftTech',
    description: 'Explore PJSoftTech Employee Management System overview and portal access for organizations, staff attendance, leave, and payroll tracking.',
    url: 'https://www.pjsofttech.com/login',
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: 'Employee Management System Demo | PJSoftTech' }],
  },
  twitter: {
    card: "summary_large_image",
    title: 'Employee Management System Demo | PJSoftTech',
    description: 'Explore PJSoftTech Employee Management System overview and portal access for organizations, staff attendance, leave, and payroll tracking.',
    images: ["/og-image.jpg"],
  },
};

export default function LoginPage() {
  return <Page />;
}
