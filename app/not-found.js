import Image from "next/image";
import Link from "next/link";
import { SITE } from "@/lib/data";

export const metadata = { title: "Page introuvable" };

export default function NotFound() {
  return (
    <main className="nf">
      <Image className="brand-logo" src="/logo/ataia.webp" alt={SITE.name} width={64} height={64} unoptimized />
      <h1>Cette page n&apos;existe pas.</h1>
      <p>Le lien est peut-être ancien ou mal recopié. Nos réalisations et nos coordonnées sont sur la page d&apos;accueil.</p>
      <div className="hh-cta">
        <Link className="hh-btn hh-btn--solid" href="/#projects">Voir nos réalisations</Link>
        <Link className="hh-link" href="/#contact">Nous contacter</Link>
      </div>
    </main>
  );
}
