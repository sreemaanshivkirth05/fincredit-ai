"use client";

import { useRef, useState, type MouseEvent, type ReactNode } from "react";

/** Pointer-following light, adapted for FinCredit from 21st.dev's Spotlight pattern. */
export function SpotlightCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  const card = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 50, y: 50 });
  function follow(event: MouseEvent<HTMLDivElement>) {
    const bounds = card.current?.getBoundingClientRect();
    if (!bounds) return;
    setPosition({ x: ((event.clientX - bounds.left) / bounds.width) * 100, y: ((event.clientY - bounds.top) / bounds.height) * 100 });
  }
  return (
    <div ref={card} onMouseMove={follow} className={`fc-spotlight ${className}`}
      style={{ "--spot-x": `${position.x}%`, "--spot-y": `${position.y}%` } as React.CSSProperties}>
      {children}
    </div>
  );
}
