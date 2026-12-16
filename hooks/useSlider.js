"use client";
import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Diaporama en fondu : glisser, clavier et défilement automatique.
 * Les contrôles (compteur, miniatures) vivent hors du diaporama : on les branche sur { index, goTo }.
 * Le défilement s'arrête au survol, au focus, hors de l'écran et quand le système demande moins de mouvement.
 */
export function useSlider({ count, auto = 0, playing = true }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [onScreen, setOnScreen] = useState(true);
  const rootRef = useRef(null);
  const st = useRef({ start: 0, dx: 0, active: false, moved: false });

  const goTo = useCallback((i) => setIndex(((i % count) + count) % count), [count]);
  const next = useCallback(() => setIndex((i) => (i + 1) % count), [count]);
  const prev = useCallback(() => setIndex((i) => (i - 1 + count) % count), [count]);

  // `index` relance le délai : une image choisie à la main reste affichée pendant toute la durée prévue.
  useEffect(() => {
    if (!auto || !playing || paused || !onScreen || count < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(next, auto);
    return () => clearTimeout(t);
  }, [auto, playing, paused, onScreen, count, next, index]);

  useEffect(() => {
    const el = rootRef.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const onPointerDown = (e) => {
    st.current = { start: e.clientX, dx: 0, active: true, moved: false };
  };
  const onPointerMove = (e) => {
    const s = st.current;
    if (!s.active) return;
    s.dx = e.clientX - s.start;
    if (!s.moved && Math.abs(s.dx) > 6) {
      s.moved = true;
      try { rootRef.current.setPointerCapture(e.pointerId); } catch { /* pointeur déjà relâché */ }
    }
  };
  const endDrag = () => {
    const s = st.current;
    if (!s.active) return;
    s.active = false;
    const width = rootRef.current?.clientWidth || 1;
    if (s.moved && Math.abs(s.dx) / width > 0.14) (s.dx < 0 ? next : prev)();
  };
  const onKeyDown = (e) => {
    if (e.key === "ArrowLeft") { e.preventDefault(); prev(); }
    else if (e.key === "ArrowRight") { e.preventDefault(); next(); }
  };

  const rootProps = {
    ref: rootRef,
    tabIndex: 0,
    onPointerDown,
    onPointerMove,
    onPointerUp: endDrag,
    onPointerCancel: () => (st.current.active = false),
    onPointerLeave: () => { endDrag(); setPaused(false); },
    onPointerEnter: () => setPaused(true),
    onFocus: () => setPaused(true),
    onBlur: () => setPaused(false),
    onKeyDown,
  };

  /** Vrai pour l'image affichée et ses deux voisines : les seules à charger. */
  const isNear = (i) => {
    const d = Math.abs(i - index);
    return Math.min(d, count - d) <= 1;
  };

  return { index, count, goTo, rootProps, isNear };
}

export const pad = (n) => String(n).padStart(2, "0");
