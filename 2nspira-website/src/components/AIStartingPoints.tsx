"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Compass, UsersRound, Workflow, ShieldCheck } from "lucide-react";
import styles from "./AIStartingPoints.module.css";

const options = [
  { id: "ai-readiness", label: "We need a plan", title: "Find your direction.", outcome: "Turn possibilities into a prioritized roadmap.", icon: Compass, name: "Plan" },
  { id: "ai-training", label: "We need team training", title: "Build team confidence.", outcome: "Practice useful skills with human review built in.", icon: UsersRound, name: "Training" },
  { id: "ai-implementation", label: "We need implementation", title: "Make one workflow work.", outcome: "Test a focused pilot before expanding it.", icon: Workflow, name: "Implementation" },
  { id: "responsible-ai-support", label: "We need ongoing support", title: "Keep moving forward.", outcome: "Review quality, ownership and the next improvements.", icon: ShieldCheck, name: "Support" },
];

export default function AIStartingPoints() {
  const root = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(false);
  const [ready, setReady] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);

  useEffect(() => {
    const element = root.current;
    if (!element) return;
    // Progressive enhancement: server-rendered links remain visible without JS.
    element.dataset.enhanced = "true";
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.12 });
    observer.observe(element);
    const initialize = () => {
      try { setPaused(sessionStorage.getItem("ai-starting-points-paused") === "true"); } catch { /* Storage is optional. */ }
      setReady(true);
    };
    initialize();
    return () => observer.disconnect();
  }, []);

  function toggleMotion() {
    setPaused(current => {
      const next = !current;
      try { sessionStorage.setItem("ai-starting-points-paused", String(next)); } catch { /* Private browsing still supports the control. */ }
      return next;
    });
  }

  return <div ref={root} className={styles.launchpad} data-ai-launchpad data-visible={visible} data-paused={paused}>
    <div className={styles.toolbar}>
      <p>Four entry points. Choose yours.</p>
      <button type="button" hidden={!ready} aria-pressed={paused} onClick={toggleMotion}>{paused ? "Resume launchpad motion" : "Pause launchpad motion"}</button>
    </div>
    <nav aria-label="AI engagement options" className={styles.grid}>
      {options.map(({ id, label, title, outcome, icon: Icon, name }) => <a key={id} href={`#${id}`} className={styles.card} data-selected={selected === id} onClick={() => setSelected(id)}>
        <div className={styles.surface}>
          <div className={styles.art} aria-hidden="true">
            <span className={styles.halo} /><span className={styles.orbit} />
            <span className={styles.deck} /><span className={styles.deckTop} />
            <span className={styles.core}><Icon size={38} strokeWidth={1.3} /></span>
            <span className={styles.spark} />
          </div>
          <div className={styles.copy}><span className={styles.name}>{name}</span><h3>{title}</h3><p>{outcome}</p><span className={styles.link}>{label}<ArrowUpRight size={19} aria-hidden="true" /></span></div>
          <span className={styles.signal} aria-hidden="true" />
        </div>
        <span className={styles.srOnly}> — Explore this engagement</span>
      </a>)}
    </nav>
  </div>;
}
