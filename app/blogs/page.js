import Page from "../../components/Blogs/Blogs";

export const metadata = {
  title: {
    absolute: 'Tech, ERP & EdTech Blogs & Insights | PJSoftTech',
  },
  description: 'Read articles, guides, and insights on school ERP, CRM automation, digital admissions, HRMS, and software development from PJSoftTech.',
  alternates: {
    canonical: '/blogs',
    languages: {
      "en-IN": 'https://www.pjsofttech.com/blogs',
      en: 'https://www.pjsofttech.com/blogs',
      "x-default": 'https://www.pjsofttech.com/blogs',
    },
  },
  openGraph: {
    type: "website",
    siteName: "PJSoftTech",
    title: 'Tech, ERP & EdTech Blogs & Insights | PJSoftTech',
    description: 'Read articles, guides, and insights on school ERP, CRM automation, digital admissions, HRMS, and software development from PJSoftTech.',
    url: 'https://www.pjsofttech.com/blogs',
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: 'Tech, ERP & EdTech Blogs & Insights | PJSoftTech' }],
  },
  twitter: {
    card: "summary_large_image",
    title: 'Tech, ERP & EdTech Blogs & Insights | PJSoftTech',
    description: 'Read articles, guides, and insights on school ERP, CRM automation, digital admissions, HRMS, and software development from PJSoftTech.',
    images: ["/og-image.jpg"],
  },
};

export default function BlogsPage() {
  return <Page />;
}
