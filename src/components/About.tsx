import React, { useEffect, useRef } from "react";
import { gsap } from "../lib/motion";
import { Eyebrow } from "./ui";

const MANIFESTO =
  "Infernos is an IT solutions company from Sangli. We design, engineer and ship web platforms, mobile apps and e-commerce systems — and we treat every product we touch like it's our own.";

const HOT = new Set(["design,", "engineer", "ship", "our", "own."]);

const pillars = [
  {
    title: "Our mission",
    desc: "We help businesses grow with the right software. Your customers get a better experience, and you save time and run your business stress-free.",
  },
  {
    title: "Long-term relationship",
    desc: "We don't disappear after launch. We stay with you to support, improve and grow your software as your business grows.",
  },
  {
    title: "Latest technology",
    desc: "We build with the latest technology used in the market today, so you get a fast, modern product that stands out from the rest.",
  },
];

const About: React.FC = () => {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      // Each word ignites as the paragraph scrolls through the viewport
      gsap.fromTo(
        ".mf-word",
        { opacity: 0.12 },
        {
          opacity: 1,
          stagger: 0.08,
          ease: "none",
          scrollTrigger: { trigger: ".manifesto", start: "top 80%", end: "bottom 45%", scrub: true },
        }
      );
      gsap.from(".pillar", {
        y: 60,
        opacity: 0,
        duration: 1.1,
        stagger: 0.1,
        ease: "expo.out",
        scrollTrigger: { trigger: ".pillars", start: "top 85%" },
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={root} className="section about" data-orb="0.74 -0.2 0.6 0.55" data-orb-mobile="1.15 -0.75 0.4 0.35">
      <div className="container">
        {/* The section has no display heading — the label is its h2, so the pillar h3s nest correctly */}
        <Eyebrow index="(01)" as="h2">
          Who we are
        </Eyebrow>
        <p className="manifesto">
          {MANIFESTO.split(" ").map((w, i) => (
            <span key={i} className={`mf-word ${HOT.has(w) ? "mf-hot" : ""}`}>
              {w}{" "}
            </span>
          ))}
        </p>

        <div className="pillars">
          {pillars.map((p, i) => (
            <div className="pillar" key={p.title}>
              <span className="pillar-num">0{i + 1}</span>
              <h3>{p.title}</h3>
              <p>{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
