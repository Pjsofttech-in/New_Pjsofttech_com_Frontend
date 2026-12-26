import { useRouter } from "next/navigation";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import styles from "./SlideShow.module.css";
import logo from "../images/logoPj.webp";

const Slideshow = () => {
  const router = useRouter();
  const settings = {
    dots: false,
    infinite: true,
    speed: 600, // Faster transition
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000, // Faster autoplay
    cssEase: "linear",   // Smoother animation
    pauseOnHover: false,
    prevArrow: null,
    nextArrow: null,
  };

  const handleButtonClick = (url) => {
    router.push(url);
  };

  const slides = [
    { src: "/images/hero-banner.webp", alt: "PJSoftTech ERP and CRM Software Pune", url: "/income-expenses-management-system" },
  ];


  return (
    <div className={styles.slideshowContainer}>
      <Slider {...settings}>
        {slides.map((slide, index) => (
          <div className={styles.slideContent} key={index}>
            <img
              src={slide.src.src || slide.src}
              alt={slide.alt}
              width={642}
              height={350}
              className={styles.size}
              loading="eager"
              fetchPriority="high"
            />
            <div className={styles.gradientOverlay}></div>
            <button
              className={styles.centerButton}
              onClick={() => handleButtonClick(slide.url)}
            >
              Know More...
            </button>
          </div>
        ))}
      </Slider>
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

