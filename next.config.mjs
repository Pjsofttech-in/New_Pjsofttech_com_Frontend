/** @type {import('next').NextConfig} */
const nextConfig = {
  outputFileTracingRoot: process.cwd(),
  productionBrowserSourceMaps: false,
  images: {
    unoptimized: true,
  },
  experimental: {
    preloadEntriesOnStart: false,
    serverSourceMaps: false,
    turbopackMemoryEviction: "auto",
    optimizePackageImports: [
      "react-icons",
      "@mui/material",
      "@mui/icons-material",
      "lucide-react",
      "framer-motion",
      "react-bootstrap",
      "@fortawesome/react-fontawesome",
    ],
  },
};

export default nextConfig;
