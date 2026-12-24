import Page from "../../components/Login/Login";

export const metadata = {
  title: {
    absolute: 'Employee Management System Demo | PJSoftTech',
  },
  description: 'Explore PJSoftTech Employee Management System overview and access portal details.',
  alternates: {
    canonical: '/login',
  },
  openGraph: {
    type: "website",
    siteName: "PJSoftTech",
    title: 'Employee Management System Demo | PJSoftTech',
    description: 'Explore PJSoftTech Employee Management System overview and access portal details.',
    url: 'https://www.pjsofttech.com/login',
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: 'Employee Management System Demo | PJSoftTech' }],
  },
  twitter: {
    card: "summary_large_image",
    title: 'Employee Management System Demo | PJSoftTech',
    description: 'Explore PJSoftTech Employee Management System overview and access portal details.',
    images: ["/og-image.jpg"],
  },
};

export default function LoginPage() {
  return <Page />;
}
