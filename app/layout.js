import "@fontsource/poppins/100.css";
import "@fontsource/poppins/200.css";
import "@fontsource/poppins/300.css";
import "@fontsource/poppins/400.css";
import "@fontsource/poppins/500.css";
import "@fontsource/poppins/600.css";
import "@fontsource/poppins/700.css";
import "@fontsource/poppins/800.css";
import "@fontsource/poppins/900.css";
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

export const metadata = {
  metadataBase: new URL("https://www.pjsofttech.com"),
  title: "PJSoftTech | ERP, CRM, HRMS, School Management & Software Development Company Pune",
  description: "PJSOFTTECH provides ERP and CRM software solutions for schools, colleges, academies, universities and businesses.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body><SiteShell>{children}</SiteShell></body>
    </html>
  );
}
