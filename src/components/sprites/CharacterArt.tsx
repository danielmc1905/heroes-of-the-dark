import React from 'react';

// ============================================================================
// Dark Fantasy Character SVG Art
// Each character is drawn as a stylized humanoid figure, front-facing,
// with detailed armor/weapons/effects. viewBox: 80x100 (heroes), 120x150 (boss)
// ============================================================================

interface ArtProps {
  className?: string;
}

/* ---------- GORATH — Armored Knight / Tank ---------- */
export const GorathArt: React.FC<ArtProps> = ({ className }) => (
  <svg viewBox="0 0 80 100" className={className}>
    <defs>
      <linearGradient id="ga" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#7a7a88" /><stop offset="100%" stopColor="#4a4a58" />
      </linearGradient>
      <linearGradient id="gs" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#6a6a78" /><stop offset="100%" stopColor="#3a3a48" />
      </linearGradient>
    </defs>
    {/* Shadow */}
    <ellipse cx="40" cy="96" rx="24" ry="4" fill="rgba(0,0,0,0.4)" />
    {/* Legs */}
    <rect x="30" y="63" width="9" height="24" rx="2" fill="#3a3a48" stroke="#222" strokeWidth="0.5" />
    <rect x="42" y="63" width="9" height="24" rx="2" fill="#404050" stroke="#222" strokeWidth="0.5" />
    {/* Boots */}
    <path d="M28 84 L42 84 L44 92 L26 92 Z" fill="#2d2d3d" stroke="#222" strokeWidth="0.5" />
    <path d="M39 84 L53 84 L55 92 L37 92 Z" fill="#333344" stroke="#222" strokeWidth="0.5" />
    {/* Torso armor */}
    <path d="M26 33 L54 33 L57 64 L23 64 Z" fill="url(#ga)" stroke="#333" strokeWidth="0.8" />
    {/* Chest rune */}
    <path d="M36 40 L44 40 L46 51 L40 55 L34 51 Z" fill="#d4920a" opacity="0.45" />
    {/* Belt */}
    <rect x="25" y="59" width="30" height="5" rx="1" fill="#5a4a30" stroke="#3a2a10" strokeWidth="0.5" />
    <rect x="37" y="58" width="6" height="7" rx="1" fill="#d4920a" />
    {/* Left pauldron */}
    <ellipse cx="23" cy="35" rx="9" ry="7" fill="#5a6068" stroke="#d4920a" strokeWidth="0.7" />
    {/* Right pauldron */}
    <ellipse cx="57" cy="35" rx="9" ry="7" fill="#5a6068" stroke="#d4920a" strokeWidth="0.7" />
    {/* Shield (left) */}
    <rect x="10" y="36" width="9" height="24" rx="3" fill="#5a6068" />
    <path d="M1 30 L17 27 L17 62 L1 58 L-2 44 Z" fill="url(#gs)" stroke="#d4920a" strokeWidth="1.2" />
    <line x1="9" y1="32" x2="9" y2="56" stroke="#d4920a" strokeWidth="1.8" opacity="0.6" />
    <line x1="3" y1="44" x2="15" y2="44" stroke="#d4920a" strokeWidth="1.8" opacity="0.6" />
    {/* Sword (right) */}
    <rect x="60" y="36" width="8" height="22" rx="3" fill="#5a6068" />
    <rect x="66" y="14" width="3" height="30" rx="1" fill="#b0b8c8" />
    <polygon points="66,14 69,14 67.5,7" fill="#c0c8d8" />
    <rect x="62" y="43" width="12" height="3" rx="1" fill="#d4920a" />
    <rect x="66" y="46" width="3" height="9" rx="1" fill="#5a3a20" />
    <circle cx="67.5" cy="56" r="2.2" fill="#d4920a" />
    {/* Neck */}
    <rect x="35" y="27" width="10" height="8" rx="2" fill="#5a6068" />
    {/* Helmet */}
    <path d="M28 12 L28 28 L52 28 L52 12 Q50 2 40 2 Q30 2 28 12 Z" fill="#5a6068" stroke="#444" strokeWidth="0.7" />
    <path d="M40 2 L40 12" stroke="#7a7a88" strokeWidth="3" />
    {/* Visor glow */}
    <rect x="31" y="18" width="18" height="3.5" rx="1" fill="#d4920a" opacity="0.9">
      <animate attributeName="opacity" values="0.9;0.5;0.9" dur="3s" repeatCount="indefinite" />
    </rect>
    <path d="M28 20 L52 20" stroke="#4a4a58" strokeWidth="0.8" />
  </svg>
);

