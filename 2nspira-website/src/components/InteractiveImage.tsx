"use client";
import Image, { type ImageProps } from "next/image";
import { useId, useRef, useState } from "react";
import styles from "./InteractiveImage.module.css";

/** Image inspection is separate from project navigation; no new rendering library. */
export default function InteractiveImage(props: ImageProps) {
  const dialogId = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [angle, setAngle] = useState(0);
  const [zoom, setZoom] = useState(1);
  const reset = () => { setAngle(0); setZoom(1); };
  return <>
    <button ref={trigger} {...{commandfor:dialogId,command:"show-modal"}} type="button" className={styles.preview} aria-label={`Explore image: ${props.alt}`} aria-haspopup="dialog" onPointerMove={event => {
      if (event.pointerType !== "mouse") return;
      const box = event.currentTarget.getBoundingClientRect();
      event.currentTarget.style.setProperty("--image-rx", `${(0.5 - (event.clientY-box.top)/box.height)*12}deg`);
      event.currentTarget.style.setProperty("--image-ry", `${((event.clientX-box.left)/box.width-0.5)*16}deg`);
    }} onPointerLeave={event => {event.currentTarget.style.removeProperty("--image-rx");event.currentTarget.style.removeProperty("--image-ry");}} onClick={() => {reset();if(!dialog.current?.open) dialog.current?.showModal();}}>
      <Image {...props} alt={props.alt} /><span className={styles.hint} aria-hidden="true">↗ Explore in 3D</span>
    </button>
    <dialog id={dialogId} ref={dialog} className={styles.dialog} aria-label={`Image explorer: ${props.alt}`} onClose={() => {reset();trigger.current?.focus();}} onClick={event => {if(event.target === event.currentTarget) dialog.current?.close();}}>
      <div className={styles.toolbar}><span>IMAGE EXPLORER</span><button {...{commandfor:dialogId,command:"close"}} type="button" autoFocus onClick={() => dialog.current?.close()}>Close ✕</button></div>
      <div className={styles.stage}><div className={styles.plane} style={{rotate:`y ${angle}deg`,scale:zoom}}><Image {...props} alt={props.alt} priority={false} loading="lazy" className={styles.fullImage} sizes="90vw" /></div></div>
      <p className={styles.caption}>{props.alt}</p>
      <div className={styles.controls}><label>Rotate <input type="range" min="-35" max="35" value={angle} onChange={e => setAngle(Number(e.target.value))} /></label><label>Zoom <input type="range" min="1" max="2" step="0.05" value={zoom} onChange={e => setZoom(Number(e.target.value))} /></label><button type="button" onClick={reset}>Reset view</button></div>
    </dialog>
  </>;
}
