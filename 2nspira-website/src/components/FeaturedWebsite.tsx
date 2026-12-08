"use client";

import {useEffect, useState} from 'react';
import Image from '@/components/InteractiveImage';
import styles from '@/app/homepage.module.css';

type Project = {name:string;url:string;image:string;alt:string;status:string};
const storageKey = '2nspira:last-featured-website';

/** Only the selected public project ID is stored; no visitor identity or tracking. */
export default function FeaturedWebsite({projects}:{projects:Project[]}) {
  const [selected, setSelected] = useState(0);
  useEffect(() => {
    if (projects.length < 2) return;
    let previous:number|null = null;
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved !== null && /^\d+$/.test(saved)) previous = Number(saved);
    } catch { /* Browsers without storage still get a random project. */ }
    const next = previous !== null && previous < projects.length ? (previous + 1) % projects.length : Math.floor(Math.random() * projects.length);
    let active = true;
    const image = new window.Image();
    image.src = projects[next].image;
    image.decode().then(() => {
      if (!active) return;
      setSelected(next);
      try {localStorage.setItem(storageKey, String(next));} catch { /* Selection remains usable without storage. */ }
    }).catch(() => { /* Keep the already-rendered project if another image is unavailable. */ });
    return () => {active = false;};
  }, [projects]);
  const project = projects[selected];
  return <div className={styles.heroProject} data-featured-project={project.name}>
    <div className={styles.browserBar}><span aria-hidden="true">● ● ●</span><span>{new URL(project.url).hostname.replace(/^www\./, '')}</span></div>
    <div className={styles.deviceStage} data-featured="true"><span className={styles.deviceLabel}>Real businesses.<br />Distinct experiences.</span><Image src={project.image} alt={project.alt} width={1008} height={700} priority unoptimized sizes="(max-width: 760px) calc(100vw - 64px), (max-width: 1100px) 45vw, 600px" /></div>
    <a href={project.url} className={styles.projectCaption}><span>{project.name}<br /><small>{project.status}</small></span><span aria-hidden="true">↗</span></a>
  </div>;
}
