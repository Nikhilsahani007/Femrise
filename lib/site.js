// Public base URL. Set NEXT_PUBLIC_SITE_URL once a custom domain is live;
// on Vercel the production domain is picked up automatically until then.
const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || (vercel ? `https://${vercel}` : "http://localhost:3000")).replace(/\/$/, "");
