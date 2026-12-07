"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, Compass, Layers3, Route, ShieldCheck, Sparkles } from "lucide-react";
import styles from "./DimensionalJourney.module.css";
type Step = { title: string; text: string; output?: string };
const icons = { websites: Layers3, software: Route, ai: Sparkles, advisory: Compass, support: ShieldCheck };
export default function DimensionalJourney({ kind, steps }: { kind: keyof typeof icons; steps: Step[] }) {
 const root=useRef<HTMLDivElement>(null);const [visible,setVisible]=useState(false);const [paused,setPaused]=useState(false);const [ready,setReady]=useState(false);const Icon=icons[kind];
 useEffect(()=>{const element=root.current;if(!element)return;let inView=false;const update=()=>setVisible(inView&&!document.hidden);const observer=new IntersectionObserver(([entry])=>{inView=entry.isIntersecting;update();},{threshold:.1});observer.observe(element);const frame=requestAnimationFrame(()=>setReady(true));document.addEventListener('visibilitychange',update);return()=>{cancelAnimationFrame(frame);observer.disconnect();document.removeEventListener('visibilitychange',update);};},[]);
 return <div ref={root} className={styles.journey} data-journey={kind} data-visible={visible} data-ready={ready} data-paused={paused}>
  <div className={styles.toolbar}><p>Explore the path. Open a stage for the details.</p><button hidden={!ready} type="button" aria-pressed={paused} onClick={()=>setPaused(value=>!value)}>{paused?"Resume journey motion":"Pause journey motion"}</button></div>
  <ol className={styles.path}>{steps.map((step,i)=><li key={step.title} className={styles.step}>
   <div className={styles.scene} aria-hidden="true"><span className={styles.ring}/><span className={styles.layer}/><span className={styles.layer}/><span className={styles.layer}/><span className={styles.emblem}>{i===steps.length-1?<Check size={32}/>:<Icon size={32}/>}</span><span className={styles.number}>{String(i+1).padStart(2,"0")}</span></div>
   <details className={styles.details}><summary><h3>{step.title}</h3><span className={styles.openLabel}>Explore this stage <ArrowRight size={16} aria-hidden="true"/></span></summary><p>{step.text}</p>{step.output&&<p className={styles.output}>{step.output}</p>}</details>
  </li>)}</ol>
 </div>;
}
