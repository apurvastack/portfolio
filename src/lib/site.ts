const PRODUCTION_URL = "https://portfolio-nine-pink-76.vercel.app";

// Order: explicit env var, then production fallback, then localhost for `next dev`.
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.NODE_ENV === "production" ? PRODUCTION_URL : "http://localhost:3000")
).replace(/\/$/, "");
