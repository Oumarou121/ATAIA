// Tailles réduites des photos, générées au build par scripts/image-variants.mjs dans public/variants/<largeur>/<slug>/<n>.webp.
// Au-delà de la plus grande, le navigateur reçoit la photo d'origine (public/images).
export const VARIANT_WIDTHS = [160, 384, 640, 960, 1280];
export const FULL_WIDTH = 1920;

/** Chemin du fichier à servir pour une photo de /images affichée sur `width` pixels. */
export function variantPath(src, width) {
  if (!src.startsWith("/images/") || width > VARIANT_WIDTHS.at(-1)) return src;
  const w = VARIANT_WIDTHS.find((v) => v >= width);
  return `/variants/${w}/${src.slice("/images/".length)}`;
}
