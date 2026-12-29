// Vercel sets this to the production domain, so a custom domain is picked up
// on the next deployment after it is added.
const productionDomain = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const siteUrl = `https://${productionDomain ?? "paisawasolbro.vercel.app"}`;
