import React, { useEffect, useRef, useState } from "react";
import { gsap, prefersReducedMotion, scrollToId, scrollToY } from "../lib/motion";
import { projects, Project } from "../data";
import { Eyebrow } from "./ui";
import DoomText from "./DoomText";

const ProjectCard: React.FC<{ project: Project; index: number }> = ({ project, index }) => (
  <a
    className="proj"
    href={project.link}
    target="_blank"
    rel="noopener noreferrer"
    data-cursor="Visit"
    aria-label={`${project.title} — open live site`}
  >
    <div className="proj-media">
      <img
        className="proj-img"
        src={project.cover}
        alt={`${project.title}: ${project.category} project by Infernos`}
        width={1600}
        height={1000}
        loading={index < 3 ? "eager" : "lazy"}
        decoding="async"
      />
      {project.tag && <span className="proj-tag">{project.tag}</span>}
      <span className="proj-cta" aria-hidden="true">
        Visit site ↗
      </span>
    </div>
    <div className="proj-row">
      <span className="proj-idx">{String(index + 1).padStart(2, "0")}</span>
      <h3 className="proj-title">{project.title}</h3>
      <span className="proj-arrow" aria-hidden="true">
        ↗
      </span>
    </div>
    <p className="proj-desc">{project.desc}</p>
    <div className="proj-meta">
      <span>{project.category}</span>
      <span>{project.domain}</span>
      <span>{project.year}</span>
    </div>
  </a>
);

/**
 * Pinned horizontal reel of screenshot collages: scrolling down slides the
 * row sideways, and each cover swings in from the right like a turning page.
 */
const Work: React.FC = () => {
  const root = useRef<HTMLElement>(null);
  const [current, setCurrent] = useState(1);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const track = el.querySelector<HTMLElement>(".work-track")!;
    const pin = el.querySelector<HTMLElement>(".work-pin")!;
    const distance = () => track.scrollWidth - window.innerWidth;
    let tween: gsap.core.Tween | undefined;

    const ctx = gsap.context(() => {
      tween = gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: ".work-pin",
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          anticipatePin: 1,
          scrub: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            gsap.set(".work-progress-fill", { scaleX: self.progress });
            setCurrent(Math.min(projects.length, Math.floor(self.progress * projects.length) + 1));
          },
        },
      });

      if (prefersReducedMotion()) return;
      gsap.utils.toArray<HTMLElement>(".proj").forEach((card) => {
        // Swing in from the right edge, hinged on the card's left side
        gsap.fromTo(
          card.querySelector(".proj-media"),
          { rotateY: -32, scale: 0.92, opacity: 0.35 },
          {
            rotateY: 0,
            scale: 1,
            opacity: 1,
            ease: "none",
            scrollTrigger: { trigger: card, containerAnimation: tween, start: "left right", end: "left 55%", scrub: true },
          }
        );
        // The collage drifts against its frame as the row moves
        gsap.fromTo(
          card.querySelector(".proj-img"),
          { xPercent: -4 },
          {
            xPercent: 4,
            ease: "none",
            scrollTrigger: { trigger: card, containerAnimation: tween, start: "left right", end: "right left", scrub: true },
          }
        );
      });
    }, el);

    // Keyboard: the row only moves with vertical scroll, so tabbing to an
    // off-screen card scrolls the page to the point in the pin that shows it
    const onFocus = (e: FocusEvent) => {
      const item = (e.target as HTMLElement).closest<HTMLElement>(".proj, .work-end");
      const st = tween?.scrollTrigger;
      pin.scrollLeft = 0; // the browser may try to scroll the overflow:hidden pin itself
      if (!item || !st) return;
      const gutter = parseFloat(getComputedStyle(track).paddingLeft) || 0;
      const progress = gsap.utils.clamp(0, 1, (item.offsetLeft - gutter) / distance());
      scrollToY(st.start + progress * (st.end - st.start));
    };
    track.addEventListener("focusin", onFocus);

    return () => {
      track.removeEventListener("focusin", onFocus);
      ctx.revert();
    };
  }, []);

  return (
    <section id="work" ref={root} className="work" data-orb="-1.02 -0.05 0.55 0.45" data-orb-mobile="-1.15 0.55 0.35 0.3">
      <div className="work-pin">
        <div className="container work-head">
          <div>
            <Eyebrow index="(02)">Selected work</Eyebrow>
            <h2 className="display-lg" data-split>
              <DoomText doom={<>Conquered &amp; ruling <em className="serif-accent">in production</em></>}>Shipped &amp; running <em className="serif-accent">in production</em></DoomText>
            </h2>
          </div>
          <div className="work-counter" aria-hidden="true">
            <span className="work-counter-num">{String(current).padStart(2, "0")}</span>
            <span className="work-counter-total">/ {String(projects.length).padStart(2, "0")}</span>
          </div>
        </div>

        <div className="work-track">
          {projects.map((p, i) => (
            <ProjectCard key={p.title} project={p} index={i} />
          ))}
          <div className="work-end">
            <p>Your product could be next.</p>
            <a
              href="#contact"
              className="work-end-link"
              data-cursor="Talk"
              onClick={(e) => {
                e.preventDefault();
                scrollToId("contact");
              }}
            >
              Start a project ↗
            </a>
          </div>
        </div>

        <div className="container work-foot">
          <div className="work-progress">
            <div className="work-progress-fill" />
          </div>
          <span className="work-hint">Keep scrolling →</span>
        </div>
      </div>
    </section>
  );
};

export default Work;
