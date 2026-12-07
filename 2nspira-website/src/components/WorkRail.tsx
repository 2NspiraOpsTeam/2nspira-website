"use client";

import {Children, useEffect, useRef, useState, type ReactNode} from 'react';
import styles from './WorkRail.module.css';

export default function WorkRail({children}:{children:ReactNode}) {
  const rail = useRef<HTMLDivElement>(null);
  const current = useRef(0);
  const count = Children.count(children);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [visible, setVisible] = useState(false);
  const [motionAllowed, setMotionAllowed] = useState(false);

  useEffect(() => {
    const r = rail.current;
    if (!r) return;
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    const main = r.closest('main');
    const update = () => setMotionAllowed(!preference.matches && main?.dataset.effects === 'enabled');
    update();
    preference.addEventListener('change', update);
    const mutations = new MutationObserver(update);
    if (main) mutations.observe(main, {attributes:true, attributeFilter:['data-effects']});
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {threshold:0.3});
    observer.observe(r);
    return () => {preference.removeEventListener('change', update); mutations.disconnect(); observer.disconnect();};
  }, []);

  const go = (next:number, manual = true) => {
    const r = rail.current;
    if (!r || count < 1) return;
    if (manual) setPlaying(false);
    const target = (next + count) % count;
    const card = r.children[target] as HTMLElement | undefined;
    if (!card) return;
    r.scrollTo({left:card.offsetLeft - (r.firstElementChild as HTMLElement).offsetLeft, behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
    current.current = target;
    setIndex(target);
  };

  useEffect(() => {
    if (!playing || !motionAllowed || hovered || !visible || count < 2) return;
    const timer = setInterval(() => {
      const r = rail.current;
      if (!r || document.hidden || document.querySelector('dialog[open]') || r.contains(document.activeElement)) return;
      const next = (current.current + 1) % count;
      const card = r.children[next] as HTMLElement;
      r.scrollTo({left:card.offsetLeft - (r.firstElementChild as HTMLElement).offsetLeft, behavior:'smooth'});
      current.current = next;
      setIndex(next);
    }, 4500);
    return () => clearInterval(timer);
  }, [playing, motionAllowed, hovered, visible, count]);

  return <div className={styles.wrap} onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
    <div className={styles.controls}>
      <p>Explore the live websites. Swipe, use the arrows, or open an image.</p>
      <div>
        <button type="button" className={styles.play} aria-label={playing?'Pause project carousel':'Play project carousel'} aria-pressed={!playing} disabled={!motionAllowed} onClick={() => setPlaying(value => !value)}>{playing?'Ⅱ':'▶'}</button>
        <button type="button" aria-label="Previous project" onClick={() => go(current.current - 1)}>←</button>
        <span aria-live={playing?'off':'polite'}>{index+1} / {count}</span>
        <button type="button" aria-label="Next project" onClick={() => go(current.current + 1)}>→</button>
      </div>
    </div>
    <div className={styles.rail} ref={rail} role="region" aria-roledescription="carousel" aria-label="Selected website projects" tabIndex={0}
      onFocusCapture={() => setPlaying(false)} onPointerDown={() => setPlaying(false)}
      onScroll={() => {
        const r = rail.current;
        if (!r || !r.firstElementChild) return;
        const cards = [...r.children] as HTMLElement[];
        const first = cards[0].offsetLeft;
        const next = cards.reduce((best, card, i) => Math.abs(card.offsetLeft-first-r.scrollLeft) < Math.abs(cards[best].offsetLeft-first-r.scrollLeft)?i:best, 0);
        current.current = next;
        setIndex(next);
      }}>{children}</div>
  </div>;
}
