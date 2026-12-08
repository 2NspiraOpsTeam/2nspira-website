"use client";

import Image from "next/image";
import { Layers3, Monitor, Smartphone, RotateCcw, MoveUpRight, MousePointer2 } from "lucide-react";
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from "react";
import styles from "./WebsiteExperience.module.css";

const subscribeReady = () => () => {};
const subscribeMotion = (change: () => void) => {
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  media.addEventListener("change", change);
  return () => media.removeEventListener("change", change);
};
const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const modes = [
  { id: "desktop", label: "Desktop", Icon: Monitor, detail: "A clear first impression. Explore a real property website, designed to make the next step easy to find." },
  { id: "mobile", label: "Mobile", Icon: Smartphone, detail: "The same project, on a smaller screen. This is the actual mobile layout—not a desktop page squeezed into a phone." },
  { id: "layers", label: "3D layers", Icon: Layers3, detail: "Look beneath the surface: the visible experience, organized content, and a maintainable foundation. These layers are an illustrative design model." },
] as const;
type Mode = typeof modes[number]["id"];

/** Real project screenshots, native CSS 3D, and stationary controls. No WebGL dependency. */
export default function WebsiteExperience() {
  const [mode, setMode] = useState<Mode>("desktop");
  const [rotation, setRotation] = useState(0);
  const [paused, setPaused] = useState(false);
  const ready = useSyncExternalStore(subscribeReady, () => true, () => false);
  const reduced = useSyncExternalStore(subscribeMotion, reducedMotion, () => true);
  const stage = useRef<HTMLDivElement>(null);
  const frame = useRef(0);
  const motion = !paused && !reduced;
  const active = modes.find(item => item.id === mode)!;
  const resetPointer = () => {
    cancelAnimationFrame(frame.current);
    stage.current?.style.removeProperty("--pointer-x");
    stage.current?.style.removeProperty("--pointer-y");
  };
  useEffect(() => () => cancelAnimationFrame(frame.current), []);
  return <div id="website-experience" className={styles.experience} data-view={mode} data-motion={motion ? "on" : "off"}>
    <div className={styles.topline}><span><i aria-hidden="true" />The website experience</span><span>01 / Teams Management</span></div>
    <div className={styles.modes} role="group" aria-label="Website preview mode">{modes.map(({id, label, Icon}) => <button type="button" key={id} disabled={!ready} aria-pressed={mode === id} aria-controls="website-preview-stage" onClick={() => {resetPointer();setMode(id);}}><Icon size={16} aria-hidden="true" />{label}</button>)}</div>
    <div id="website-preview-stage" className={styles.stage} ref={stage} style={{"--rotation": `${rotation}deg`} as CSSProperties} onPointerMove={event => {
      if (!motion || event.pointerType !== "mouse" || !window.matchMedia("(hover:hover) and (pointer:fine)").matches) return;
      const box = event.currentTarget.getBoundingClientRect();
      const x = Math.max(-1, Math.min(1, (event.clientX - box.left) / box.width * 2 - 1));
      const y = Math.max(-1, Math.min(1, (event.clientY - box.top) / box.height * 2 - 1));
      cancelAnimationFrame(frame.current);
      frame.current = requestAnimationFrame(() => {
        stage.current?.style.setProperty("--pointer-x", `${-y * 5}deg`);
        stage.current?.style.setProperty("--pointer-y", `${x * 8}deg`);
      });
    }} onPointerLeave={resetPointer}>
      <div className={styles.orbit} aria-hidden="true" /><div className={styles.ground} aria-hidden="true" />
      <div className={styles.world}>
        <div className={`${styles.layer} ${styles.foundation}`} aria-hidden="true"><span className={styles.layerTitle}><span>03</span> A lasting foundation</span><div className={styles.nodes}><span>Performance</span><span>Accessibility</span><span>Maintainability</span></div><div className={styles.circuit}><i/><i/><i/><i/><i/></div></div>
        <div className={`${styles.layer} ${styles.content}`} aria-hidden="true"><span className={styles.layerTitle}><span>02</span> Content with purpose</span><div className={styles.contentGrid}><span>Your story<i/><i/></span><span>Your services<i/><i/></span><span>Your next step<i/><i/></span></div></div>
        <div className={`${styles.layer} ${styles.front}`}>
          <div className={styles.browser}><span aria-hidden="true">● ● ●</span><span>teamsmanagement.com</span><span aria-hidden="true">↗</span></div>
          <div className={styles.screen}>
            <Image className={styles.desktopImage} src="/images/work/teams-homepage-20261113.webp" alt="Teams Management desktop website with New York property discovery and a property search" width={1008} height={700} priority unoptimized sizes="(max-width: 760px) 85vw, 600px" />
            <Image className={styles.mobileImage} src="/images/work/teams-mobile-20261113.webp" alt="Actual Teams Management mobile website, including its property search and mobile navigation" width={390} height={844} unoptimized loading="eager" sizes="240px" />
          </div>
          <span className={styles.screenLabel} aria-hidden="true">01 · The experience</span>
        </div>
      </div>
      <span className={styles.stageHint} aria-hidden="true"><MousePointer2 size={13}/>{mode === "layers" ? "A closer look beneath the surface" : "Change the view. Explore the possibilities."}</span>
    </div>
    <div className={styles.description} aria-live="polite"><span>{active.label === "3D layers" ? "Built with intention" : `${active.label} experience`}</span><p>{active.detail}</p></div>
    <div className={styles.tools}>
      <label htmlFor="website-view-rotation">Rotate the view<input id="website-view-rotation" type="range" min="-25" max="25" step="1" value={rotation} disabled={!ready} aria-valuetext={`${rotation} degrees`} onChange={e => {resetPointer();setRotation(Number(e.target.value));}} /></label>
      <button type="button" disabled={!ready} onClick={() => {resetPointer();setMode("desktop");setRotation(0);}}><RotateCcw size={14} aria-hidden="true"/>Reset view</button>
      <button type="button" disabled={!ready || reduced} aria-pressed={paused || reduced} onClick={() => {resetPointer();setPaused(value => !value);}}>{reduced ? "Reduced motion" : paused ? "Enable pointer motion" : "Pause pointer motion"}</button>
    </div>
    <a className={styles.projectLink} href="https://www.teamsmanagement.com/" target="_blank" rel="noopener noreferrer">Explore the published client website <MoveUpRight size={15} aria-hidden="true"/><span className="sr-only"> (opens in a new tab)</span></a>
  </div>;
}
