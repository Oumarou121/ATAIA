"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { NAV_LINKS, SITE } from "@/lib/data";
import { useFocusTrap } from "@/hooks/useFocusTrap";

export default function Header() {
  const [solid, setSolid] = useState(false);
  const [menu, setMenu] = useState(false);
  const openBtn = useRef(null);
  const closeBtn = useRef(null);
  const mnav = useRef(null);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    document.addEventListener("scroll", onScroll, { passive: true });
    return () => document.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menu) return;
    document.body.style.overflow = "hidden";
    closeBtn.current?.focus();
    const onKey = (e) => e.key === "Escape" && closeMenu();
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [menu]);

  useFocusTrap(mnav, menu);

  function closeMenu() {
    setMenu(false);
    openBtn.current?.focus();
  }

  return (
    <>
      <header id="hdr" className={solid ? "solid" : ""}>
        <nav aria-label="Navigation principale">
          <a className="brand" href="#top" aria-label={`${SITE.name} — retour en haut`}>
            <Image className="brand-logo" src="/logo/ataia.webp" alt="" width={52} height={52} unoptimized preload loading="eager" />
          </a>
          <div className="nlinks">
            {NAV_LINKS.filter((l) => l.href !== "#contact").map((l) => (
              <a key={l.href} href={l.href}>{l.label}</a>
            ))}
            <a className="nav-cta" href="#contact">Contact</a>
          </div>
          <button
            ref={openBtn}
            className="burger"
            aria-label="Ouvrir le menu"
            aria-expanded={menu}
            aria-controls="mnav"
            onClick={() => setMenu(true)}
          >
            Menu
          </button>
        </nav>
      </header>

      <div ref={mnav} inert={!menu} className={`mnav${menu ? " open" : ""}`} id="mnav" role="dialog" aria-modal="true" aria-label="Navigation">
        <div className="mnav-top">
          <span className="brand">
            <Image className="brand-logo" src="/logo/ataia.webp" alt={SITE.name} width={52} height={52} unoptimized />
          </span>
          <button ref={closeBtn} onClick={closeMenu} aria-label="Fermer le menu">Fermer</button>
        </div>
        {NAV_LINKS.map((l) => (
          <a key={l.href} href={l.href} onClick={closeMenu}>{l.label}</a>
        ))}
      </div>
    </>
  );
}
