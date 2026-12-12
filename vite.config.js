import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Social-sharing previews (Open Graph / X) need absolute URLs. This small plugin builds them
// from the site address at build time:
//   1. SITE_URL, if you set it yourself (for example your custom domain), otherwise
//   2. VERCEL_PROJECT_PRODUCTION_URL, which Vercel provides automatically during its builds.
// On your own computer neither exists, so the URL-based tags are simply left out.
function siteUrlPlugin() {
  const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  const site = (process.env.SITE_URL || (vercelHost ? `https://${vercelHost}` : '')).replace(/\/$/, '');
  return {
    name: 'site-url-meta',
    transformIndexHtml(html) {
      const urlTags = site
        ? `<link rel="canonical" href="${site}/" />\n    <meta property="og:url" content="${site}/" />\n    <meta property="og:image" content="${site}/og-image.jpg" />\n    <meta name="twitter:image" content="${site}/og-image.jpg" />`
        : '';
      return html.replace('<!--SITE_URL_TAGS-->', urlTags);
    },
  };
}

export default defineConfig({
  plugins: [react(), siteUrlPlugin()],
});
