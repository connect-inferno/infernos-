/* ─────────────────────────────────────────────────────────────
   Doomsday mode copy: original lines in a conquering-monarch
   voice, with a few Marvel nods. Shown only in the marble theme.
───────────────────────────────────────────────────────────── */

/** Under the headline when Doomsday begins (one is picked at random). */
export const takeoverLines = [
  "Infernos has taken over. Welcome to Infernia, where every pixel is marble and gold.",
  "We looked at fourteen million futures. You grow in every one.",
  "Your growth is now… inevitable.",
  "Lesser studios build websites. Infernos builds empires.",
  "Infernos does not ask permission to be extraordinary.",
];

/** Under the headline when the fire returns. */
export const restoreLines = [
  "Your world is restored. For now.",
  "Infernos will return. Infernos always returns.",
  "The marble crumbles. The fire remains.",
];

/** Royal decrees that pop up while Doomsday is on. */
export const decrees = [
  "Slow websites are hereby banished from the realm.",
  "Bugs found in Infernia are not fixed. They are exiled.",
  "With great software comes great revenue.",
  "Half your bugs? We remove all of them. No snap required.",
  "Your competitors had a plan. Infernos had fourteen million.",
  "Kneeling is optional. The first meeting is free.",
  "Every pixel bends to the will of Infernos.",
  "Assemble your dream product. We bring the team.",
  "Whatever it takes. Within your budget.",
  "Mobile-first is not a suggestion. It is law.",
  "Infernos has seen the end of your downtime. It is now.",
  "God Emperor Doom has arrived. Your website will be marble by sundown.",
  "I am Infernos.",
];

export const pick = <T,>(list: T[]) => list[Math.floor(Math.random() * list.length)];
