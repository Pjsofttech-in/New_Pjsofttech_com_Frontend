import React from "react";
import Link from "next/link";
import styles from "./About.module.css";
import heroImg from "../images/GIF IMAGES/about us gif'.gif";
const brochure = "/PJSOFTTECH_Brochure.pdf";

const cards = [
  {
    title: "Student Lifecycle Management",
    text:
      "Unify and streamline processes from prospecting to graduation — admissions, enrolment, transcripts and alumni workflows in one system.",
    icon: (
      <svg viewBox="0 0 64 64" width="36" height="36" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M8 44c0-10 8-18 18-18s18 8 18 18" />
          <path d="M22 28a6 6 0 11-12 0 6 6 0 0112 0zM50 28a6 6 0 11-12 0 6 6 0 0112 0z" />
        </g>
      </svg>
    ),
  },
  {
    title: "AI-Driven Insights",
    text:
      "Built-in analytics and AI help predict trends, spot at-risk students and optimize operations with actionable dashboards.",
    icon: (
      <svg viewBox="0 0 64 64" width="36" height="36" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M8 44h48M18 36v8M30 26v18M42 18v26" />
          <circle cx="46" cy="18" r="3" fill="currentColor" />
        </g>
      </svg>
    ),
  },
  {
    title: "Enhanced Operational Efficiency",
    text:
      "Automate workflows, reduce manual tasks across departments and improve staff productivity with role-based automation.",
    icon: (
      <svg viewBox="0 0 64 64" width="36" height="36" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 44h40M30 12v32" />
          <path d="M18 28h28" />
          <rect x="8" y="8" width="10" height="10" rx="2" />
          <rect x="46" y="8" width="10" height="10" rx="2" />
        </g>
      </svg>
    ),
  },
  {
    title: "Real-Time Reporting & Analytics",
    text:
      "Access hundreds of customizable dashboards & reports enabling data-driven decisions for students, staff and management.",
    icon: (
      <svg viewBox="0 0 64 64" width="36" height="36" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M8 48h48M16 36v12M28 28v20M40 20v28M52 12v36" />
        </g>
      </svg>
    ),
  },
];

