"use client";
import { useState } from "react";
import { CONTACT_IMAGE, img } from "@/lib/data";
import { Zoomable } from "./Lightbox";
import Reveal from "./Reveal";
import WhatsAppButton from "./WhatsAppButton";

export default function Contact() {
  const [status, setStatus] = useState({ state: "idle", msg: "" });

  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setStatus({ state: "sending", msg: "" });
    let res;
    try {
      res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
    } catch {
      setStatus({ state: "error", msg: "Connexion impossible. Vérifiez votre réseau puis réessayez, ou écrivez-nous sur WhatsApp." });
      return;
    }
    if (res.ok) {
      setStatus({ state: "ok", msg: "Merci, votre message a bien été envoyé." });
      form.reset();
    } else {
      const { error } = await res.json().catch(() => ({}));
      setStatus({ state: "error", msg: error || "L'envoi a échoué. Réessayez plus tard ou écrivez-nous directement." });
    }
  }

  return (
    <section className="contact" id="contact" aria-label="Contact">
      <Reveal img className="ct-visual">
        <Zoomable src={img(CONTACT_IMAGE.slug, CONTACT_IMAGE.i)} sizes="(max-width: 900px) 100vw, 1240px" cap={CONTACT_IMAGE.cap} />
      </Reveal>

      <Reveal className="contact-row">
        <div className="ct-left">
          <h2>Parlons de votre prochain projet.</h2>
          <WhatsAppButton />
        </div>
        <form className="cform" onSubmit={onSubmit}>
          {/* champ piège anti-robots : invisible et ignoré des visiteurs */}
          <div className="cf-hp" aria-hidden="true">
            <label htmlFor="cf-website">Ne pas remplir</label>
            <input id="cf-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
          </div>
          <div>
            <label htmlFor="cf-name">Nom</label>
            <input id="cf-name" name="name" type="text" required maxLength={120} autoComplete="name" />
          </div>
          <div>
            <label htmlFor="cf-email">Email</label>
            <input id="cf-email" name="email" type="email" required maxLength={200} autoComplete="email" />
          </div>
          <div className="full">
            <label htmlFor="cf-msg">Message</label>
            <textarea id="cf-msg" name="message" rows={4} required maxLength={5000} />
          </div>
          <button type="submit" disabled={status.state === "sending"}>
            {status.state === "sending" ? "Envoi…" : "Envoyer →"}
          </button>
          {/* toujours présent : certains lecteurs d'écran ignorent une zone « status » créée en même temps que son texte */}
          <p role="status" className={`cf-status${status.state === "error" ? " err" : ""}`}>{status.msg}</p>
        </form>
      </Reveal>
    </section>
  );
}