/* ---------- SYLARA — Priestess / Healer ---------- */
export const SylaraArt: React.FC<ArtProps> = ({ className }) => (
  <svg viewBox="0 0 80 100" className={className}>
    <defs>
      <linearGradient id="sr" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#9040c0" /><stop offset="100%" stopColor="#501468" />
      </linearGradient>
      <radialGradient id="so"><stop offset="0%" stopColor="#ffe080" /><stop offset="100%" stopColor="#a07020" /></radialGradient>
    </defs>
    <ellipse cx="40" cy="96" rx="22" ry="4" fill="rgba(0,0,0,0.3)" />
    {/* Robe body */}
    <path d="M27 38 L53 38 L60 92 L20 92 Z" fill="url(#sr)" stroke="#3a0a50" strokeWidth="0.7" />
    {/* Gold center trim */}
    <path d="M38 38 L42 38 L44 92 L36 92 Z" fill="#d4af37" opacity="0.2" />
    <path d="M20 90 L60 90" stroke="#d4af37" strokeWidth="1.5" opacity="0.4" />
    {/* Sash */}
    <path d="M30 52 L50 50 L48 56 L28 58 Z" fill="#d4af37" opacity="0.5" />
    {/* Feet */}
    <ellipse cx="33" cy="92" rx="7" ry="3.5" fill="#3a0a50" />
    <ellipse cx="47" cy="92" rx="7" ry="3.5" fill="#3a0a50" />
    {/* Left arm (casting gesture) */}
    <path d="M21 40 L14 56 L18 58 L25 44 Z" fill="#7b2d8e" stroke="#3a0a50" strokeWidth="0.5" />
    <circle cx="14" cy="57" r="3.5" fill="#e8c8a0" />
    {/* Cast sparkles */}
    <circle cx="10" cy="52" r="2" fill="#d4af37" opacity="0.7">
      <animate attributeName="opacity" values="0.8;0.15;0.8" dur="1.5s" repeatCount="indefinite" />
    </circle>
    <circle cx="17" cy="49" r="1.2" fill="#ffe080" opacity="0.5">
      <animate attributeName="opacity" values="0.6;0.1;0.6" dur="2s" repeatCount="indefinite" />
    </circle>
    <circle cx="8" cy="58" r="1" fill="#fff0b0" opacity="0.4">
      <animate attributeName="opacity" values="0.5;0.05;0.5" dur="1.8s" repeatCount="indefinite" />
    </circle>
    {/* Staff (right arm) */}
    <rect x="58" y="38" width="8" height="20" rx="3" fill="#7b2d8e" />
    <rect x="63.5" y="6" width="3" height="52" rx="1.5" fill="#8b6914" stroke="#6a4a0a" strokeWidth="0.4" />
    <circle cx="65" cy="5" r="5.5" fill="url(#so)" stroke="#d4af37" strokeWidth="0.6">
      <animate attributeName="r" values="5.5;6;5.5" dur="2s" repeatCount="indefinite" />
    </circle>
    <circle cx="65" cy="5" r="9" fill="#d4af37" opacity="0.12">
      <animate attributeName="r" values="9;12;9" dur="2s" repeatCount="indefinite" />
    </circle>
    {/* Neck + face */}
    <rect x="36" y="28" width="8" height="6" rx="2" fill="#e8c8a0" />
    <ellipse cx="40" cy="22" rx="9" ry="10" fill="#e8c8a0" stroke="#c0a080" strokeWidth="0.4" />
    {/* Hood */}
    <path d="M27 14 Q27 3 40 1 Q53 3 53 14 L53 30 L27 30 Z" fill="#6b2090" stroke="#4a0a68" strokeWidth="0.6" />
    <path d="M29 15 Q30 5 40 3 Q50 5 51 15 L51 28 L29 28 Z" fill="#5a1870" />
    {/* Eyes */}
    <ellipse cx="36" cy="21" rx="2.2" ry="1.8" fill="#d4af37">
      <animate attributeName="opacity" values="1;0.5;1" dur="3s" repeatCount="indefinite" />
    </ellipse>
    <ellipse cx="44" cy="21" rx="2.2" ry="1.8" fill="#d4af37">
      <animate attributeName="opacity" values="1;0.5;1" dur="3s" repeatCount="indefinite" />
    </ellipse>
    <path d="M37 26 Q40 27.5 43 26" fill="none" stroke="#a08060" strokeWidth="0.8" />
  </svg>
);

