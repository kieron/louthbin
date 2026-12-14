// https://nuxt.com/docs/api/configuration/nuxt-config

// Social cards need absolute image URLs. Override with NUXT_PUBLIC_SITE_URL if the domain changes.
const siteUrl = (process.env.NUXT_PUBLIC_SITE_URL || "https://louthb.in").replace(/\/$/, "");

const title = "Louth Bin – which bin goes out this week?";
const description =
  "Bin collection days for Louth at a glance: which wheelie bin goes out next, the months ahead, and reminders in your calendar.";
const ogImage = `${siteUrl}/og-image.png`;

export default defineNuxtConfig({
  devtools: { enabled: true },
  css: ["~/assets/css/main.css"],
  // Same page for everyone (the date is re-checked in the browser), so cache it at the edge
  // and rebuild it at most once an hour.
  routeRules: {
    "/": { isr: 3600 },
  },
  app: {
    head: {
      htmlAttrs: { lang: "en-GB" },
      title,
      meta: [
        { charset: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover" },
        { name: "description", content: description },
        { name: "theme-color", content: "#ffdf62" },
        { name: "color-scheme", content: "light" },
        { name: "application-name", content: "Louth Bin" },
        { name: "mobile-web-app-capable", content: "yes" },
        { name: "apple-mobile-web-app-capable", content: "yes" },
        { name: "apple-mobile-web-app-title", content: "Louth Bin" },
        { name: "apple-mobile-web-app-status-bar-style", content: "default" },
        { name: "format-detection", content: "telephone=no" },
        { property: "og:type", content: "website" },
        { property: "og:site_name", content: "Louth Bin" },
        { property: "og:locale", content: "en_GB" },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:image", content: ogImage },
        { property: "og:image:width", content: "1200" },
        { property: "og:image:height", content: "630" },
        { property: "og:image:alt", content: "Louth Bin: a smiling black wheelie bin asking which bin goes out this week" },
        { property: "og:url", content: `${siteUrl}/` },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: description },
        { name: "twitter:image", content: ogImage },
      ],
      link: [
        { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
        { rel: "icon", href: "/favicon.ico", sizes: "48x48" },
        { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
        { rel: "manifest", href: "/manifest.webmanifest" },
        { rel: "canonical", href: `${siteUrl}/` },
      ],
      script: [
        {
          type: "application/ld+json",
          innerHTML: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: "Louth Bin",
            alternateName: "louthb.in",
            url: `${siteUrl}/`,
            inLanguage: "en-GB",
            description,
          }),
        },
      ],
    },
  },
});
