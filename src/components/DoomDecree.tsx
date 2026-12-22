import React, { useEffect, useState } from "react";
import { useTheme } from "../lib/theme";
import { decrees } from "../doom";

const FIRST_DELAY = 4000;
const SHOW_FOR = 7000;
const GAP = 13000;

/** While Doomsday is on, royal decrees appear in the corner one at a time. */
const DoomDecree: React.FC = () => {
  const doom = useTheme() === "doom";
  const [n, setN] = useState(-1); // index into decrees; -1 = hidden
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (!doom || dismissed) {
      setN(-1);
      return;
    }
    let i = Math.floor(Math.random() * decrees.length);
    let timer = 0;
    const show = () => {
      setN(i);
      i = (i + 1) % decrees.length;
      timer = window.setTimeout(hide, SHOW_FOR);
    };
    const hide = () => {
      setN(-1);
      timer = window.setTimeout(show, GAP);
    };
    timer = window.setTimeout(show, FIRST_DELAY);
    return () => window.clearTimeout(timer);
  }, [doom, dismissed]);

  if (!doom || dismissed) return null;
  return (
    <aside className={`decree ${n >= 0 ? "is-on" : ""}`} aria-live="polite" aria-label="Royal decree">
      {n >= 0 && (
        <>
          <span className="decree-seal" aria-hidden="true" />
          <div className="decree-body">
            <p className="decree-kicker">Decree № {String(n + 1).padStart(2, "0")}<span className="decree-by"> · By order of Infernos</span></p>
            <p className="decree-text">{decrees[n]}</p>
          </div>
          <button className="decree-close" onClick={() => setDismissed(true)} aria-label="Silence the decrees">
            ×
          </button>
        </>
      )}
    </aside>
  );
};

export default DoomDecree;
