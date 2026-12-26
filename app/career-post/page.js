import Page from "../../components/CareerPost/CareerPost";

export const metadata = {
  title: {
    absolute: 'Latest Job Openings & Placements | PJSoftTech Pune',
  },
  description: 'Browse open developer, designer, marketing, and support positions and placement updates at PJSoftTech Pvt. Ltd. in Pune.',
  alternates: {
    canonical: '/career-post',
    languages: {
      "en-IN": 'https://www.pjsofttech.com/career-post',
      en: 'https://www.pjsofttech.com/career-post',
      "x-default": 'https://www.pjsofttech.com/career-post',
    },
  },
  openGraph: {
    type: "website",
    siteName: "PJSoftTech",
    title: 'Latest Job Openings & Placements | PJSoftTech Pune',
    description: 'Browse open developer, designer, marketing, and support positions and placement updates at PJSoftTech Pvt. Ltd. in Pune.',
    url: 'https://www.pjsofttech.com/career-post',
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: 'Latest Job Openings & Placements | PJSoftTech Pune' }],
  },
  twitter: {
    card: "summary_large_image",
    title: 'Latest Job Openings & Placements | PJSoftTech Pune',
    description: 'Browse open developer, designer, marketing, and support positions and placement updates at PJSoftTech Pvt. Ltd. in Pune.',
    images: ["/og-image.jpg"],
  },
};

export default function CareerPostPage() {
  return <Page />;
}
