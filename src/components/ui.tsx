import React, { useEffect, useRef } from "react";
import { gsap, isTouch } from "../lib/motion";

/**
 * The Infernos "IN" mark, traced from the brand logo (same shapes and proportions).
 * The logo's near-black parts are drawn in the text colour so the mark reads on the dark site.
 */
export const LogoMark: React.FC<{ size?: number; className?: string }> = ({ size = 28, className }) => (
  <svg className={className} width={size} height={size} viewBox="475 49 1050 1050" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="lm-bar" gradientUnits="userSpaceOnUse" x1="0" y1="189" x2="0" y2="982">
        <stop offset="0" stopColor="currentColor" />
        <stop offset="1" stopColor="currentColor" stopOpacity="0.72" />
      </linearGradient>
      <linearGradient id="lm-top" gradientUnits="userSpaceOnUse" x1="0" y1="49" x2="0" y2="524">
        <stop offset="0" stopColor="#5a1a12" />
        <stop offset="0.55" stopColor="#a02a14" />
        <stop offset="1" stopColor="#d4491f" />
      </linearGradient>
      <linearGradient id="lm-ember" gradientUnits="userSpaceOnUse" x1="0" y1="221" x2="0" y2="930">
        <stop offset="0" stopColor="#ff7a2c" />
        <stop offset="0.35" stopColor="#f76220" />
        <stop offset="0.7" stopColor="#cf3e19" />
        <stop offset="1" stopColor="#8f1a0d" />
      </linearGradient>
      <linearGradient id="lm-stem" gradientUnits="userSpaceOnUse" x1="0" y1="623" x2="0" y2="1098">
        <stop offset="0" stopColor="#8a2414" />
        <stop offset="0.4" stopColor="currentColor" stopOpacity="0.8" />
        <stop offset="1" stopColor="currentColor" stopOpacity="0.72" />
      </linearGradient>
      <linearGradient id="lm-shade" gradientUnits="userSpaceOnUse" x1="1006" y1="696" x2="960" y2="742">
        <stop offset="0" stopColor="#000" stopOpacity="0.55" />
        <stop offset="1" stopColor="#000" stopOpacity="0" />
      </linearGradient>
    </defs>
    <path d="M692 189 L838 302 L838 982 L692 869 Z" fill="url(#lm-bar)" />
    <path d="M973 49 L1133 187 L1133 524 L973 374 Z" fill="url(#lm-top)" />
    <path d="M933 623 L1080 770 L1080 1004 L984 1097 L933 1046 Z" fill="url(#lm-stem)" />
    <path d="M933 623 L1080 770 L1080 830 L933 690 Z" fill="url(#lm-shade)" />
    <path d="M933 398 L1192 640 L1193 221 L1307 320 L1307 868 L1241 930 L933 623 Z" fill="url(#lm-ember)" />
  </svg>
);

/** Pulls its child toward the pointer while hovered. */
export const Magnetic: React.FC<{ children: React.ReactElement; strength?: number }> = ({ children, strength = 0.35 }) => {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || isTouch()) return;
    const xTo = gsap.quickTo(el, "x", { duration: 0.6, ease: "elastic.out(1, 0.4)" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.6, ease: "elastic.out(1, 0.4)" });
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      xTo((e.clientX - (r.left + r.width / 2)) * strength);
      yTo((e.clientY - (r.top + r.height / 2)) * strength);
    };
    const leave = () => {
      xTo(0);
      yTo(0);
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, [strength]);
  return (
    <span ref={ref} className="magnetic">
      {children}
    </span>
  );
};

/** Pill button whose label rolls to a duplicate on hover, with an ember fill rising from below. */
export const RollButton: React.FC<{
  children: string;
  onClick?: () => void;
  href?: string;
  variant?: "solid" | "ghost";
  type?: "button" | "submit";
  disabled?: boolean;
  arrow?: boolean;
  className?: string;
}> = ({ children, onClick, href, variant = "solid", type = "button", disabled, arrow = true, className }) => {
  const inner = (
    <>
      <span className="rb-fill" />
      <span className="rb-label">
        <span className="rb-text">
          <span className="rb-roll" data-text={children}>
            {children}
          </span>
        </span>
        {arrow && (
          <span className="rb-arrow" aria-hidden="true">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M2 12L12 2M12 2H4M12 2V10" stroke="currentColor" strokeWidth="1.6" />
            </svg>
          </span>
        )}
      </span>
    </>
  );
  const cls = `roll-btn roll-btn--${variant} ${className ?? ""}`;
  return (
    <Magnetic strength={0.25}>
      {href ? (
        <a className={cls} href={href} target="_blank" rel="noopener noreferrer">
          {inner}
        </a>
      ) : (
        <button className={cls} type={type} onClick={onClick} disabled={disabled}>
          {inner}
        </button>
      )}
    </Magnetic>
  );
};

/** Small mono label with a pulsing ember dot, used above section headings. */
export const Eyebrow: React.FC<{ children: React.ReactNode; index?: string; as?: "div" | "h2" }> = ({
  children,
  index,
  as: Tag = "div",
}) => (
  <Tag className="eyebrow" data-reveal>
    {index && (
      <span className="eyebrow-index" aria-hidden="true">
        {index}
      </span>
    )}
    <span className="eyebrow-dot" />
    <span>{children}</span>
  </Tag>
);
