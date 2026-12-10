import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));

/**
 * Two ways to build this site:
 *  - Normal (Vercel, Node server): the contact form uses the server action in app/lib/actions.ts.
 *  - Static export for GitHub Pages (STATIC_EXPORT=true): plain HTML/JS files, no server. The contact form then
 *    uses app/lib/actions.static.ts, which posts to a form service (NEXT_PUBLIC_FORM_ENDPOINT).
 * On GitHub Pages the site lives under /<repo-name>, set through NEXT_PUBLIC_BASE_PATH.
 */
const isStatic = process.env.STATIC_EXPORT === 'true';
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  ...(isStatic && {
    output: 'export',
    trailingSlash: true,
    ...(basePath && { basePath, assetPrefix: basePath }),
    webpack(config, { webpack }) {
      // Swap the server action for its browser-only twin (server actions cannot exist in a static export).
      config.plugins.push(
        new webpack.NormalModuleReplacementPlugin(/lib[\\/]actions$/, path.join(root, 'app/lib/actions.static.ts')),
      );
      return config;
    },
  }),
};

export default nextConfig;
