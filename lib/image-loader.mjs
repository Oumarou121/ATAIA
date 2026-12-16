"use client";
import { variantPath } from "./image-variants.mjs";

// Chargeur de next/image (voir next.config.mjs) : choisit la variante déjà générée, sans service d'optimisation à la volée.
export default function imageLoader({ src, width }) {
  return variantPath(src, width);
}
