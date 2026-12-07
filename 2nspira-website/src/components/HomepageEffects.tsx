"use client";

import { useEffect, useState } from "react";

/** Progressive enhancement: production content stays visible without JS or motion. */
export default function HomepageEffects() {
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    const main = document.querySelector<HTMLElement>("#main-content");
    if (!main) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let cleanup = () => {};
    function configure() {
      cleanup();
      const disabled = paused || preference.matches;
      main!.dataset.effects = disabled ? "paused" : "enabled";
      if (disabled) return;
      const disposers: (() => void)[] = [];
      if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
        main!.querySelectorAll<HTMLElement>("[data-depth]").forEach(card => {
          let frame = 0;
          const reset = () => {
            cancelAnimationFrame(frame);
            card.style.removeProperty("--depth-x");
            card.style.removeProperty("--depth-y");
          };
          const move = (event: PointerEvent) => {
            if (event.pointerType !== "mouse") return;
            cancelAnimationFrame(frame);
            frame = requestAnimationFrame(() => {
              const box = card.getBoundingClientRect();
              card.style.setProperty("--depth-x", `${Math.max(-4, Math.min(4, (event.clientY - box.top) / box.height * -8 + 4))}deg`);
              card.style.setProperty("--depth-y", `${Math.max(-5, Math.min(5, (event.clientX - box.left) / box.width * 10 - 5))}deg`);
            });
          };
          card.addEventListener("pointermove", move);
          card.addEventListener("pointerleave", reset);
          card.addEventListener("blur", reset, true);
          disposers.push(() => {reset();card.removeEventListener("pointermove", move);card.removeEventListener("pointerleave", reset);card.removeEventListener("blur", reset, true);});
        });
      }
      const animations: Animation[] = [];
      if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(entries => {
          entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            // Additive transform does not hide content or replace pointer tilt.
            const animation = entry.target.animate([{translate:"0 28px"},{translate:"0 0"}], {duration:650,easing:"cubic-bezier(.16,1,.3,1)"});
            animations.push(animation);
            observer.unobserve(entry.target);
          });
        }, {threshold:0.12});
        main!.querySelectorAll("[data-reveal]").forEach(card => observer.observe(card));
        disposers.push(() => {observer.disconnect();animations.forEach(animation => animation.cancel());});
      }
      cleanup = () => disposers.forEach(dispose => dispose());
    }
    configure();
    preference.addEventListener("change", configure);
    return () => {cleanup();preference.removeEventListener("change", configure);delete main.dataset.effects;};
  }, [paused]);
  return <button className="homepage-motion-control" type="button" aria-pressed={paused} onClick={() => setPaused(value => !value)}>{paused ? "Enable page effects" : "Pause page effects"}</button>;
}
