export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: [
      "https://www.pjsofttech.com/sitemap.xml",
      "https://www.pjsofttech.com/product-sitemap.xml",
      "https://www.pjsofttech.com/category-sitemap.xml",
      "https://www.pjsofttech.com/image-sitemap.xml",
    ],
  };
}
