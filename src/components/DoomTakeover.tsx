import React, { useEffect, useMemo, useRef, useState } from "react";
import { gsap, prefersReducedMotion } from "../lib/motion";
import { applyTheme, onThemeRequest, type Theme } from "../lib/theme";
import { pick, restoreLines, takeoverLines } from "../doom";

/** Jagged cracks running out from the centre, in a 1000×1000 box. */
const makeCracks = (count: number) => {
  const paths: string[] = [];
  for (let i = 0; i < count; i++) {
    const base = (i / count) * Math.PI * 2 + Math.random() * 0.4;
    let x = 500, y = 500, a = base;
    let d = `M${x} ${y}`;
    const steps = 9 + Math.floor(Math.random() * 5);
    for (let s = 0; s < steps; s++) {
      a = base + (Math.random() - 0.5) * 0.9;
      const len = 40 + Math.random() * 60;
      x += Math.cos(a) * len;
      y += Math.sin(a) * len;
      d += ` L${x.toFixed(1)} ${y.toFixed(1)}`;
      // occasional short branch
      if (Math.random() < 0.25) {
        const b = a + (Math.random() < 0.5 ? -1 : 1) * (0.6 + Math.random() * 0.5);
        const bl = 30 + Math.random() * 50;
        paths.push(`M${x.toFixed(1)} ${y.toFixed(1)} L${(x + Math.cos(b) * bl).toFixed(1)} ${(y + Math.sin(b) * bl).toFixed(1)}`);
      }
    }
    paths.unshift(d);
  }
  return paths;
};

const COPY: Record<Theme, { kicker: string; title: string }> = {
  doom: {
    kicker: "Doomsday protocol · initiated",
    title: "God Emperor Doom has arrived.",
  },
  inferno: {
    kicker: "Doomsday protocol · revoked",
    title: "The fire returns.",
  },
};

/** Full-screen takeover that plays whenever the theme is switched from the nav. */
const DoomTakeover: React.FC = () => {
  const root = useRef<HTMLDivElement>(null);
  const busy = useRef(false);
  const [target, setTarget] = useState<Theme | null>(null);
  const cracks = useMemo(() => makeCracks(11), [target]);
  const sub = useMemo(() => (target === "doom" ? pick(takeoverLines) : pick(restoreLines)), [target]);

  useEffect(
    () =>
      onThemeRequest((t) => {
        if (busy.current) return;
        if (prefersReducedMotion()) return applyTheme(t);
        busy.current = true;
        setTarget(t);
      }),
    []
  );

  useEffect(() => {
    const el = root.current;
    if (!el || !target) return;
    const ctx = gsap.context(() => {
      gsap
        .timeline({
          onComplete: () => {
            busy.current = false;
            setTarget(null);
          },
        })
        .fromTo(el, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.35, ease: "power2.out" })
        .fromTo(".dt-crack", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.95, stagger: 0.025, ease: "power2.in" }, 0.15)
        .fromTo(".dt-line > span", { yPercent: 110 }, { yPercent: 0, duration: 0.8, stagger: 0.09, ease: "expo.out" }, 0.3)
        .to(".dt-cracks", { scale: 1.08, duration: 1.4, ease: "power1.in" }, 0.2)
        .fromTo(".dt-flash", { opacity: 0 }, { opacity: 1, duration: 0.45, ease: "power2.in" }, 1.75)
        .call(() => applyTheme(target))
        .to(el, { autoAlpha: 0, duration: 0.8, ease: "power2.out" }, "+=0.35");
    }, el);
    return () => ctx.revert();
  }, [target]);

  if (!target) return null;
  const copy = COPY[target];
  return (
    <div ref={root} className={`doom-takeover dt--${target}`} role="status" aria-live="assertive">
      <svg className="dt-cracks" viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        {cracks.map((d, i) => (
          <path key={i} className="dt-crack" d={d} pathLength={1} strokeDasharray="1" />
        ))}
      </svg>
      <div className="dt-copy">
        <p className="dt-line dt-kicker"><span>{copy.kicker}</span></p>
        <p className="dt-line dt-title"><span>{copy.title}</span></p>
        <p className="dt-line dt-sub"><span>{sub}</span></p>
      </div>
      <div className="dt-flash" aria-hidden="true" />
    </div>
  );
};

export default DoomTakeover;
