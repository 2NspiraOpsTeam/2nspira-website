"use client";

import { useState, useSyncExternalStore } from "react";
import { ArrowUpRight, Globe2, PanelsTopLeft, Workflow, ArrowRight, Check } from "lucide-react";
import Link from "next/link";
import styles from "./WebsiteJourney.module.css";

const subscribeReady = () => () => {};
const stages = [
  { title: "Make an impression", label: "Your website", Icon: Globe2, heading: "A first visit that makes sense.", text: "Help people understand your business, find what matters, and feel confident taking the next step.", href: "#professional-websites", action: "Explore professional websites", steps: ["Your story", "Useful information", "A clear next step"], note: "A focused business website can be the entire project." },
  { title: "Make it useful", label: "Optional customer platform", Icon: PanelsTopLeft, heading: "A place to do more.", text: "When your customers need it, connect the website to purposeful self-service: requests, records, bookings or a secure workspace.", href: "/custom-software-development", action: "Explore custom software", steps: ["Customer request", "A shared record", "Visible progress"], note: "Customer portals and advanced software are separate, optional services." },
  { title: "Make it connected", label: "Optional workflow", Icon: Workflow, heading: "The next step, behind the scenes.", text: "Connect forms, business tools and follow-up so your team knows what comes next and who owns it.", href: "/automation-systems-optimization", action: "Explore integrations", steps: ["Website enquiry", "The right person", "Thoughtful follow-up"], note: "Integrations are scoped around your existing tools and responsibilities." },
];

export default function WebsiteJourney() {
  const [selected, setSelected] = useState(0);
  const ready = useSyncExternalStore(subscribeReady, () => true, () => false);
  const stage = stages[selected];
  return <section id="connected-journey" className={styles.section} aria-labelledby="connected-journey-heading">
    <div className={styles.heading}><p>Designed around the next step</p><h2 id="connected-journey-heading">A website is a beginning.<br/><span>Choose where it goes.</span></h2><p>Explore a focused website—or the connections your business might need next.</p></div>
    <div className={styles.layout}>
      <div className={styles.choices} role="group" aria-label="Explore a website journey">{stages.map(({title,label,Icon},i)=><button type="button" key={title} disabled={!ready} aria-pressed={selected===i} aria-controls="website-journey-detail" onClick={()=>setSelected(i)}><span className={styles.number}>0{i+1}</span><span><small>{label}</small><strong>{title}</strong></span><Icon size={23} strokeWidth={1.5} aria-hidden="true"/></button>)}</div>
      <div className={styles.canvas} data-step={selected}>
        <div className={styles.diagram} aria-hidden="true"><div className={styles.ring}/><div className={styles.diagramTop}><span>2N / THE EXPERIENCE</span><span>Illustrative journey</span></div><div className={styles.flow}>{stage.steps.map((text,i)=><div key={i} className={styles.flowStep}><span className={styles.flowIcon}>{i===2?<Check size={22}/>:i===0?<Globe2 size={22}/>:<PanelsTopLeft size={22}/>}</span><span>{text}</span>{i<2&&<ArrowRight className={styles.connector} size={17}/>}</div>)}</div><span className={styles.flowFoot}>People at the center. Purpose in every connection.</span></div>
        <div id="website-journey-detail" className={styles.detail} aria-live="polite"><p>{stage.label}</p><h3>{stage.heading}</h3><p>{stage.text}</p><Link href={stage.href}>{stage.action}<ArrowUpRight size={17} aria-hidden="true"/></Link><p className={styles.note}>{stage.note}</p></div>
      </div>
    </div>
  </section>;
}
