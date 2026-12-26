import Page from "../../components/Services/OnlineExaminationSystem";

export const metadata = {
  title: {
    absolute: 'Online Examination & Test Portal | PJSoftTech',
  },
  description: 'Conduct secure online exams, MCQ tests, instant grading, proctoring, and result analytics for schools and coaching centers.',
  alternates: {
    canonical: '/online-examination-system',
    languages: {
      "en-IN": 'https://www.pjsofttech.com/online-examination-system',
      en: 'https://www.pjsofttech.com/online-examination-system',
      "x-default": 'https://www.pjsofttech.com/online-examination-system',
    },
  },
  openGraph: {
    type: "website",
    siteName: "PJSoftTech",
    title: 'Online Examination & Test Portal | PJSoftTech',
    description: 'Conduct secure online exams, MCQ tests, instant grading, proctoring, and result analytics for schools and coaching centers.',
    url: 'https://www.pjsofttech.com/online-examination-system',
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: 'Online Examination & Test Portal | PJSoftTech' }],
  },
  twitter: {
    card: "summary_large_image",
    title: 'Online Examination & Test Portal | PJSoftTech',
    description: 'Conduct secure online exams, MCQ tests, instant grading, proctoring, and result analytics for schools and coaching centers.',
    images: ["/og-image.jpg"],
  },
};

export default function OnlineExaminationSystemPage() {
  return <Page />;
}
