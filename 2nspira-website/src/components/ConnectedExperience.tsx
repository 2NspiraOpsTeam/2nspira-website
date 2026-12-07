"use client";

import { useRef, useState, type PointerEvent } from "react";
import Link from "next/link";
import styles from "./ConnectedExperience.module.css";

const capabilities = [
  { title: "Websites", label: "Connect with customers", text: "Make your website the front door to a connected business, with useful portals and clear next steps.", href: "/websites", tag: "Experience" },
  { title: "Custom software", label: "Simplify everyday work", text: "Bring systems, data and workflows together so your people spend less time working around technology.", href: "/custom-software-development", tag: "Systems" },
  { title: "AI enablement", label: "Put AI to useful work", text: "Identify where AI can help, establish responsible guardrails, and build workflows your team can trust.", href: "/ai-enablement", tag: "Intelligence" },
];

/** Original CSS dimensional scene; no models, paid runtime, WebGL or external assets. */
export default function ConnectedExperience() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const scene = useRef<HTMLDivElement>(null);
  function tilt(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse" || paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const box = event.currentTarget.getBoundingClientRect();
    scene.current?.style.setProperty("--rx", `${(event.clientY - box.top) / box.height * -8 + 4}deg`);
    scene.current?.style.setProperty("--ry", `${(event.clientX - box.left) / box.width * 10 - 5}deg`);
  }
  function reset() {
    scene.current?.style.setProperty("--rx", "0deg");
    scene.current?.style.setProperty("--ry", "0deg");
  }
  return (
    <section className={styles.section} aria-labelledby="connected-heading" data-motion={paused ? "paused" : "enabled"}>
      <div className={styles.inner}>
        <div className={styles.topline}><span>THE CONNECTED BUSINESS</span><button type="button" aria-pressed={paused} onClick={() => {setPaused(!paused); reset();}}>{paused ? "Enable motion" : "Pause motion"}</button></div>
        <div className={styles.grid}>
          <div className={styles.copy}>
            <h2 id="connected-heading">Less friction.<br /><em>More possibility.</em></h2>
            <p>Your website, operations and AI should move your business in the same direction. Explore how they connect.</p>
            <div className={styles.choices} role="group" aria-label="Explore a business priority">
              {capabilities.map((item, i) => <button key={item.tag} type="button" aria-pressed={active === i} onClick={() => setActive(i)}><span>0{i+1}</span>{item.label}<span aria-hidden="true">↗</span></button>)}
            </div>
          </div>
          <div className={styles.visual} onPointerMove={tilt} onPointerLeave={reset}>
            <div className={styles.scene} ref={scene} aria-hidden="true">
              <div className={styles.orbit} /><div className={styles.orbitTwo} />
              <div className={styles.core}><span>2N</span><small>People at the center</small></div>
              {capabilities.map((item, i) => <div key={item.tag} className={`${styles.tile} ${styles[`tile${i}`]}`} data-active={active === i}><span className={styles.dot} /><small>{item.tag}</small><strong>{item.title}</strong><div className={styles.bars}><i/><i/><i/></div></div>)}
            </div>
            <div className={styles.detail} aria-live="polite" aria-atomic="true"><span>{capabilities[active].tag}</span><h3>{capabilities[active].title}</h3><p>{capabilities[active].text}</p><Link href={capabilities[active].href}>Explore this capability <span aria-hidden="true">→</span></Link></div>
          </div>
        </div>
        <div className={styles.foundation}><span>One connected foundation.</span><p>Human-centered strategy. Thoughtful systems. Technology that works together.</p><Link href="/contact">Let’s connect your business →</Link></div>
      </div>
    </section>
  );
}
