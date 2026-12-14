const PRODUCTION_URL = "https://portfolio-nine-pink-76.vercel.app";

// Accepts "https://x.app", "x.app", "https://x.app/" or junk; always returns a valid origin.
function normalize(raw: string | undefined): string | null {
  const v = raw?.trim().replace(/^["']|["']$/g, "");
  if (!v) return null;
  try {
    return new URL(/^https?:\/\//i.test(v) ? v : `https://${v}`).origin;
  } catch {
    return null;
  }
}

export const siteUrl =
  normalize(process.env.NEXT_PUBLIC_SITE_URL) ??
  (process.env.NODE_ENV === "production" ? PRODUCTION_URL : "http://localhost:3000");
