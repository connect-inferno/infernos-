import React, { useEffect, useRef } from "react";
import { gsap } from "../lib/motion";
import { stats } from "../data";

/** The core rises behind the headline; the numbers sit on dark ground below it. */
const Stats: React.FC = () => {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".stat-value-num").forEach((num) => {
        const target = Number(num.dataset.target);
        const o = { v: 0 };
        gsap.to(o, {
          v: target,
          duration: 2.2,
          ease: "power3.out",
          scrollTrigger: { trigger: num, start: "top 85%" },
          onUpdate: () => (num.textContent = String(Math.round(o.v))),
        });
      });
      gsap.from(".stat", {
        y: 70,
        opacity: 0,
        duration: 1.2,
        stagger: 0.1,
        ease: "expo.out",
        scrollTrigger: { trigger: ".stats-grid", start: "top 85%" },
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="section stats" data-orb="0 0.32 0.62 0.9" data-orb-mobile="0 0.35 0.85 0.8" data-orb-ignite aria-label="Studio in numbers">
      <div className="container">
        <h2 className="stats-kicker" data-reveal>
          <span>Small team.</span>
          <em className="serif-accent">Serious output.</em>
        </h2>
        <div className="stats-grid">
          {stats.map((s) => (
            <div className="stat" key={s.label}>
              <span className="stat-value">
                <span className="stat-value-num" data-target={s.target}>
                  0
                </span>
                <span className="stat-suffix">{s.suffix}</span>
              </span>
              <span className="stat-label">{s.label}</span>
              <span className="stat-note">{s.note}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
