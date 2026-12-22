import React, { useEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "../lib/motion";
import { stats, industries } from "../data";
import DoomText from "./DoomText";

/**
 * The core rises behind the headline. Below it, one dark board of numbers (a lead figure
 * plus three supporting ones) and the industries we have built for, each with a real client.
 */
const Stats: React.FC = () => {
  const root = useRef<HTMLElement>(null);
  const [lead, ...rest] = stats;

  useEffect(() => {
    const el = root.current;
    if (!el || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      // Numbers are rendered at their final value, so they read correctly even if this never runs;
      // the count-up starts from zero only once the board comes into view
      gsap.utils.toArray<HTMLElement>(".stat-num").forEach((num) => {
        const target = Number(num.dataset.target);
        const o = { v: 0 };
        gsap.to(o, {
          v: target,
          duration: 1.8,
          ease: "power3.out",
          immediateRender: false,
          scrollTrigger: { trigger: ".stats-board", start: "top 80%", once: true, onEnter: () => (num.textContent = "0") },
          onUpdate: () => (num.textContent = String(Math.round(o.v))),
        });
      });
      gsap.from(".stats-board > *, .ind", {
        y: 40,
        opacity: 0,
        duration: 1,
        stagger: 0.06,
        ease: "expo.out",
        scrollTrigger: { trigger: ".stats-board", start: "top 85%", once: true },
      });
    }, el);
    return () => ctx.revert();
  }, []);

  const Value = ({ s }: { s: (typeof stats)[number] }) => (
    <span className="stat-value">
      <span className="stat-num" data-target={s.target}>
        {s.target}
      </span>
      {s.suffix && <span className="stat-suffix">{s.suffix}</span>}
    </span>
  );

  return (
    <section
      ref={root}
      className="section stats"
      data-orb="0 0.32 0.62 0.9"
      data-orb-mobile="0 0.35 0.85 0.8"
      data-orb-ignite
      aria-label="Studio in numbers"
    >
      <div className="container">
        <h2 className="stats-kicker" data-reveal>
          <DoomText doom={<><span>Small army.</span> <em className="serif-accent">Total domination.</em></>}><span>Small team.</span>
          <em className="serif-accent">Serious output.</em></DoomText>
        </h2>

        <div className="stats-board">
          <div className="stat-lead">
            <Value s={lead} />
            <span className="stat-label">{lead.label}</span>
            <span className="stat-note">{lead.note}</span>
          </div>
          <ul className="stat-list">
            {rest.map((s) => (
              <li className="stat" key={s.label}>
                <Value s={s} />
                <span className="stat-text">
                  <span className="stat-label">{s.label}</span>
                  <span className="stat-note">{s.note}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="inds">
          <div className="inds-head">
            <h3>Industries we have worked with</h3>
            <span>Each with a real client of ours</span>
          </div>
          <ul className="inds-grid">
            {industries.map((d, i) => (
              <li className="ind" key={d.name}>
                <span className="ind-num">{String(i + 1).padStart(2, "0")}</span>
                <span className="ind-name">{d.name}</span>
                <span className="ind-client">{d.client}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Stats;
