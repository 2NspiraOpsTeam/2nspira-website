"use client";
import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import styles from "./NextChapter.module.css";

const collections = {
  services: { title: "Turn an idea into the next useful step.", items: [["Explore the possibilities", "Services shaped around your business.", "/services"], ["See it working", "Explore our interactive demonstrations.", "/demos"], ["Talk it through", "Start with your priorities, not a product.", "/contact"]] },
  industries: { title: "Different organizations. Connected possibilities.", items: [["Education", "Explore a connected school workspace.", "/demos/education"], ["Manufacturing", "Follow materials, production and quality.", "/demos/manufacturing"], ["Property management", "Connect office and resident workflows.", "/demos/property-management"]] },
  studio: { title: "Follow your curiosity.", items: [["Read", "Explore ideas and stories.", "/studio/read"], ["Listen", "Discover music from our studio.", "/studio/listen"], ["Watch", "Explore our visual work.", "/studio/watch"]] },
  company: { title: "People. Purpose. Practical progress.", items: [["Our approach", "Technology shaped around people.", "/about"], ["Our work", "Explore examples and engineering.", "/work"], ["Your next step", "Tell us what you want to improve.", "/contact"]] },
  resources: { title: "A clearer picture starts with a good question.", items: [["AI readiness", "Consider your next adoption conversation.", "/resources/ai-readiness-scorecard"], ["Strength profile", "Reflect on how you lead and work.", "/resources/strength-profile"], ["More perspectives", "Explore insights from 2Nspira.", "/insights"]] },
};
export default function NextChapter({ pathname, enabled }: { pathname: string; enabled: boolean }) {
  const [spread, setSpread] = useState(false);
  const ready = useSyncExternalStore(() => () => {}, () => true, () => false);
  // Existing homepage/service scenes retain their own narrative and controls.
  if (pathname === "/" || /^\/(ai-enablement|websites|technology-advisory|custom-software-development|managed-services-support|privacy-policy|terms-conditions|copyright|refund-cancellation)(\/|$)/.test(pathname)) return null;
  const group = /^\/(studio|creative-studio|shop|books|videos)/.test(pathname) ? collections.studio
    : /^\/(who-we-serve|demos)/.test(pathname) ? collections.industries
    : /^\/(resources|post|insights|blog)/.test(pathname) ? collections.resources
    : /^\/(about|our-story|team-delivery|careers|contact)/.test(pathname) ? collections.company : collections.services;
  const items = group.items.filter(item => item[2] !== pathname);
  return <section className={styles.chapter} data-tone={group === collections.studio ? "creative" : group === collections.industries ? "connected" : "clarity"} data-enabled={enabled} data-spread={spread || !enabled} aria-label="Keep exploring 2Nspira">
    <div className={styles.heading}><div><p>KEEP EXPLORING</p><h2>{group.title}</h2></div><button hidden={!ready || !enabled} type="button" aria-pressed={spread} onClick={() => setSpread(!spread)}>{spread ? "Show layered view" : "Spread the cards"}<span aria-hidden="true"> ↗</span></button></div>
    <div className={styles.cards}>{items.map(([title, text, href], i) => <Link key={href} href={href} className={styles.card}><span className={styles.number} aria-hidden="true">0{i + 1}</span><h3>{title}</h3><p>{text}</p><span className={styles.arrow} aria-hidden="true">↗</span></Link>)}</div>
  </section>;
}
