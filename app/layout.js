import "@fontsource/poppins/latin-300.css";
import "@fontsource/poppins/latin-400.css";
import "@fontsource/poppins/latin-500.css";
import "@fontsource/poppins/latin-600.css";
import "@fontsource/poppins/latin-700.css";
import "@fontsource/poppins/latin-800.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "swiper/css";
import "swiper/css/navigation";
import "aos/dist/aos.css";
import "animate.css/animate.min.css";
import "../styles.css";
import "./globals.css";
import SiteShell from "../components/SiteShell";

const SITE_URL = "https://www.pjsofttech.com";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "PJSoftTech | ERP, CRM & School Management Software Pune",
    template: "%s | PJSoftTech",
  },
  description:
    "PJSoftTech provides ERP, CRM, and School, College & Academy Management Software in Pune. Simplify Admissions, Fees, HR, and Data. Book your free demo today.",
  alternates: {
    canonical: "./",
    languages: {
      "en-IN": SITE_URL,
      en: SITE_URL,
    },
  },
  manifest: "/manifest.json",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: `${SITE_URL}/`,
    siteName: "PJSoftTech",
    title: "PJSoftTech | ERP, CRM & School Management Software Pune",
    description:
      "PJSoftTech provides ERP, CRM, and School, College & Academy Management Software in Pune. Simplify Admissions, Fees, HR, and Data. Book your free demo today.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "PJSoftTech ERP, CRM & School Management Software Pune",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "PJSoftTech | ERP, CRM & School Management Software Pune",
    description:
      "ERP, CRM and school management software in Pune. Book a free demo today.",
    images: ["/og-image.jpg"],
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "PJSoftTech Pvt. Ltd.",
      url: SITE_URL,
      logo: `${SITE_URL}/logoPj.png`,
      email: "info@pjsofttech.com",
      telephone: "+91-7020615206",
      address: [
        {
          "@type": "PostalAddress",
          streetAddress:
            "203, 2nd floor, Mangalmurti Complex, behind ABIL Tower, Hirabagh Chowk, Tilak Road, Shukrawar Peth",
          addressLocality: "Pune",
          addressRegion: "Maharashtra",
          postalCode: "411002",
          addressCountry: "IN",
        },
        {
          "@type": "PostalAddress",
          streetAddress:
            "2nd floor, White House, Oppo. Tilak Smarak Mandir, Tilak Rd, Perugate, Sadashiv Peth",
          addressLocality: "Pune",
          addressRegion: "Maharashtra",
          postalCode: "411030",
          addressCountry: "IN",
        },
      ],
      sameAs: [
        "https://www.linkedin.com/company/pjsofttech/",
        "https://www.facebook.com/profile.php?id=61552852447856",
        "https://www.youtube.com/@PJsofttech",
        "https://t.me/pjsofttech",
        "https://www.instagram.com/pjsofttech/profilecard/?igsh=MWJua3BqbGVvMmY2NA==",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: "PJSoftTech",
      url: SITE_URL,
      publisher: { "@id": `${SITE_URL}/#organization` },
      inLanguage: "en-IN",
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link rel="dns-prefetch" href="https://pjsofttech.com" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
      </head>
      <body>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
