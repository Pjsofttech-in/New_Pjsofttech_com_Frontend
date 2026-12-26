"use client";
import { useRouter } from "next/navigation";
import styles from "./SlideShow.module.css";
import logo from "../images/logoPj.webp";

const Slideshow = () => {
  const router = useRouter();

  const handleButtonClick = (url) => {
    router.push(url);
  };

  const slide = {
    src: "/images/hero-dashboard.webp",
    srcSet: "/images/hero-dashboard-mobile.webp 800w, /images/hero-dashboard.webp 1600w",
    sizes: "100vw",
    alt: "PJSoftTech ERP and CRM Software Pune",
    url: "/income-expenses-management-system",
  };

  return (
    <div className={styles.slideshowContainer}>
      <div className={styles.slideContent}>
        <img
          src={slide.src}
          srcSet={slide.srcSet}
          sizes={slide.sizes}
          alt={slide.alt}
          width={1600}
          height={1200}
          className={styles.size}
          loading="eager"
          decoding="async"
          fetchPriority="high"
        />
        <div className={styles.gradientOverlay}></div>
        <button
          type="button"
          className={styles.centerButton}
          onClick={() => handleButtonClick(slide.url)}
        >
          Know More...
        </button>
      </div>
      {/* Logo in Bottom Right */}
      <img
        src={logo.src || logo}
        alt="PJSoftTech Logo"
        width={80}
        height={61}
        loading="lazy"
        decoding="async"
        className={styles.bottomRightLogo}
      />
    </div>
  );
};

export default Slideshow;

