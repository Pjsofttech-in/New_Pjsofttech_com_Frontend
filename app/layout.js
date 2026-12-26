import { Poppins, Raleway } from "next/font/google";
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

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-poppins",
});

const raleway = Raleway({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-raleway",
});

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
      "en-IN": `${SITE_URL}/`,
      en: `${SITE_URL}/`,
      "x-default": `${SITE_URL}/`,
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
      description:
        "PJSoftTech Pvt. Ltd. provides cloud and on-premise ERP, CRM, HRMS, and School, College, Academy & University Management Software from Pune, India.",
      email: "info@pjsofttech.com",
      telephone: "+91-7020615206",
      contactPoint: [
        {
          "@type": "ContactPoint",
          telephone: "+91-7020615206",
          contactType: "customer service",
          email: "sales@pjsofttech.com",
          areaServed: "IN",
          availableLanguage: ["English", "Hindi", "Marathi"],
        },
      ],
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
      "@type": "LocalBusiness",
      "@id": `${SITE_URL}/#localbusiness`,
      name: "PJSoftTech Pvt. Ltd.",
      url: SITE_URL,
      image: `${SITE_URL}/og-image.jpg`,
      telephone: "+91-7020615206",
      email: "info@pjsofttech.com",
      priceRange: "$$",
      address: {
        "@type": "PostalAddress",
        streetAddress:
          "203, 2nd floor, Mangalmurti Complex, behind ABIL Tower, Hirabagh Chowk, Tilak Road, Shukrawar Peth",
        addressLocality: "Pune",
        addressRegion: "Maharashtra",
        postalCode: "411002",
        addressCountry: "IN",
      },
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
      description:
        "Official website of PJSoftTech Pvt. Ltd. — ERP, CRM, HRMS, and education management software solutions in Pune.",
      sameAs: [
        "https://www.linkedin.com/company/pjsofttech/",
        "https://www.facebook.com/profile.php?id=61552852447856",
        "https://www.youtube.com/@PJsofttech",
        "https://t.me/pjsofttech",
        "https://www.instagram.com/pjsofttech/profilecard/?igsh=MWJua3BqbGVvMmY2NA==",
      ],
      potentialAction: {
        "@type": "SearchAction",
        target: `${SITE_URL}/solutions?q={search_term_string}`,
        "query-input": "required name=search_term_string",
      },
      publisher: { "@id": `${SITE_URL}/#organization` },
      inLanguage: "en-IN",
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${poppins.variable} ${raleway.variable}`}>
      <head>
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
