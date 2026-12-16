import Image from "next/image";
import { NAV_LINKS, SITE } from "@/lib/data";
import Reveal from "./Reveal";

export default function Footer() {
  return (
    <Reveal as="footer">
      <div className="foot-row">
        <div>
          <div className="foot-brand">
            <Image className="brand-logo" src="/logo/ataia.webp" alt={SITE.name} width={64} height={64} unoptimized />
          </div>
          <div className="foot-full">{SITE.fullName}</div>
          <div>{SITE.tagline}</div>
        </div>
        <address className="foot-contact">
          <a href={`mailto:${SITE.contact.email}`}>{SITE.contact.email}</a>
          <span className="foot-phones">
            {SITE.contact.phones.map((p) => (
              <a key={p.tel} href={`tel:${p.tel}`}>{p.label}</a>
            ))}
          </span>
          <span>
            {SITE.contact.addressLines.join(", ")}
            <a
              className="foot-map"
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SITE.contact.mapsQuery)}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Itinéraire ↗
            </a>
          </span>
        </address>
        <nav className="foot-nav" aria-label="Navigation du pied de page">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href}>{l.label}</a>
          ))}
        </nav>
      </div>
      <div className="foot-copy">© {new Date().getFullYear()} {SITE.name} — {SITE.city}</div>
    </Reveal>
  );
}