/* ---------- VEX — Berserker / Melee DPS ---------- */
export const VexArt: React.FC<ArtProps> = ({ className }) => (
  <svg viewBox="0 0 80 100" className={className}>
    <defs>
      <linearGradient id="va" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#e04020" /><stop offset="100%" stopColor="#801010" />
      </linearGradient>
    </defs>
    <ellipse cx="40" cy="96" rx="24" ry="4" fill="rgba(0,0,0,0.4)" />
    {/* Legs */}
    <rect x="29" y="62" width="10" height="26" rx="2" fill="#5a3020" stroke="#3a1a08" strokeWidth="0.5" />
    <rect x="42" y="62" width="10" height="26" rx="2" fill="#5a3020" stroke="#3a1a08" strokeWidth="0.5" />
    {/* Heavy boots */}
    <path d="M27 85 L40 85 L42 93 L25 93 Z" fill="#3a2218" stroke="#222" strokeWidth="0.5" />
    <path d="M40 85 L54 85 L56 93 L38 93 Z" fill="#3a2218" stroke="#222" strokeWidth="0.5" />
    {/* Torso - minimal chest armor */}
    <path d="M25 34 L55 34 L56 63 L24 63 Z" fill="url(#va)" stroke="#600808" strokeWidth="0.7" />
    {/* Exposed arms (muscular) */}
    <rect x="10" y="35" width="12" height="24" rx="4" fill="#d4a080" stroke="#b08060" strokeWidth="0.5" />
    <rect x="58" y="35" width="12" height="24" rx="4" fill="#d4a080" stroke="#b08060" strokeWidth="0.5" />
    {/* Scars on arms */}
    <line x1="13" y1="40" x2="19" y2="46" stroke="#c06060" strokeWidth="0.8" opacity="0.6" />
    <line x1="61" y1="42" x2="67" y2="38" stroke="#c06060" strokeWidth="0.8" opacity="0.6" />
    {/* Belt + skull buckle */}
    <rect x="24" y="58" width="32" height="5" rx="1" fill="#4a2a10" stroke="#2a1a08" strokeWidth="0.5" />
    <circle cx="40" cy="60.5" r="3" fill="#c8c0a0" />
    <circle cx="38.5" cy="59.8" r="0.8" fill="#222" />
    <circle cx="41.5" cy="59.8" r="0.8" fill="#222" />
    {/* Spiked left pauldron */}
    <ellipse cx="18" cy="35" rx="8" ry="6" fill="#901818" stroke="#600808" strokeWidth="0.6" />
    <polygon points="12,30 14,22 16,30" fill="#b02020" />
    <polygon points="18,28 20,20 22,28" fill="#b02020" />
    {/* Spiked right pauldron */}
    <ellipse cx="62" cy="35" rx="8" ry="6" fill="#901818" stroke="#600808" strokeWidth="0.6" />
    <polygon points="58,30 60,22 62,30" fill="#b02020" />
    <polygon points="64,28 66,20 68,28" fill="#b02020" />
    {/* GREATSWORD (massive, held in right hand extending up-right) */}
    <rect x="68" y="-2" width="4.5" height="48" rx="1" fill="#c0c0d0" stroke="#888" strokeWidth="0.5" />
    <polygon points="68,-2 72.5,-2 70.25,-10" fill="#d0d0e0" />
    <rect x="64" y="45" width="12.5" height="4" rx="1" fill="#ff6b35" />
    <rect x="68.5" y="49" width="3.5" height="10" rx="1" fill="#5a2a10" />
    {/* Flame on blade */}
    <path d="M70 10 Q74 5 72 0 Q76 8 73 15 Q77 10 74 20" fill="#ff6b35" opacity="0.4">
      <animate attributeName="opacity" values="0.4;0.2;0.5;0.3;0.4" dur="1s" repeatCount="indefinite" />
    </path>
    {/* Neck */}
    <rect x="34" y="27" width="12" height="8" rx="2" fill="#d4a080" />
    {/* Head - wild red hair */}
    <ellipse cx="40" cy="18" rx="12" ry="14" fill="#d4a080" stroke="#b08060" strokeWidth="0.5" />
    {/* Wild hair */}
    <path d="M28 16 Q26 4 32 2 Q36 0 40 1 Q44 0 48 2 Q54 4 52 16 L50 10 Q46 6 40 5 Q34 6 30 10 Z" fill="#cc2200" />
    <path d="M28 16 L25 12 L27 8" fill="#cc2200" />
    <path d="M52 16 L55 12 L53 8" fill="#cc2200" />
    {/* War paint */}
    <line x1="33" y1="15" x2="31" y2="22" stroke="#801010" strokeWidth="1.5" opacity="0.5" />
    <line x1="47" y1="15" x2="49" y2="22" stroke="#801010" strokeWidth="1.5" opacity="0.5" />
    {/* Fierce eyes */}
    <ellipse cx="35" cy="18" rx="2.5" ry="1.5" fill="#ff6b35">
      <animate attributeName="opacity" values="1;0.6;1" dur="2s" repeatCount="indefinite" />
    </ellipse>
    <ellipse cx="45" cy="18" rx="2.5" ry="1.5" fill="#ff6b35">
      <animate attributeName="opacity" values="1;0.6;1" dur="2s" repeatCount="indefinite" />
    </ellipse>
    {/* Snarl mouth */}
    <path d="M36 24 L38 22 L40 24 L42 22 L44 24" fill="none" stroke="#600" strokeWidth="1" />
  </svg>
);

