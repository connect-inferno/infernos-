import React from "react";
import { useTheme } from "../lib/theme";

/** Renders `doom` in the Doomsday theme and the children otherwise. */
const DoomText: React.FC<{ children: React.ReactNode; doom: React.ReactNode }> = ({ children, doom }) => (
  <>{useTheme() === "doom" ? doom : children}</>
);

export default DoomText;
