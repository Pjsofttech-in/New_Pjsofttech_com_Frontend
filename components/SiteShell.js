"use client";

import { usePathname } from "next/navigation";
import Navbar from "../Navbar/Navbar";
import Footer from "./Footer/Footer";
import ScrollToTop from "./ScrollToTop";
import ScrollToTopButton from "./ScrollToTopButton";

export default function SiteShell({ children }) {
	const pathname = usePathname();
	const hideChrome = pathname === "/login-page";

	return (
		<>
			<ScrollToTop />
			{!hideChrome && <Navbar />}
			<div style={{ minHeight: "calc(100vh - 100px)" }}>{children}</div>
			{!hideChrome && <Footer />}
			<ScrollToTopButton />
		</>
	);
}
