import Page from "../../components/Services/ProjectManagementSystem";

export const metadata = {
  title: {
    absolute: 'Project Management System & Task ERP | PJSoftTech',
  },
  description: 'Plan projects, assign tasks, track milestones, monitor team productivity, and hit deadlines with PJSoftTech Project Management.',
  alternates: {
    canonical: '/project-management-system',
    languages: {
      "en-IN": 'https://www.pjsofttech.com/project-management-system',
      en: 'https://www.pjsofttech.com/project-management-system',
      "x-default": 'https://www.pjsofttech.com/project-management-system',
    },
  },
  openGraph: {
    type: "website",
    siteName: "PJSoftTech",
    title: 'Project Management System & Task ERP | PJSoftTech',
    description: 'Plan projects, assign tasks, track milestones, monitor team productivity, and hit deadlines with PJSoftTech Project Management.',
    url: 'https://www.pjsofttech.com/project-management-system',
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: 'Project Management System & Task ERP | PJSoftTech' }],
  },
  twitter: {
    card: "summary_large_image",
    title: 'Project Management System & Task ERP | PJSoftTech',
    description: 'Plan projects, assign tasks, track milestones, monitor team productivity, and hit deadlines with PJSoftTech Project Management.',
    images: ["/og-image.jpg"],
  },
};

export default function ProjectManagementSystemPage() {
  return <Page />;
}