/* ---------- NIMARA — Sorceress / Ranged DPS ---------- */
export const NimaraArt: React.FC<ArtProps> = ({ className }) => (
  <svg viewBox="0 0 80 100" className={className}>
    <defs>
      <linearGradient id="nr" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#2050a0" /><stop offset="100%" stopColor="#0a1840" />
      </linearGradient>
      <radialGradient id="ne"><stop offset="0%" stopColor="#00ffff" /><stop offset="100%" stopColor="#006080" /></radialGradient>
    </defs>
    <ellipse cx="40" cy="96" rx="22" ry="4" fill="rgba(0,0,0,0.3)" />
    {/* Robe */}
    <path d="M28 38 L52 38 L58 92 L22 92 Z" fill="url(#nr)" stroke="#0a0a30" strokeWidth="0.6" />
    {/* Robe pattern - arcane lines */}
    <path d="M30 50 Q40 46 50 50 Q40 54 30 50" fill="none" stroke="#00d4d4" strokeWidth="0.6" opacity="0.3" />
    <path d="M28 65 Q40 60 52 65 Q40 70 28 65" fill="none" stroke="#00d4d4" strokeWidth="0.6" opacity="0.25" />
    {/* Feet */}
    <ellipse cx="34" cy="92" rx="7" ry="3.5" fill="#0a1840" />
    <ellipse cx="46" cy="92" rx="7" ry="3.5" fill="#0a1840" />
    {/* Sleeves / arms raised with energy */}
    <path d="M22 40 L10 50 L14 54 L26 45 Z" fill="#1a3a6a" stroke="#0a1840" strokeWidth="0.4" />
    <path d="M58 40 L70 50 L66 54 L54 45 Z" fill="#1a3a6a" stroke="#0a1840" strokeWidth="0.4" />
    {/* Hands */}
    <circle cx="10" cy="51" r="3.5" fill="#d0b890" />
    <circle cx="70" cy="51" r="3.5" fill="#d0b890" />
    {/* Energy between hands */}
    <ellipse cx="40" cy="50" rx="14" ry="8" fill="url(#ne)" opacity="0.15">
      <animate attributeName="rx" values="14;16;14" dur="1.5s" repeatCount="indefinite" />
    </ellipse>
    <circle cx="40" cy="50" r="5" fill="#00ffff" opacity="0.25">
      <animate attributeName="r" values="5;7;5" dur="1.5s" repeatCount="indefinite" />
    </circle>
    {/* Orbiting energy particles */}
    <circle cx="30" cy="46" r="1.5" fill="#00d4d4" opacity="0.7">
      <animate attributeName="cx" values="30;50;30" dur="2s" repeatCount="indefinite" />
      <animate attributeName="cy" values="46;54;46" dur="2s" repeatCount="indefinite" />
    </circle>
    <circle cx="50" cy="54" r="1.5" fill="#00d4d4" opacity="0.5">
      <animate attributeName="cx" values="50;30;50" dur="2s" repeatCount="indefinite" />
      <animate attributeName="cy" values="54;46;54" dur="2s" repeatCount="indefinite" />
    </circle>
    {/* Collar/necklace */}
    <path d="M32 38 Q40 42 48 38" fill="none" stroke="#00d4d4" strokeWidth="1" opacity="0.5" />
    {/* Neck */}
    <rect x="36" y="28" width="8" height="6" rx="2" fill="#d0b890" />
    {/* Head */}
    <ellipse cx="40" cy="19" rx="10" ry="12" fill="#d0b890" stroke="#b0a070" strokeWidth="0.4" />
    {/* Hair - dark blue flowing */}
    <path d="M30 18 Q28 5 35 2 Q40 0 45 2 Q52 5 50 18 L48 8 Q44 4 40 3 Q36 4 32 8 Z" fill="#1a2a5a" />
    <path d="M30 18 L26 22 L28 28" fill="#1a2a5a" />
    <path d="M50 18 L54 22 L52 28" fill="#1a2a5a" />
    {/* Headdress ornament */}
    <circle cx="40" cy="4" r="2.5" fill="#00d4d4" opacity="0.8">
      <animate attributeName="opacity" values="0.8;0.4;0.8" dur="2.5s" repeatCount="indefinite" />
    </circle>
    {/* Glowing cyan eyes */}
    <ellipse cx="36" cy="19" rx="2" ry="2" fill="#00ffff">
      <animate attributeName="opacity" values="1;0.5;1" dur="2.5s" repeatCount="indefinite" />
    </ellipse>
    <ellipse cx="44" cy="19" rx="2" ry="2" fill="#00ffff">
      <animate attributeName="opacity" values="1;0.5;1" dur="2.5s" repeatCount="indefinite" />
    </ellipse>
    <circle cx="36" cy="19" r="4" fill="#00d4d4" opacity="0.1" />
    <circle cx="44" cy="19" r="4" fill="#00d4d4" opacity="0.1" />
    {/* Lips */}
    <path d="M38 24 Q40 25 42 24" fill="none" stroke="#a08060" strokeWidth="0.6" />
  </svg>
);

