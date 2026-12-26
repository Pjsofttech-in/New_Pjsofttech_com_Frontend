import Home from "../components/Home/Home";

export const metadata = {
  title: {
    absolute: "PJSoftTech | ERP, CRM & School Management Software Pune",
  },
  description:
    "PJSoftTech provides ERP, CRM, and School, College & Academy Management Software in Pune. Simplify Admissions, Fees, HR, and Data. Book your free demo today.",
  alternates: {
    canonical: "/",
    languages: {
      "en-IN": "https://www.pjsofttech.com/",
      en: "https://www.pjsofttech.com/",
      "x-default": "https://www.pjsofttech.com/",
    },
  },
};

const homeSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SoftwareApplication",
      name: "PJSoftTech ERP & CRM Software",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web, Android, iOS",
      url: "https://www.pjsofttech.com/",
      screenshot: "https://www.pjsofttech.com/images/hero-banner.webp",
      dateModified: "2026-12-24",
      publisher: {
        "@type": "Organization",
        name: "PJSoftTech Pvt. Ltd.",
        url: "https://www.pjsofttech.com/",
      },
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "INR",
        availability: "https://schema.org/InStock",
      },
    },
    {
      "@type": "Product",
      name: "PJSoftTech ERP, CRM & School Management Software",
      sku: "PJSOFTTECH-ERP-SUITE",
      image: "https://www.pjsofttech.com/og-image.jpg",
      description:
        "Integrated ERP, CRM, HRMS, and School, College, Academy & University Management Software in Pune.",
      brand: {
        "@type": "Brand",
        name: "PJSoftTech",
      },
      offers: {
        "@type": "Offer",
        url: "https://www.pjsofttech.com/pricing",
        price: "0",
        priceCurrency: "INR",
        availability: "https://schema.org/InStock",
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "How can PJSoftTech's CRM help manage student information effectively?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "PJSoftTech's CRM for student management integrates detailed student profiles, academic records, and communication logs. Utilizing interactive dashboards and graphs, administrators can track student performance, attendance trends, and engagement metrics in real-time.",
          },
        },
        {
          "@type": "Question",
          name: "How does PJSoftTech's CRM enhance employee management processes?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Our CRM streamlines HR operations by centralizing employee data, performance evaluations, and payroll information. Graphical representations provide insights into workforce productivity, training needs, and employee satisfaction levels across departments.",
          },
        },
        {
          "@type": "Question",
          name: "How does PJSoftTech's CRM handle attendance management efficiently?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "PJSoftTech's CRM automates attendance tracking, allowing supervisors to monitor attendance patterns and trends through intuitive dashboards. Graphical representations highlight absenteeism rates, punctuality, and compliance with attendance policies.",
          },
        },
        {
          "@type": "Question",
          name: "How does PJSoftTech's CRM manage inquiries and customer interactions?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Our CRM captures and categorizes inquiries, ensuring timely responses and personalized customer interactions. Dashboards display inquiry volumes, response times, and customer satisfaction metrics, enabling proactive customer service management.",
          },
        },
        {
          "@type": "Question",
          name: "How does PJSoftTech's CRM facilitate leave management for organizations?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "PJSoftTech's CRM simplifies leave requests, approvals, and tracking processes. Interactive dashboards provide visibility into leave balances, usage trends, and team availability, ensuring efficient workforce planning and management.",
          },
        },
        {
          "@type": "Question",
          name: "What graphical tools does PJSoftTech's CRM offer to visualize data?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "PJSoftTech's CRM includes customizable dashboards with graphs, charts, and visual analytics tools. Users can generate reports on student performance, employee productivity, attendance trends, inquiry volumes, leave utilization, and more, enabling data-driven decision-making and strategic planning.",
          },
        },
      ],
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <link
        rel="preload"
        as="image"
        href="/images/hero-banner.webp"
        fetchPriority="high"
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeSchema) }}
      />
      <Home />
    </>
  );
}
