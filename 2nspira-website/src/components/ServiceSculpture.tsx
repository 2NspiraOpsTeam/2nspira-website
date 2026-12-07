"use client";

import { useState } from "react";
import styles from "./ServiceSculpture.module.css";

/** Original, asset-free CSS sculptures. Native buttons work on touch and keyboard. */
export default function ServiceSculpture({ kind }: { kind: number }) {
  const [expanded, setExpanded] = useState(false);
  const names = ["website", "software", "AI"];
  return <button type="button" className={styles.stage} data-kind={kind} data-expanded={expanded} aria-pressed={expanded} aria-label={`${expanded ? "Assemble" : "Expand"} ${names[kind]} illustration`} onClick={() => setExpanded(value => !value)}>
    <span className={styles.grid} aria-hidden="true" />
    <span className={styles.halo} aria-hidden="true" />
    <span className={styles.sculpture} aria-hidden="true">
      {kind === 0 ? <>
        <span className={`${styles.panel} ${styles.back}`}><i /><i /><i /></span>
        <span className={`${styles.panel} ${styles.browser}`}><span className={styles.chrome}>● ● ●</span><span className={styles.webTitle}>Ideas.<br />Made real.</span><span className={styles.webImage} /><span className={styles.webLines} /></span>
        <span className={styles.phone}><i /><i /><i /></span>
      </> : kind === 1 ? <>
        <svg className={styles.wires} viewBox="0 0 300 220"><path d="M45 60H150V160H255M150 60H255M45 160H150" /><circle r="5" cx="150" cy="60" /></svg>
        <span className={`${styles.node} ${styles.nodeOne}`}>01<span>INPUT</span></span><span className={`${styles.node} ${styles.nodeTwo}`}>↗<span>CONNECT</span></span><span className={`${styles.node} ${styles.nodeThree}`}>✓<span>DELIVER</span></span>
      </> : <>
        <span className={`${styles.orbit} ${styles.orbitOne}`} /><span className={`${styles.orbit} ${styles.orbitTwo}`} /><span className={`${styles.orbit} ${styles.orbitThree}`} /><span className={styles.core}>AI<span>HUMAN-LED</span></span><span className={`${styles.spark} ${styles.sparkOne}`} /><span className={`${styles.spark} ${styles.sparkTwo}`} /><span className={`${styles.spark} ${styles.sparkThree}`} />
      </>}
    </span>
    <span className={styles.caption} aria-hidden="true"><span>{["MAKE AN IMPRESSION", "MAKE IT FLOW", "MAKE MORE POSSIBLE"][kind]}</span><span>{expanded ? "− Assemble" : "+ Explore layers"}</span></span>
  </button>;
}