/* ---------- SHADE — Assassin / Rogue ---------- */
export const ShadeArt: React.FC<ArtProps> = ({ className }) => (
  <svg viewBox="0 0 80 100" className={className}>
    <defs>
      <linearGradient id="sc" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#3a3a4a" /><stop offset="100%" stopColor="#151520" />
      </linearGradient>
    </defs>
    <ellipse cx="40" cy="96" rx="20" ry="3.5" fill="rgba(0,0,0,0.35)" />
    {/* Legs (lean) */}
    <rect x="32" y="62" width="7" height="24" rx="2" fill="#1a1a28" stroke="#111" strokeWidth="0.4" />
    <rect x="42" y="62" width="7" height="24" rx="2" fill="#1e1e2c" stroke="#111" strokeWidth="0.4" />
    {/* Boots */}
    <path d="M30 84 L40 84 L41 92 L29 92 Z" fill="#121220" stroke="#111" strokeWidth="0.4" />
    <path d="M41 84 L50 84 L51 92 L40 92 Z" fill="#141428" stroke="#111" strokeWidth="0.4" />
    {/* Torso (tight bodysuit) */}
    <path d="M28 34 L52 34 L50 63 L30 63 Z" fill="url(#sc)" stroke="#0a0a14" strokeWidth="0.6" />
    {/* Chest straps / belts */}
    <line x1="32" y1="38" x2="48" y2="50" stroke="#2a2a3a" strokeWidth="1.5" />
    <line x1="48" y1="38" x2="32" y2="50" stroke="#2a2a3a" strokeWidth="1.5" />
    {/* Belt with vials */}
    <rect x="29" y="58" width="22" height="4" rx="1" fill="#2a2a3a" stroke="#1a1a28" strokeWidth="0.4" />
    <rect x="35" y="56" width="3" height="7" rx="1" fill="#2ecc40" opacity="0.5" />
    <rect x="42" y="56" width="3" height="7" rx="1" fill="#2ecc40" opacity="0.4" />
    {/* Cloak (wrapping around) */}
    <path d="M24 20 L22 65 L18 90 L24 92 L30 65 Z" fill="#1a1a28" opacity="0.8" />
    <path d="M56 20 L58 65 L62 90 L56 92 L50 65 Z" fill="#1a1a28" opacity="0.8" />
    {/* Arms (thin) */}
    <rect x="16" y="36" width="8" height="20" rx="3" fill="#2a2a3a" />
    <rect x="56" y="36" width="8" height="20" rx="3" fill="#2a2a3a" />
    {/* Left dagger */}
    <path d="M12 54 L16 54 L14 36 Z" fill="#80c890" stroke="#2ecc40" strokeWidth="0.5" />
    <rect x="13" y="54" width="2" height="6" rx="0.5" fill="#444" />
    {/* Poison drip */}
    <circle cx="14" cy="40" r="1" fill="#2ecc40" opacity="0.6">
      <animate attributeName="cy" values="40;46;40" dur="2s" repeatCount="indefinite" />
      <animate attributeName="opacity" values="0.6;0;0.6" dur="2s" repeatCount="indefinite" />
    </circle>
    {/* Right dagger */}
    <path d="M64 54 L68 54 L66 36 Z" fill="#80c890" stroke="#2ecc40" strokeWidth="0.5" />
    <rect x="65" y="54" width="2" height="6" rx="0.5" fill="#444" />
    <circle cx="66" cy="40" r="1" fill="#2ecc40" opacity="0.5">
      <animate attributeName="cy" values="40;46;40" dur="2.2s" repeatCount="indefinite" />
      <animate attributeName="opacity" values="0.5;0;0.5" dur="2.2s" repeatCount="indefinite" />
    </circle>
    {/* Neck */}
    <rect x="36" y="27" width="8" height="6" rx="2" fill="#2a2a3a" />
    {/* Hood (deep, hiding face) */}
    <path d="M26 14 Q26 0 40 -2 Q54 0 54 14 L54 32 L26 32 Z" fill="#1a1a28" stroke="#0a0a14" strokeWidth="0.6" />
    <path d="M28 14 Q29 3 40 1 Q51 3 52 14 L52 30 L28 30 Z" fill="#141420" />
    {/* Shadow face - only eyes visible */}
    <ellipse cx="40" cy="20" rx="9" ry="10" fill="#0a0a14" />
    {/* Green glowing eyes */}
    <ellipse cx="36" cy="19" rx="2.5" ry="1.2" fill="#2ecc40">
      <animate attributeName="opacity" values="1;0.4;1" dur="2.5s" repeatCount="indefinite" />
    </ellipse>
    <ellipse cx="44" cy="19" rx="2.5" ry="1.2" fill="#2ecc40">
      <animate attributeName="opacity" values="1;0.4;1" dur="2.5s" repeatCount="indefinite" />
    </ellipse>
    <circle cx="36" cy="19" r="4" fill="#2ecc40" opacity="0.08" />
    <circle cx="44" cy="19" r="4" fill="#2ecc40" opacity="0.08" />
  </svg>
);

