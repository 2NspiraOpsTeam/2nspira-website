"use client";
import { type ReactNode, type PointerEvent } from "react";
import styles from "./ai-team.module.css";
export default function DepthSurface({ children, className = "" }: { children: ReactNode; className?: string }) {
  function reset(event: PointerEvent<HTMLDivElement>) {
    for (const name of ["--rx", "--ry", "--glow-x", "--glow-y"]) event.currentTarget.style.removeProperty(name);
  }
  function move(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const box = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width;
    const y = (event.clientY - box.top) / box.height;
    event.currentTarget.style.setProperty("--rx", `${(0.5 - y) * 6}deg`);
    event.currentTarget.style.setProperty("--ry", `${(x - 0.5) * 8}deg`);
    event.currentTarget.style.setProperty("--glow-x", `${x * 100}%`);
    event.currentTarget.style.setProperty("--glow-y", `${y * 100}%`);
  }
  return <div className={`${styles.depthSurface} ${className}`} onPointerMove={move} onPointerLeave={reset} onPointerCancel={reset}>{children}</div>;
}
