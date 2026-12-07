"use client";

import { useEffect, useRef, useSyncExternalStore, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import NextChapter from "./NextChapter";
import styles from "./SiteDimensions.module.css";

const subscribe = (notify: () => void) => { window.addEventListener("storage", notify); window.addEventListener("depth-preference", notify); return () => { window.removeEventListener("storage", notify); window.removeEventListener("depth-preference", notify); }; };
let memoryPreference = true;
const preference = () => { try { return localStorage.getItem("2nspira-depth") !== "off"; } catch { return memoryPreference; } };
const subscribeReady = () => () => {};
/** Shared progressive enhancement, scoped away from account and transaction UI. */
export default function SiteDimensions({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const root = useRef<HTMLDivElement>(null);
  const enabled = useSyncExternalStore(subscribe, preference, () => true);
  const ready = useSyncExternalStore(subscribeReady, () => true, () => false);
  const publicPage = !/^\/(admin|portal|checkout|api)(\/|$)/.test(pathname ?? "");

  useEffect(() => {
    const el = root.current;
    if (!el || !publicPage || !enabled) return;
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const fine = matchMedia("(hover: hover) and (pointer: fine)");
    let current: HTMLElement | null = null;
    let frame = 0;
    const reset = () => {
      cancelAnimationFrame(frame);
      current?.style.removeProperty("--depth-x");
      current?.style.removeProperty("--depth-y");
      current?.removeAttribute("data-depth-active");
      current = null;
    };
    const move = (event: PointerEvent) => {
      if (media.matches || !fine.matches || event.pointerType !== "mouse") return;
      const target = event.target instanceof Element ? event.target.closest<HTMLElement>(".effect-card, [data-catalog-card], figure") : null;
      // Never move a form, nested control, reading surface, or an existing 3D scene.
      if (!target || !el.contains(target) || target.closest("form, .article-body, [data-service], dialog") || target.querySelector("input, textarea, select, video, iframe")) { reset(); return; }
      if (current !== target) { reset(); current = target; }
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (current !== target) return;
        const bounds = target.getBoundingClientRect();
        const x = Math.max(-1, Math.min(1, (event.clientX - bounds.left) / bounds.width * 2 - 1));
        const y = Math.max(-1, Math.min(1, (event.clientY - bounds.top) / bounds.height * 2 - 1));
        target.style.setProperty("--depth-x", `${x * 3}deg`);
        target.style.setProperty("--depth-y", `${-y * 3}deg`);
        target.setAttribute("data-depth-active", "true");
      });
    };
    el.addEventListener("pointermove", move, { passive: true });
    el.addEventListener("pointerleave", reset);
    el.addEventListener("focusin", reset);
    window.addEventListener("blur", reset);
    media.addEventListener("change", reset);
    return () => {
      reset();
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", reset);
      el.removeEventListener("focusin", reset);
      window.removeEventListener("blur", reset);
      media.removeEventListener("change", reset);
    };
  }, [pathname, publicPage, enabled]);

  const toggle = () => {
    const next = !enabled;
    memoryPreference = next;
    try { localStorage.setItem("2nspira-depth", next ? "on" : "off"); } catch { /* Storage is optional. */ }
    window.dispatchEvent(new Event("depth-preference"));
  };
  return <div ref={root} className={publicPage ? styles.scope : undefined} data-site-depth={publicPage && enabled ? "on" : "off"}>
    {children}
    {publicPage && <NextChapter key={pathname} pathname={pathname ?? "/"} enabled={enabled} />}
    {publicPage && ready && <div className={styles.preference}><button type="button" onClick={toggle} aria-pressed={enabled}><span aria-hidden="true">◇</span> Card depth {enabled ? "on" : "off"}</button></div>}
  </div>;
}