const whyItems = [
  {
    title: "Expertise",
    text:
      "Our team of seasoned IT professionals brings years of experience in digital transformation projects specifically tailored for educational institutions.",
  },
  {
    title: "Technology-driven Solutions",
    text:
      "We leverage the latest technologies including AI, machine learning, and IoT to deliver cutting-edge solutions that optimize campus operations and enhance learning experiences.",
  },
  {
    title: "Scalability and Flexibility",
    text:
      "Our solutions are designed to scale with your institution's growth and adapt to evolving educational needs, ensuring long-term success.",
  },
  {
    title: "Comprehensive Support",
    text:
      "From initial consultation to ongoing maintenance and support, we provide end-to-end assistance to ensure seamless integration and uninterrupted operations.",
  },
  {
    title: "Cloud-Based & On-Premise Solutions",
    text:
      "Choose between cloud-hosted or on-premise deployment based on your infrastructure needs..Our Solutions are available on both cloud and on-premise servers,providing flexibility and scalability to meet your requirements",
  },
  {
    title: "Working On Live Project",
    text:
      "Live projects provide hands-on experience by allowing students or professionals to work on real-world industry problems rather than theoretical assignments. These projects help in enhancing technical skills, problem-solving abilities, and teamwork, making candidates job-ready.",
  },

];
const About = () => {
  return (
    <div className={styles.wrapper}>
      {/* HERO */}
      <section className={styles.hero}>
        <div className={styles.heroOverlay} />
        <div className={`container ${styles.heroInner}`}>
          <div className={styles.heroContent}>
            <h1 className={styles.title}>
              About PJSoftTech
            </h1>

            <p className={styles.subtitle}>
              PJSofttech Pvt. Ltd. is a leading software company at the forefront of technological innovation. Established in 2020, our company is committed to delivering cutting-edge software solutions that empower businesses and individuals to thrive in the digital era. Welcome to PJSoftTech, where innovation meets excellence in technology solutions.
            </p>

            <div className={styles.heroActions}>
              <a
                className={styles.downloadBtn}
                href={brochure}
                download="PJSOFTTECH_Brochure.pdf"
                rel="noopener noreferrer"
              >
                Download Brochure
              </a>

              <Link className={styles.ctaBtn} href="/contact-us">
                Request For Free Demo
              </Link>
            </div>
          </div>
          <div className={styles.bannerMedia}>
            <img
              src={heroImg.src || heroImg}
              alt="PJSoftTech ERP and Software Solutions Showcase"
              width={520}
              height={360}
              loading="eager"
              decoding="async"
              className={styles.bannerImage}
            />
          </div>
        </div>
      </section>

      {/* Centered About Header */}
      <section className={styles.aboutHeader}>
        <div className="container">
          <h2 className={styles.aboutTitle}>About PJSOFTTECH</h2>
          <p className={styles.aboutLead}>
            PJSofttech Pvt. Ltd. is a leading software company at the forefront of technological innovation. Established in 2020, our company is committed to delivering cutting-edge software solutions that empower businesses and individuals to thrive in the digital era. Welcome to PJSoftTech, where innovation meets excellence in technology solutions. At PJSoftTech, we&apos;re dedicated to providing cutting-edge IT services tailored to meet the unique needs of your business. Our team of experts specializes in developing innovative software solutions, implementing robust cybersecurity measures, and providing top-notch IT support to ensure your business stays ahead in today&apos;s digital landscape. With a focus on quality, reliability, and customer satisfaction, we strive to be your trusted partner in achieving your technology goals.
          </p>
        </div>
      </section>

      <section className={styles.wrap}>
        <div className="container">
          <h2 className={styles.heading}>
            What We Do?
          </h2>

          <p className={styles.lead}>
            PJSOFTTECH is a comprehensive SIS/ERP that empowers higher education institutions to seamlessly manage the full student lifecycle, automate &amp; optimize institutional workflows, and make data-driven decisions at every step.
          </p>

          <div className={styles.grid}>
            {cards.map((c) => (
              <div className={styles.card} key={c.title}>
                <div className={styles.iconWrap}>
                  <div className={styles.iconGlow} />
                  <div className={styles.icon}>{c.icon}</div>
                </div>

                <h3 className={styles.cardTitle}>{c.title}</h3>
                <p className={styles.cardText}>{c.text}</p>

                {/* decorative graphic */}
                <div className={styles.floatDecor} aria-hidden="true" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MISSION / VALUES */}
      <section className={styles.features}>
        <div className="container">
          <div className={styles.featuresInner}>
            <header className={styles.featuresHeader}>
              <h2 className={styles.featuresTitle}>Our Mission &amp; Values</h2>
              <p className={styles.featuresLead}>
                We deliver secure, scalable campus &amp; business software that simplifies operations,
                improves outcomes and builds long-term partnerships through innovation and integrity.
              </p>
            </header>

            <div className={styles.missionGrid}>
              <article className={styles.mvCard}>
                <div className={styles.iconWrap} aria-hidden="true">
                  <div className={styles.iconCircle}>
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path d="M12 2v6" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M5 12h14" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M7 20h10" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <div className={styles.iconGlow} />
                </div>

                <div className={styles.mvBody}>
                  <h3 className={styles.mvTitle}>Our Mission</h3>
                  <p className={styles.mvText}>
                    Deliver secure, scalable campus and business software to simplify operations and improve outcomes
                    for institutions. We automate workflows and enable data-driven decisions.
                  </p>
                  <div className={styles.mvFooter}>
                    <span className={styles.dot} />
                    <Link className={styles.learnLink} href="/contact-us">Request demo</Link>
                  </div>
                </div>
              </article>

              <article className={styles.mvCard}>
                <div className={styles.iconWrap} aria-hidden="true">
                  <div className={styles.iconCircle}>
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path d="M3 12h7l3 8 4-16 4 8" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <div className={styles.iconGlow} />
                </div>

                <div className={styles.mvBody}>
                  <h3 className={styles.mvTitle}>Our Vision</h3>
                  <p className={styles.mvText}>
                    Empower educational institutions with modern, user‑centric platforms that improve communication,
                    transparency and student success through analytics and automation.
                  </p>
                  <div className={styles.mvFooter}>
                    <span className={styles.dot} />
                    <Link className={styles.learnLink} href="/modules">Explore features</Link>
                  </div>
                </div>
              </article>

              <article className={styles.mvCard}>
                <div className={styles.iconWrap} aria-hidden="true">
                  <div className={styles.iconCircle}>
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path d="M12 6v6" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M6 18h12" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <div className={styles.iconGlow} />
                </div>

                <div className={styles.mvBody}>
                  <h3 className={styles.mvTitle}>Core Values</h3>
                  <p className={styles.mvText}>
                    Client-first attitude, continuous innovation, robust security, and collaborative long‑term partnerships.
                  </p>
                  <div className={styles.mvFooter}>
                    <span className={styles.dot} />
                    <Link className={styles.learnLink} href="/organization">Learn more</Link>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* Why Pjsofttech */}
      <section className={styles.whySection}>
        <div className="container">
          <header className={styles.whyHeader}>
            <h2 className={styles.whyTitle}>Why PJSofttech?</h2>
            <p className={styles.whyLead}>
              PJSoftTech offers comprehensive CRM solutions designed to optimize various institutional functions, featuring interactive dashboards and advanced analytics:
            </p>
          </header>

          <div className={styles.whyGrid}>
            {whyItems.map((why) => (
              <article className={styles.whyCard} key={why.title}>
                <div className={styles.whyIconWrap}>
                  <div className={styles.whyIcon}>
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path d="M20 6L9 17l-5-5" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                </div>

                <div className={styles.whyBody}>
                  <h3 className={styles.whyCardTitle}>{why.title}</h3>
                  <p className={styles.whyCardText}>{why.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
};

export default About;