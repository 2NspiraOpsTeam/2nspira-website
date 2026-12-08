"use client";

import { useRef, useState, useSyncExternalStore, type PointerEvent } from "react";
import styles from "./ExploreDimensions.module.css";

const experiences = {
  services: {
    eyebrow: "THREE CAPABILITIES. ONE CONNECTED PICTURE.", title: "See how the pieces come together.", intro: "Start with the experience people see. Connect the work behind it. Equip your team for what comes next.", kind: "architecture",
    items: [
      ["Websites", "Your front door", "Make it easier for people to understand your offer, find what they need, and take the next step.", "/websites", "Explore websites"],
      ["Custom software", "The work behind it", "Connect information, simplify handoffs, and build the tools that fit how your organization actually works.", "/custom-software-development", "Explore custom software"],
      ["AI enablement", "Your next capability", "Give people practical ways to use AI, with thoughtful training, clear responsibilities, and appropriate guardrails.", "/ai-enablement", "Explore AI enablement"],
    ],
  },
  about: {
    eyebrow: "PEOPLE AT THE CENTER", title: "A different perspective changes everything.", intro: "Explore the three principles that connect our thinking to the way we work with you.", kind: "compass",
    items: [
      ["Listen", "Start with people", "Your goals, constraints, and everyday experience shape the direction. Technology comes after understanding.", "#our-story-heading", "Discover our story"],
      ["Make", "Turn clarity into action", "Ideas matter when they become useful. We connect strategic thinking to hands-on implementation.", "#partnership-heading", "Explore our approach"],
      ["Care", "Keep purpose in view", "A useful solution should feel right for the people using it, the organization investing in it, and the mission it serves.", "#framework-heading", "Explore our framework"],
    ],
  },
  resources: {
    eyebrow: "A SMALL EXPLORATION. A CLEARER DIRECTION.", title: "Turn curiosity into a useful next step.", intro: "Find your starting point, reflect on what you learn, and bring a better question to your next conversation.", kind: "pathway",
    items: [
      ["Discover", "Understand your strengths", "Explore how you contribute, collaborate, and find work that energizes you.", "/resources/strength-profile", "Explore the Strength Profile"],
      ["Assess", "Consider AI readiness", "Look beyond tools to the foundations, people, and practices behind responsible adoption.", "/resources/ai-readiness-scorecard", "Explore the AI Scorecard"],
      ["Apply", "Make the insight practical", "Use your reflections to guide a coaching conversation, team discussion, or focused planning session.", "/contact", "Talk through your next steps"],
    ],
  },
  strength: {
    eyebrow: "YOUR CONTRIBUTION, IN PERSPECTIVE", title: "Your strengths are more than a label.", intro: "Explore three ways to bring your profile into everyday work. These are reflection prompts, not assessment results.", kind: "compass",
    items: [
      ["Energy", "Notice what energizes you", "Which tasks invite your best thinking? Look for the moments when effort feels purposeful and your contribution comes naturally.", "https://strength.2nspira.com/", "Explore your profile"],
      ["Connection", "Understand how you collaborate", "Consider the contribution you bring to a team—and what complementary strengths help you do your best work.", "https://strength.2nspira.com/", "Take the Strength Profile"],
      ["Direction", "Shape your next conversation", "Bring your reflections to role-fit discussions, coaching, or professional development. A profile is a starting point, not a fixed identity.", "/contact", "Talk about your next step"],
    ],
  },
  readiness: {
    eyebrow: "READINESS IS A CONNECTED SYSTEM", title: "Look beneath the surface of AI adoption.", intro: "Explore the foundations before you assess. This illustration is not a score or a prediction of your results.", kind: "signal",
    items: [
      ["Direction", "Start with purpose", "Connect AI opportunities to a real organizational priority rather than a tool in search of a problem.", "https://scorecard.2nspira.com/", "Start your assessment"],
      ["Foundations", "Consider the whole system", "People, data, technology, governance, and trust all influence what your organization can responsibly put into practice.", "https://scorecard.2nspira.com/#methodology", "Explore the methodology"],
      ["Action", "Find a considered next step", "Use the assessment to inform priorities and conversations. The result supports planning; it does not replace professional judgment.", "https://scorecard.2nspira.com/", "Explore your readiness"],
    ],
  },
  audiences: {
    eyebrow: "DIFFERENT WORLDS. SHARED POSSIBILITIES.", title: "Find the connections in your everyday work.", intro: "Every organization is different. Explore three common starting points, then find the context that fits yours.", kind: "network",
    items: [
      ["People", "Make the experience easier", "Help customers, residents, learners, or colleagues find information and access the services they need.", "#industries", "Find your organization"],
      ["Operations", "Connect the moving parts", "Look at where information gets re-entered, handoffs slow down, or teams rely on disconnected workarounds.", "/demos", "Explore connected workflows"],
      ["Possibility", "Build on your context", "Start with your organization's priorities and constraints, then consider practical improvements that fit.", "/contact", "Discuss your priorities"],
    ],
  },
  careers: {
    eyebrow: "YOUR EXPERTISE. A SHARED PURPOSE.", title: "Imagine the contribution you could make.", intro: "Explore how different strengths connect to the work. These are areas of contribution, not a promise of an open position.", kind: "pathway",
    items: [
      ["Think", "Bring a fresh perspective", "Translate organizational challenges into clearer questions, thoughtful design, and practical direction.", "#opportunities-heading", "Explore current opportunities"],
      ["Build", "Make useful things happen", "Connect your craft to real needs through software, digital experiences, systems, and responsible AI.", "#opportunities-heading", "See current openings"],
      ["Grow", "Learn alongside others", "Contribute specialist expertise, share what you learn, and explore where collaboration might fit.", "#network-heading", "Explore the talent network"],
    ],
  },
};

