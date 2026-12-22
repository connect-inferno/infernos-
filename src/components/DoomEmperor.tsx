import React from "react";

/**
 * The marble emperor: an original hooded, crowned statue with gold cracks who
 * rises on phones and lifts his sceptre toward the Doomsday gem. All motion is in CSS.
 */
const DoomEmperor: React.FC = () => (
  <svg className="emperor" viewBox="0 0 160 150" aria-hidden="true">
    <defs>
      <linearGradient id="em-cloak" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#fbf8f2" />
        <stop offset="1" stopColor="#a89f92" />
      </linearGradient>
      <linearGradient id="em-face" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#f4efe6" />
        <stop offset="0.5" stopColor="#d5ccbe" />
        <stop offset="0.5" stopColor="#b3a999" />
        <stop offset="1" stopColor="#8c8375" />
      </linearGradient>
      <linearGradient id="em-gold" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#ffe9a8" />
        <stop offset="1" stopColor="#b57f22" />
      </linearGradient>
    </defs>

    <g className="em-body">
      {/* Cloak and shoulders */}
      <path d="M6 150 C8 118 24 102 46 96 L94 96 C116 102 128 118 130 150 Z" fill="url(#em-cloak)" />
      <path d="M46 96 L70 122 L94 96 L88 150 L52 150 Z" fill="#6f675b" />
      <path d="M22 150 C24 130 30 116 40 106 M114 150 C113 132 108 118 100 106" fill="none" stroke="#8f8678" strokeWidth="1.6" />
      <path d="M46 96 L70 122 L94 96" fill="none" stroke="url(#em-gold)" strokeWidth="3" strokeLinejoin="round" />
      <path d="M70 114 L77 122 L70 132 L63 122 Z" fill="url(#em-gold)" />

      <g className="em-head">
        {/* Hood */}
        <path d="M70 24 C42 26 34 52 36 76 C37 90 42 100 52 106 L88 106 C98 100 103 90 104 76 C106 52 98 26 70 24 Z" fill="url(#em-cloak)" />
        <path d="M70 36 C52 37 46 54 47 74 C48 88 54 98 62 104 L78 104 C86 98 92 88 93 74 C94 54 88 37 70 36 Z" fill="#17110d" />
        {/* Stone face */}
        <path d="M53 58 L70 50 L87 58 L85 82 L77 97 L63 97 L55 82 Z" fill="url(#em-face)" />
        <path d="M54 63 L68 68 L70 80 L72 68 L86 63 L86 58 L70 50 L54 58 Z" fill="#fff" opacity="0.28" />
        <path d="M64 88 L70 86 L76 88" fill="none" stroke="#5c5347" strokeWidth="1.8" strokeLinecap="round" />
        <g className="em-eyes">
          <path d="M57 68 L67 71.5 L66 74.5 L58 72.5 Z" />
          <path d="M83 68 L73 71.5 L74 74.5 L82 72.5 Z" />
        </g>
        {/* Crown */}
        <path d="M42 40 L38 14 L52 26 L58 6 L70 22 L82 6 L88 26 L102 14 L98 40 C82 31 58 31 42 40 Z" fill="url(#em-gold)" stroke="#8a5f15" strokeWidth="1" strokeLinejoin="round" />
        <circle cx="70" cy="28" r="3.4" fill="#ff5a1f" />
        <path className="em-crack" pathLength={1} d="M81 54 L77 62 L81 77 L76 84 L79 93" />
        <path className="em-crack" pathLength={1} d="M41 60 L46 68 L41 78 L46 90" />
      </g>
      <path className="em-crack" pathLength={1} d="M30 112 L36 122 L30 132 L38 146" />
      <path className="em-crack" pathLength={1} d="M106 108 L100 120 L108 130 L102 144" />
    </g>

    {/* Raised sceptre, its glowing tip aimed at the gem */}
    <g className="em-arm">
      <path d="M128 148 L128 30 L135 30 L135 148 Z" fill="url(#em-gold)" stroke="#8a5f15" strokeWidth="0.8" />
      <path d="M102 132 L113 94 L147 94 L143 130 C132 146 110 146 102 132 Z" fill="url(#em-cloak)" />
      <path d="M111 98 L149 98 L148 89 L112 89 Z" fill="url(#em-gold)" />
      <rect x="117" y="66" width="29" height="24" rx="8" fill="#ece5d9" />
      <path d="M119 72 H144 M119 78 H144 M119 84 H144" stroke="#a89f92" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M119 36 C116 26 119 16 124 12 C122 24 126 30 131.500 32 C137 30 141 24 139 12 C144 16 147 26 144 36 L131.500 42 Z" fill="url(#em-gold)" stroke="#8a5f15" strokeWidth="0.8" />
      <circle className="em-tip" cx="131.500" cy="17" r="7.5" />
      <path className="em-crack" pathLength={1} d="M120 104 L127 112 L121 120 L128 132" />
    </g>
  </svg>
);

export default DoomEmperor;
