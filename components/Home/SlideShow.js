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
    src: "/images/hero-banner.webp",
    alt: "PJSoftTech ERP and CRM Software Pune",
    url: "/income-expenses-management-system",
  };

  return (
    <div className={styles.slideshowContainer}>
      <div className={styles.slideContent}>
        <img
          src={slide.src}
          alt={slide.alt}
          width={642}
          height={350}
          className={styles.size}
          loading="eager"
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

