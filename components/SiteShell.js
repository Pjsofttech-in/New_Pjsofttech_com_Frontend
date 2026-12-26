"use client";

import { usePathname } from "next/navigation";
import EmotionRegistry from "./EmotionRegistry";
import Navbar from "../Navbar/Navbar";
import Footer from "./Footer/Footer";
import ScrollToTop from "./ScrollToTop";
import ScrollToTopButton from "./ScrollToTopButton";

export default function SiteShell({ children }) {
	const pathname = usePathname();
	const hideChrome = pathname === "/login-page";

	return (
		<EmotionRegistry>
			<a href="#main" className="skip-link">
				Skip to content
			</a>
			<ScrollToTop />
			{!hideChrome && <Navbar />}
			<main id="main" style={{ minHeight: "calc(100vh - 100px)" }}>
				{children}
			</main>
			{!hideChrome && <Footer />}
			<ScrollToTopButton />
		</EmotionRegistry>
	);
}
