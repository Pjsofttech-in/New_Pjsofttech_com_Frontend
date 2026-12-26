import Page from "../../components/Modules/Modules";

export const metadata = {
  title: {
    absolute: 'ERP Modules & Web/Mobile Portals | PJSoftTech',
  },
  description: 'Browse all 24 PJSoftTech ERP modules, student and staff web portals, and Android/iOS mobile applications.',
  alternates: {
    canonical: '/modules',
    languages: {
      "en-IN": 'https://www.pjsofttech.com/modules',
      en: 'https://www.pjsofttech.com/modules',
      "x-default": 'https://www.pjsofttech.com/modules',
    },
  },
  openGraph: {
    type: "website",
    siteName: "PJSoftTech",
    title: 'ERP Modules & Web/Mobile Portals | PJSoftTech',
    description: 'Browse all 24 PJSoftTech ERP modules, student and staff web portals, and Android/iOS mobile applications.',
    url: 'https://www.pjsofttech.com/modules',
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: 'ERP Modules & Web/Mobile Portals | PJSoftTech' }],
  },
  twitter: {
    card: "summary_large_image",
    title: 'ERP Modules & Web/Mobile Portals | PJSoftTech',
    description: 'Browse all 24 PJSoftTech ERP modules, student and staff web portals, and Android/iOS mobile applications.',
    images: ["/og-image.jpg"],
  },
};

export default function ModulesPage() {
  return <Page />;
}
