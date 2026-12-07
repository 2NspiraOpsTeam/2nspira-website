"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, Compass, Layers3, Route, ShieldCheck, Search, PanelsTopLeft, Rocket, Workflow, KeyRound, Navigation, MessageSquare, ClipboardCheck, ChartNoAxesCombined } from "lucide-react";
import styles from "./DimensionalJourney.module.css";
type Step = { title: string; text: string; output?: string };
const icons = { websites: [Search, PanelsTopLeft, Rocket], software: [Route, Workflow, KeyRound], ai: [Search, Compass, ShieldCheck, Workflow, ChartNoAxesCombined], advisory: [Compass, Route, Navigation], support: [MessageSquare, ShieldCheck, ClipboardCheck] };
export default function DimensionalJourney({ kind, steps }: { kind: keyof typeof icons; steps: Step[] }) {
 const root=useRef<HTMLDivElement>(null);const [visible,setVisible]=useState(false);const [paused,setPaused]=useState(false);const [ready,setReady]=useState(false);
 useEffect(()=>{const element=root.current;if(!element)return;let inView=false;const update=()=>setVisible(inView&&!document.hidden);const observer=new IntersectionObserver(([entry])=>{inView=entry.isIntersecting;update();},{threshold:.1});observer.observe(element);const frame=requestAnimationFrame(()=>setReady(true));document.addEventListener('visibilitychange',update);return()=>{cancelAnimationFrame(frame);observer.disconnect();document.removeEventListener('visibilitychange',update);};},[]);
 return <div ref={root} className={styles.journey} data-journey={kind} data-visible={visible} data-ready={ready} data-paused={paused}>
  <div className={styles.toolbar}><p>Explore the path. Open a stage for the details.</p><button hidden={!ready} type="button" aria-pressed={paused} onClick={()=>setPaused(value=>!value)}>{paused?"Resume journey motion":"Pause journey motion"}</button></div>
  <ol className={styles.path}>{steps.map((step,i)=>{const Icon=icons[kind][i]??Check;return <li key={step.title} className={styles.step}>
   <div className={styles.scene} data-phase={i} data-final={i===steps.length-1} aria-hidden="true"><span className={styles.ring}/><span className={styles.layer}/><span className={styles.layer}/><span className={styles.layer}/><span className={styles.emblem}><Icon size={32}/></span><span className={styles.number}>{String(i+1).padStart(2,"0")}</span></div>
   <details className={styles.details}><summary><h3>{step.title}</h3><span className={styles.openLabel}>Explore this stage <ArrowRight size={16} aria-hidden="true"/></span></summary><p>{step.text}</p>{step.output&&<p className={styles.output}>{step.output}</p>}</details>
  </li>;})}</ol>
 </div>;
}
