import fs from "node:fs";
import { FULL_WIDTH, VARIANT_WIDTHS } from "./lib/image-variants.mjs";

// Les tailles réduites sont créées par scripts/image-variants.mjs avant le build. Si la commande de build a été
// remplacée par un simple `next build`, elles n'existent pas : on sert alors les photos d'origine.
const hasVariants = fs.existsSync(`public/variants/${VARIANT_WIDTHS[0]}`);

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];
// Les photos gardent le même nom quand on les remplace : un jour de cache, puis mise à jour en arrière-plan.
const imageCache = [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=2592000" }];

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  images: hasVariants
    ? {
        loader: "custom",
        loaderFile: "./lib/image-loader.mjs",
        imageSizes: VARIANT_WIDTHS.filter((w) => w < 640),
        deviceSizes: [...VARIANT_WIDTHS.filter((w) => w >= 640), FULL_WIDTH],
      }
    : { unoptimized: true },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      { source: "/images/:path*", headers: imageCache },
      { source: "/variants/:path*", headers: imageCache },
      { source: "/logo/:path*", headers: imageCache },
    ];
  },
};

export default nextConfig;