export type DimensionExperience = keyof typeof experiences;
const subscribeReady = () => () => {};

export default function ExploreDimensions({ experience }: { experience: DimensionExperience }) {
  const data = experiences[experience];
  const [active, setActive] = useState(0);
  const [spread, setSpread] = useState(false);
  const ready = useSyncExternalStore(subscribeReady, () => true, () => false);
  const scene = useRef<HTMLDivElement>(null);
  const reset = () => { scene.current?.style.removeProperty("--scene-x"); scene.current?.style.removeProperty("--scene-y"); };
  const move = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || !matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    scene.current?.style.setProperty("--scene-x", `${(event.clientX - rect.left) / rect.width * 8 - 4}deg`);
    scene.current?.style.setProperty("--scene-y", `${4 - (event.clientY - rect.top) / rect.height * 8}deg`);
  };
  return <section className={styles.experience} data-explore-dimensions={experience} data-kind={data.kind} data-active={active} data-spread={spread} aria-labelledby={`${experience}-dimensions-title`}>
    <div className={styles.heading}><p className={styles.eyebrow}>{data.eyebrow}</p><h2 id={`${experience}-dimensions-title`}>{data.title}</h2><p>{data.intro}</p></div>
    <div className={styles.body}>
      <div className={styles.visual} onPointerMove={move} onPointerLeave={reset}>
        <div className={styles.grid} aria-hidden="true" />
        <div className={styles.scene} ref={scene} aria-hidden="true">
          <div className={styles.orbit} /><div className={styles.orbitTwo} />
          <div className={styles.core}><span>2N</span><small>{experience === "strength" ? "YOUR POTENTIAL" : "POSSIBILITY"}</small></div>
          {data.items.map((item, i) => <div key={item[0]} className={styles.plane} data-plane={i} data-selected={active === i}>
            <span className={styles.index}>0{i + 1} <span>↗</span></span><strong>{item[0]}</strong><span className={styles.miniLines}><i /><i /><i /></span><span className={styles.planeFooter}>{item[1]}</span>
          </div>)}
          <span className={styles.axis}>PERSPECTIVE / POSSIBILITY / PROGRESS</span>
        </div>
        <div className={styles.visualFooter}><span>Explore a different perspective</span><button hidden={!ready} type="button" aria-pressed={spread} onClick={() => setSpread(value => !value)}>{spread ? "Layer the view" : "Expand the view"}<span aria-hidden="true"> ◇</span></button></div>
      </div>
      <div className={styles.explorers}>
        <p className={styles.instruction}>Choose a perspective to explore</p>
        {data.items.map((item, i) => <details key={item[0]} className={styles.detail} onToggle={event => { if (event.currentTarget.open) setActive(i); }}>
          <summary><span className={styles.number}>0{i + 1}</span><span><small>{item[0]}</small><strong>{item[1]}</strong></span><span className={styles.plus} aria-hidden="true">+</span></summary>
          <div className={styles.detailBody}><p>{item[2]}</p><a href={item[3]}>{item[4]} <span aria-hidden="true">↗</span></a></div>
        </details>)}
      </div>
    </div>
  </section>;
}