/* ---------- MALACHAR — The Dread Sovereign (Boss) ---------- */
export const MalacharArt: React.FC<ArtProps> = ({ className }) => (
  <svg viewBox="0 0 120 150" className={className}>
    <defs>
      <linearGradient id="ma" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#a01030" /><stop offset="50%" stopColor="#6020a0" /><stop offset="100%" stopColor="#200840" />
      </linearGradient>
      <radialGradient id="mo"><stop offset="0%" stopColor="#ff4060" /><stop offset="100%" stopColor="#600020" /></radialGradient>
      <linearGradient id="mc" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#4a1070" /><stop offset="100%" stopColor="#1a0030" />
      </linearGradient>
    </defs>
    {/* Ground shadow */}
    <ellipse cx="60" cy="144" rx="38" ry="6" fill="rgba(0,0,0,0.5)" />
    {/* Cape (flowing behind) */}
    <path d="M30 45 L20 140 L40 145 L60 138 L80 145 L100 140 L90 45 Z" fill="url(#mc)" opacity="0.7" />
    <path d="M25 100 L20 140 Q40 148 60 140 Q80 148 100 140 L95 100" fill="#1a0030" opacity="0.5" />
    {/* Legs (massive) */}
    <rect x="38" y="98" width="16" height="35" rx="4" fill="#301050" stroke="#1a0030" strokeWidth="0.6" />
    <rect x="66" y="98" width="16" height="35" rx="4" fill="#381260" stroke="#1a0030" strokeWidth="0.6" />
    {/* Boots (armored) */}
    <path d="M35 128 L55 128 L58 140 L32 140 Z" fill="#200840" stroke="#4a1070" strokeWidth="0.6" />
    <path d="M63 128 L85 128 L88 140 L60 140 Z" fill="#200840" stroke="#4a1070" strokeWidth="0.6" />
    {/* Torso (massive armored) */}
    <path d="M30 48 L90 48 L95 100 L25 100 Z" fill="url(#ma)" stroke="#400a60" strokeWidth="0.8" />
    {/* Chest emblem */}
    <path d="M50 58 L70 58 L72 72 L60 80 L48 72 Z" fill="#ff2040" opacity="0.3" />
    <circle cx="60" cy="68" r="6" fill="#ff2040" opacity="0.2">
      <animate attributeName="r" values="6;7;6" dur="2s" repeatCount="indefinite" />
    </circle>
    {/* Armored belt */}
    <rect x="28" y="92" width="64" height="7" rx="2" fill="#3a0a50" stroke="#6020a0" strokeWidth="0.6" />
    <rect x="55" y="90" width="10" height="11" rx="2" fill="#a01030" />
    {/* Left pauldron (massive, spiked) */}
    <ellipse cx="28" cy="50" rx="14" ry="10" fill="#501080" stroke="#6020a0" strokeWidth="0.8" />
    <polygon points="20,42 22,28 26,42" fill="#7030b0" />
    <polygon points="28,38 30,24 34,38" fill="#7030b0" />
    <polygon points="16,46 14,34 20,46" fill="#6020a0" />
    {/* Right pauldron (massive, spiked) */}
    <ellipse cx="92" cy="50" rx="14" ry="10" fill="#501080" stroke="#6020a0" strokeWidth="0.8" />
    <polygon points="86,42 88,28 92,42" fill="#7030b0" />
    <polygon points="94,38 96,24 100,38" fill="#7030b0" />
    <polygon points="100,46 102,34 106,46" fill="#6020a0" />
    {/* Left arm (clawed gauntlet) */}
    <rect x="12" y="52" width="14" height="30" rx="4" fill="#401070" />
    <path d="M10 82 L8 78 L6 84" fill="none" stroke="#a01030" strokeWidth="1.5" />
    <path d="M14 82 L12 76 L10 84" fill="none" stroke="#a01030" strokeWidth="1.5" />
    <path d="M18 82 L16 78 L14 84" fill="none" stroke="#a01030" strokeWidth="1.5" />
    {/* Right arm + Scepter */}
    <rect x="94" y="52" width="14" height="30" rx="4" fill="#401070" />
    {/* Scepter */}
    <rect x="109" y="20" width="4" height="64" rx="2" fill="#3a0a30" stroke="#6020a0" strokeWidth="0.5" />
    <circle cx="111" cy="18" r="7" fill="url(#mo)" stroke="#ff2040" strokeWidth="0.8">
      <animate attributeName="r" values="7;8;7" dur="1.8s" repeatCount="indefinite" />
    </circle>
    <circle cx="111" cy="18" r="12" fill="#ff2040" opacity="0.1">
      <animate attributeName="r" values="12;16;12" dur="1.8s" repeatCount="indefinite" />
    </circle>
    {/* Neck */}
    <rect x="48" y="38" width="24" height="12" rx="4" fill="#401070" />
    {/* Head */}
    <ellipse cx="60" cy="30" rx="16" ry="18" fill="#401070" stroke="#301050" strokeWidth="0.6" />
    {/* Crown of shadows / horns */}
    <polygon points="38,20 34,0 40,14" fill="#501080" stroke="#6020a0" strokeWidth="0.5" />
    <polygon points="48,14 46,-4 52,8" fill="#501080" stroke="#6020a0" strokeWidth="0.5" />
    <polygon points="72,14 74,-4 68,8" fill="#501080" stroke="#6020a0" strokeWidth="0.5" />
    <polygon points="82,20 86,0 80,14" fill="#501080" stroke="#6020a0" strokeWidth="0.5" />
    {/* Middle horn (largest) */}
    <polygon points="56,10 60,-8 64,10" fill="#6020a0" stroke="#8040c0" strokeWidth="0.5" />
    {/* Glowing red eyes */}
    <ellipse cx="52" cy="28" rx="4" ry="2.5" fill="#ff2040">
      <animate attributeName="opacity" values="1;0.5;1" dur="2s" repeatCount="indefinite" />
    </ellipse>
    <ellipse cx="68" cy="28" rx="4" ry="2.5" fill="#ff2040">
      <animate attributeName="opacity" values="1;0.5;1" dur="2s" repeatCount="indefinite" />
    </ellipse>
    {/* Eye glow halos */}
    <circle cx="52" cy="28" r="6" fill="#ff2040" opacity="0.12" />
    <circle cx="68" cy="28" r="6" fill="#ff2040" opacity="0.12" />
    {/* Mouth / jaw */}
    <path d="M50 36 L54 38 L56 36 L58 39 L60 36 L62 39 L64 36 L66 38 L70 36" fill="none" stroke="#a01030" strokeWidth="1" opacity="0.7" />
  </svg>
);

// ============================================================================
// Lookup function
// ============================================================================

const ART_MAP: Record<string, React.FC<ArtProps>> = {
  gorath: GorathArt,
  sylara: SylaraArt,
  vex: VexArt,
  nimara: NimaraArt,
  shade: ShadeArt,
  'boss-malachar': MalacharArt,
};

export function getCharacterArt(entityId: string): React.FC<ArtProps> | undefined {
  return ART_MAP[entityId];
}
