import React, { useEffect, useRef, useState } from "react";
import { gsap, lockScroll, onScroll, scrollToId, scrollToTop, useMedia, useSiteReady } from "../lib/motion";
import { navLinks, CONTACT } from "../data";
import { LogoMark, RollButton } from "./ui";
import { useFocusTrap } from "../lib/focus";
import { getTheme, requestTheme, useTheme } from "../lib/theme";
import DoomEmperor from "./DoomEmperor";

const useLocalTime = () => {
  const fmt = () =>
    new Intl.DateTimeFormat("en-IN", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: "Asia/Kolkata" }).format(new Date());
  const [time, setTime] = useState(fmt);
  useEffect(() => {
    const id = setInterval(() => setTime(fmt()), 15000);
    return () => clearInterval(id);
  }, []);
  return time;
};

const Nav: React.FC = () => {
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const burgerRef = useRef<HTMLButtonElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);
  const time = useLocalTime();
  const doom = useTheme() === "doom";
  const ready = useSiteReady();
  const [hint, setHint] = useState(false);

  const phone = useMedia("(max-width: 560px)");
  const hintDone = useRef(false);

  // Phones only show the gem, so the emperor points it out while the visitor is at the top
  // of the page, until it is tapped. In the marble world he skips anyone who has used it before.
  useEffect(() => {
    setHint(false);
    if (!ready || !phone || hintDone.current) return;
    try {
      if (getTheme() === "doom" && localStorage.getItem("infernos-doom-used")) return;
    } catch {
      /* ignore */
    }
    const show = window.setTimeout(() => setHint(true), 1200);
    return () => window.clearTimeout(show);
  }, [ready, phone]);

  // Hide on scroll down, reveal on scroll up
  useEffect(() => {
    let last = 0;
    return onScroll((y) => {
      setScrolled(y > 40);
      if (Math.abs(y - last) < 6) return;
      setHidden(y > last && y > 240);
      last = y;
    });
  }, []);

  useEffect(() => {
    const el = menuRef.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      tl.current = gsap
        .timeline({ paused: true })
        .set(el, { visibility: "visible" })
        .fromTo(el, { clipPath: "circle(0% at 100% 0%)" }, { clipPath: "circle(150% at 100% 0%)", duration: 0.9, ease: "expo.inOut" })
        // Explicit end values so the links always land at rest, whatever is read from the DOM
        .fromTo(
          ".menu-link-inner",
          { yPercent: 120, y: 0, rotate: 4 },
          { yPercent: 0, y: 0, rotate: 0, duration: 0.9, stagger: 0.06, ease: "expo.out" },
          "-=0.45"
        )
        .fromTo(".menu-foot > *", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.05, ease: "power3.out" }, "-=0.7");
    }, el);
    return () => ctx.revert();
  }, []);

  const prevOpen = useRef(false);
  useEffect(() => {
    // Only act on real open/close changes, so mounting never unlocks scroll under the preloader
    if (prevOpen.current === open) return;
    prevOpen.current = open;
    if (!tl.current) return;
    if (open) tl.current.timeScale(1).play();
    else tl.current.timeScale(1.6).reverse();
    lockScroll(open);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  // Keyboard users stay inside the open menu (burger + links) and land back on the burger
  useFocusTrap(
    open,
    () => [burgerRef.current, menuRef.current],
    () => menuRef.current?.querySelector<HTMLElement>(".menu-link") ?? null
  );

  const toggleDoom = () => {
    hintDone.current = true;
    setHint(false);
    try {
      localStorage.setItem("infernos-doom-used", "1");
    } catch {
      /* ignore */
    }
    requestTheme(doom ? "inferno" : "doom");
  };

  const go = (id: string) => {
    setOpen(false);
    window.setTimeout(() => scrollToId(id), open ? 450 : 0);
  };

  return (
    <>
      <header className={`nav ${hidden && !open ? "nav--hidden" : ""} ${scrolled ? "nav--scrolled" : ""}`}>
        <button className="nav-logo" onClick={scrollToTop} aria-label="Infernos — back to top">
          <LogoMark size={30} />
          <span className="nav-word">INFERNOS</span>
        </button>

        <nav className="nav-links" aria-label="Primary">
          {navLinks.slice(0, 4).map((l) => (
            <button key={l.id} className="nav-link" onClick={() => go(l.id)}>
              <span data-text={l.label}>{l.label}</span>
            </button>
          ))}
        </nav>

        <div className="nav-right">
          <span className="nav-time">
            <span className="nav-time-dot" /> Sangli {time} IST
          </span>
          <span className="doom-toggle-wrap">
          <button
            className={`doom-toggle ${hint ? "doom-toggle--hint" : ""}`}
            onClick={toggleDoom}
            aria-pressed={doom}
            aria-label={doom ? "Exit Doomsday: back to the dark theme" : "Enter Doomsday: switch to the marble and gold theme"}
            data-cursor={doom ? "Restore" : "Take over"}
          >
            <span className="doom-toggle-gem" aria-hidden="true" />
            <span className="doom-toggle-label">{doom ? "Exit Doomsday" : "Enter Doomsday"}</span>
          </button>
          {hint && !open && !scrolled && (
            <span className="doom-callout" onClick={toggleDoom}>
            <span className="doom-hint" role="status">
              <strong>{doom ? "Tap to restore the fire" : "Tap to enter Doomsday"}</strong>
              <span>{doom ? "Back to the dark theme" : "Watch Infernos take over the site"}</span>
            </span>
            <DoomEmperor />
            </span>
          )}
          </span>
          <RollButton className="nav-cta" onClick={() => go("contact")}>
            {doom ? "Seek an audience" : "Let's talk"}
          </RollButton>
          <button
            ref={burgerRef}
            className={`burger ${open ? "burger--open" : ""}`}
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            <span />
            <span />
          </button>
        </div>
      </header>

      <div className="menu" ref={menuRef} aria-hidden={!open}>
        <div className="menu-glow" />
        <nav className="menu-links" aria-label="Menu">
          {navLinks.map((l, i) => (
            <button key={l.id} className="menu-link" onClick={() => go(l.id)} tabIndex={open ? 0 : -1}>
              <span className="menu-link-inner">
                <span className="menu-index">0{i + 1}</span>
                {l.label}
              </span>
            </button>
          ))}
        </nav>
        <div className="menu-foot">
          <a href={`mailto:${CONTACT.email}`} tabIndex={open ? 0 : -1}>
            {CONTACT.email}
          </a>
          <div className="menu-socials">
            <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer" tabIndex={open ? 0 : -1}>Instagram</a>
            <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer" tabIndex={open ? 0 : -1}>LinkedIn</a>
            <a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer" tabIndex={open ? 0 : -1}>WhatsApp</a>
          </div>
          <span className="menu-city">{CONTACT.city}</span>
        </div>
      </div>
    </>
  );
};

export default Nav;
