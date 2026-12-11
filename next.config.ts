import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./app/i18n/request.ts");

/**
 * Project pages used to be addressed by Firestore document id; they now carry
 * a readable slug. These are the ids that were live on the old URLs, mapped to
 * the slug each one answers to today. The list is closed: ids are no longer
 * handed out as URLs, so nothing new is ever added to it.
 *
 * Archived projects are left out on purpose — their pages already answer 404,
 * and redirecting them would only turn that into a redirect to a 404.
 */
const LEGACY_PROJECT_IDS: Record<string, string> = {
  Bvn4F0yDXibbomEFSfFk: "habitar-projetos",
  Y7ASwWQvAsGJj57rfZfp: "volkswagen-audi-dealer-plataform",
  ZYrzAAAOERHjP60wK5pV: "techrapy",
  b7Nh1eBP9Wm9Cl7Ma367: "minha-cirurgia",
  qfRf14tRrhSmfCj7JvVp: "volkswagen-digital-experience",
  ts8wvhmyrmto3sB9dGkJ: "location-finder",
};

/**
 * Routing is `localePrefix: "as-needed"`, so Portuguese URLs carry no prefix
 * and English ones carry `/en`. Both spellings of every old URL are redirected.
 */
const LOCALE_PREFIXES = ["", "/en"];

const nextConfig: NextConfig = {
  images: {
    qualities: [75, 90],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "firebasestorage.googleapis.com",
        pathname: "/v0/b/**",
      },
      {
        protocol: "https",
        hostname: "storage.googleapis.com",
        pathname: "/**",
      },
    ],
  },
  // These run ahead of the next-intl proxy, so an old id never reaches the
  // locale rewrite — it is answered with the redirect and nothing else.
  async redirects() {
    return Object.entries(LEGACY_PROJECT_IDS).flatMap(([id, slug]) =>
      LOCALE_PREFIXES.map((prefix) => ({
        source: `${prefix}/projects/${id}`,
        destination: `${prefix}/projects/${slug}`,
        // 301 rather than the 308 that `permanent: true` emits.
        statusCode: 301,
      }))
    );
  },
};

export default withNextIntl(nextConfig);
