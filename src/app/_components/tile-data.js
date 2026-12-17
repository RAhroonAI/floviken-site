// Shared per-experiment palette, copy, and SVG glyph strings.
// Used by detail-page action tiles AND the OG image generator (scripts/generate-og.mjs).
// Glyphs are stored as raw inner-SVG markup (no <svg> wrapper, no JSX).

export const tiles = {
  about: {
    name: "About",
    oneLiner: "The lab and the clinician behind it.",
    tag: "00 · ABOUT",
    verb: "Send a note.",
    sub: "richard@floviken.se",
    href: "mailto:richard@floviken.se",
    external: false,
    bg: "#F1ECDE",
    color: "#2C2C2A",
    tagColor: "#5A5142",
    subColor: "#5A5142",
    glyph: `
      <rect x="100" y="130" width="200" height="160" fill="none" stroke="#5A5142" stroke-width="2"/>
      <line x1="100" y1="130" x2="200" y2="210" stroke="#5A5142" stroke-width="2"/>
      <line x1="300" y1="130" x2="200" y2="210" stroke="#5A5142" stroke-width="2"/>
      <line x1="125" y1="232" x2="275" y2="232" stroke="#5A5142" stroke-width="1.2" opacity="0.4"/>
      <line x1="125" y1="252" x2="275" y2="252" stroke="#5A5142" stroke-width="1.2" opacity="0.32"/>
      <line x1="125" y1="272" x2="255" y2="272" stroke="#5A5142" stroke-width="1.2" opacity="0.25"/>
    `,
  },

  wake: {
    name: "Wake",
    oneLiner: "What happened overnight. What the morning list doesn’t show.",
    tag: "01 · LIVE",
    verb: "See what was missed.",
    sub: "What happened overnight. What the morning list doesn’t show.",
    href: "/wake",
    external: false,
    bg: "#1a2533",
    color: "#d8e3ef",
    tagColor: "#d8e3ef",
    subColor: "#9ab1c4",
    glyph: `
      <rect x="0" y="320" width="400" height="80" fill="#0f1822"/>
      <rect x="150" y="80" width="100" height="240" fill="#c8d6e6" opacity="0.18"/>
      <line x1="170" y1="160" x2="230" y2="160" stroke="#c8d6e6" stroke-width="1.5" opacity="0.35"/>
      <line x1="170" y1="195" x2="230" y2="195" stroke="#c8d6e6" stroke-width="1.5" opacity="0.3"/>
      <line x1="170" y1="230" x2="220" y2="230" stroke="#c8d6e6" stroke-width="1.5" opacity="0.25"/>
      <circle cx="200" cy="200" r="5" fill="#c8d6e6" opacity="0.65"/>
    `,
  },

  foldspace: {
    name: "Foldspace",
    oneLiner: "A drug-target briefing in 60 seconds.",
    tag: "02 · LIVE",
    verb: "Open the briefing.",
    sub: "foldspace.floviken.se",
    href: "https://foldspace.floviken.se",
    external: true,
    bg: "#15212e",
    color: "#b8e6d3",
    tagColor: "#b8e6d3",
    subColor: "#7eb39d",
    glyph: `
      <line x1="115" y1="135" x2="205" y2="200" stroke="#5dcaa5" stroke-width="1.4" opacity="0.5"/>
      <line x1="205" y1="200" x2="285" y2="135" stroke="#5dcaa5" stroke-width="1.4" opacity="0.5"/>
      <line x1="205" y1="200" x2="305" y2="265" stroke="#5dcaa5" stroke-width="1.4" opacity="0.45"/>
      <line x1="205" y1="200" x2="125" y2="260" stroke="#5dcaa5" stroke-width="1.4" opacity="0.45"/>
      <line x1="285" y1="135" x2="305" y2="265" stroke="#5dcaa5" stroke-width="1.2" opacity="0.35"/>
      <line x1="115" y1="135" x2="125" y2="260" stroke="#5dcaa5" stroke-width="1.2" opacity="0.3"/>
      <circle cx="115" cy="135" r="22" fill="#5dcaa5" opacity="0.5"/>
      <circle cx="205" cy="200" r="18" fill="#9fe1cb" opacity="0.6"/>
      <circle cx="285" cy="135" r="20" fill="#5dcaa5" opacity="0.45"/>
      <circle cx="305" cy="265" r="16" fill="#9fe1cb" opacity="0.55"/>
      <circle cx="125" cy="260" r="14" fill="#5dcaa5" opacity="0.5"/>
    `,
  },

  lowfire: {
    name: "Lowfire",
    oneLiner: "The 60-minute window.",
    tag: "03 · LIVE",
    verb: "Start the clock.",
    sub: "lowfire.floviken.se",
    href: "https://lowfire.floviken.se",
    external: true,
    bg: "#2a1812",
    color: "#f5c4b3",
    tagColor: "#f5c4b3",
    subColor: "#c6907e",
    glyph: `
      <circle cx="200" cy="200" r="140" fill="none" stroke="#d85a30" stroke-width="1.6" opacity="0.35"/>
      <line x1="200" y1="60" x2="200" y2="80" stroke="#f5c4b3" stroke-width="2"/>
      <line x1="340" y1="200" x2="320" y2="200" stroke="#f5c4b3" stroke-width="2"/>
      <line x1="200" y1="340" x2="200" y2="320" stroke="#f5c4b3" stroke-width="2"/>
      <line x1="60" y1="200" x2="80" y2="200" stroke="#f5c4b3" stroke-width="2"/>
      <line x1="200" y1="200" x2="200" y2="95" stroke="#f5c4b3" stroke-width="2.5"/>
      <line x1="200" y1="200" x2="305" y2="140" stroke="#d85a30" stroke-width="3.5" opacity="0.9"/>
      <circle cx="200" cy="200" r="5" fill="#f5c4b3"/>
    `,
  },

  doorstep: {
    name: "Doorstep",
    oneLiner: "A safer way to work through the AMA discharge.",
    tag: "04 · LIVE",
    verb: "Step through.",
    sub: "doorstep.floviken.se",
    href: "https://doorstep.floviken.se/tool",
    external: true,
    bg: "#2B2520",
    color: "#F2EEDF",
    tagColor: "#F2D88A",
    subColor: "#C9B97A",
    glyph: `
      <ellipse cx="200" cy="200" rx="170" ry="190" fill="#F2D88A" opacity="0.07"/>
      <rect x="170" y="100" width="60" height="210" fill="#F2D88A" opacity="0.92"/>
      <rect x="166" y="96" width="68" height="218" fill="none" stroke="#0E0C0A" stroke-width="2.5"/>
      <polygon points="170,310 230,310 290,400 110,400" fill="#F2D88A" opacity="0.22"/>
    `,
  },

  sundown: {
    name: "Sundown",
    oneLiner: "Cross-cover at midnight.",
    tag: "06 · IN PROGRESS",
    verb: "After dusk.",
    sub: "This room is being built.",
    href: null,
    external: false,
    bg: "#2a1f3a",
    color: "#d4c8e8",
    tagColor: "#d4c8e8",
    subColor: "#9c8eb5",
    glyph: `
      <rect x="0" y="260" width="400" height="140" fill="#1a1326"/>
      <line x1="0" y1="260" x2="400" y2="260" stroke="#EF9F27" stroke-width="1" opacity="0.5"/>
      <circle cx="200" cy="260" r="72" fill="none" stroke="#EF9F27" stroke-width="2.5" opacity="0.45"/>
      <circle cx="200" cy="260" r="48" fill="none" stroke="#EF9F27" stroke-width="2" opacity="0.3"/>
    `,
  },

  margin: {
    name: "Margin",
    oneLiner: "The findings are in the report. Margin asks if they belong on the problem list.",
    tag: "05 · LIVE",
    verb: "In the margin.",
    sub: "The findings are in the report. Margin asks if they belong on the problem list.",
    href: "/margin",
    external: false,
    bg: "#f1ede3",
    color: "#2c2c2a",
    tagColor: "#5f5e5a",
    subColor: "#5f5e5a",
    glyph: `
      <line x1="80" y1="130" x2="290" y2="130" stroke="#5f5e5a" stroke-width="1.2" opacity="0.5"/>
      <line x1="80" y1="170" x2="290" y2="170" stroke="#5f5e5a" stroke-width="1.2" opacity="0.5"/>
      <line x1="80" y1="210" x2="290" y2="210" stroke="#5f5e5a" stroke-width="1.2" opacity="0.5"/>
      <line x1="80" y1="250" x2="290" y2="250" stroke="#5f5e5a" stroke-width="1.2" opacity="0.5"/>
      <line x1="80" y1="290" x2="260" y2="290" stroke="#5f5e5a" stroke-width="1.2" opacity="0.5"/>
      <circle cx="335" cy="220" r="12" fill="none" stroke="#A32D2D" stroke-width="2.5" opacity="0.55"/>
      <line x1="335" y1="220" x2="358" y2="195" stroke="#A32D2D" stroke-width="2.5" stroke-linecap="round" opacity="0.55"/>
    `,
  },

  daybreak: {
    name: "Daybreak",
    oneLiner: "The hour before rounds.",
    tag: "07 · LIVE",
    verb: "Before sunrise.",
    sub: "The hour before rounds.",
    href: "/daybreak",
    external: false,
    bg: "#d8e3ef",
    color: "#2c3e50",
    tagColor: "#5f6e7d",
    subColor: "#5f6e7d",
    glyph: `
      <rect x="0" y="260" width="400" height="140" fill="#b8c9d9"/>
      <line x1="0" y1="260" x2="400" y2="260" stroke="#7a8fa3" stroke-width="1"/>
      <circle cx="200" cy="260" r="64" fill="none" stroke="#FAEEDA" stroke-width="2.5"/>
      <circle cx="200" cy="260" r="42" fill="none" stroke="#FAEEDA" stroke-width="2"/>
    `,
  },

  scribe: {
    name: "Scribe",
    oneLiner: "The second view.",
    tag: "08 · POSITION",
    verb: "Scribe.",
    sub: "A position from the lab.",
    href: null,
    external: false,
    bg: "#B8C2B0",
    color: "#2A2E26",
    tagColor: "#2A2E26",
    subColor: "#4A5448",
    glyph: `
      <g transform="rotate(-8 280 270)">
        <ellipse cx="280" cy="240" rx="42" ry="58" fill="#2A2E26" stroke="#2A2E26" stroke-width="2"/>
        <line x1="248" y1="220" x2="312" y2="220" stroke="#B8C2B0" stroke-width="1"/>
        <line x1="246" y1="235" x2="314" y2="235" stroke="#B8C2B0" stroke-width="1"/>
        <line x1="246" y1="250" x2="314" y2="250" stroke="#B8C2B0" stroke-width="1"/>
        <line x1="246" y1="265" x2="314" y2="265" stroke="#B8C2B0" stroke-width="1"/>
        <line x1="248" y1="280" x2="312" y2="280" stroke="#B8C2B0" stroke-width="1"/>
        <circle cx="280" cy="295" r="2.5" fill="#C25A3B"/>
        <rect x="265" y="305" width="30" height="12" fill="#2A2E26"/>
        <line x1="280" y1="317" x2="280" y2="370" stroke="#2A2E26" stroke-width="2" stroke-linecap="round"/>
      </g>
      <line x1="215" y1="378" x2="305" y2="378" stroke="#2A2E26" stroke-width="2" stroke-linecap="round"/>
    `,
  },

  reserve: {
    name: "Reserve",
    // Reserve-only browser-tab title override (de-dashed). Other rooms have no
    // title field, so they fall back to the shared default title, unchanged.
    title: "Reserve: Floviken",
    oneLiner: "The same oxidant drug: cleared by one red cell, fatal to another.",
    tag: "09 · LIVE",
    verb: "The same drug, a different outcome.",
    sub: "A red cell spending its reserve.",
    href: "/reserve",
    external: false,
    bg: "#2a1416",
    color: "#e8cfca",
    tagColor: "#c98f88",
    subColor: "#c98f88",
    glyph: `
      <ellipse cx="172" cy="200" rx="112" ry="112" fill="#7a1f2b" opacity="0.22"/>
      <ellipse cx="172" cy="200" rx="112" ry="112" fill="none" stroke="#d8786a" stroke-width="2" opacity="0.6"/>
      <ellipse cx="172" cy="200" rx="48" ry="36" fill="#2a1416"/>
      <ellipse cx="172" cy="200" rx="48" ry="36" fill="none" stroke="#d8786a" stroke-width="1.4" opacity="0.5"/>
      <rect x="300" y="128" width="28" height="144" rx="6" fill="none" stroke="#d8786a" stroke-width="2" opacity="0.5"/>
      <rect x="305" y="208" width="18" height="59" rx="4" fill="#d8786a" opacity="0.55"/>
    `,
  },

  mirage: {
    name: "Mirage",
    oneLiner: "Does the model read the data, or recite the literature?",
    tag: "10 · LIVE",
    verb: "Read the result.",
    sub: "A null result, published anyway.",
    href: "/mirage",
    external: false,
    bg: "#2E2419",
    color: "#E4D5BC",
    tagColor: "#E4D5BC",
    subColor: "#A8937A",
    glyph: `
      <circle cx="200" cy="168" r="46" fill="#E0A85C" opacity="0.85"/>
      <line x1="70" y1="214" x2="330" y2="214" stroke="#A8937A" stroke-width="1.4" opacity="0.55"/>
      <rect x="156" y="226" width="88" height="7" rx="3.5" fill="#E0A85C" opacity="0.5"/>
      <rect x="148" y="243" width="104" height="6" rx="3" fill="#E0A85C" opacity="0.36"/>
      <rect x="164" y="259" width="72" height="6" rx="3" fill="#E0A85C" opacity="0.26"/>
      <rect x="140" y="275" width="120" height="5" rx="2.5" fill="#E0A85C" opacity="0.17"/>
      <rect x="170" y="290" width="60" height="5" rx="2.5" fill="#E0A85C" opacity="0.1"/>
    `,
  },

  abyss: {
    name: "Abyss",
    oneLiner: "Using AI to search deep-sea video for undescribed species.",
    tag: "11 · EXPLORATION",
    verb: "Open the observatory",
    sub: "AI video analysis · North Pacific",
    href: "https://abyss-expedition-lab.familiarlamp32.chatgpt.site/",
    external: true,
    bg: "#0C2034",
    color: "#E2F3F4",
    tagColor: "#B5D9DD",
    subColor: "#B5D9DD",
    glyph: `
      <g fill="#B5E5EC" opacity=".45">
        <circle cx="87" cy="147" r="2"/><circle cx="318" cy="120" r="1.5"/>
        <circle cx="274" cy="53" r="1.3"/><circle cx="97" cy="225" r="1.5"/>
        <circle cx="325" cy="212" r="2.2"/><circle cx="292" cy="260" r="1.2"/>
        <circle cx="142" cy="66" r="1.6"/><circle cx="75" cy="251" r="1"/>
        <circle cx="263" cy="133" r="1.4"/><circle cx="43" cy="188" r="1.5"/>
      </g>
      <g transform="translate(207 178) rotate(12)">
        <path d="M0 -87 C-78 -108 -84 78 -9 95 Q0 97 9 95 C84 78 78 -108 0 -87Z" fill="#63B8C2" fill-opacity=".08" stroke="#90D1DF" stroke-width="1.6" stroke-opacity=".7"/>
        <g fill="none" stroke-linecap="round">
          <path d="M-9 -87 C-44 -81 -52 63 -9 94 M9 -87 C44 -81 52 63 9 94" stroke="#A3DCE4" stroke-width="2.7" stroke-dasharray=".8 5"/>
          <path d="M-10 -81 C-20 -33 -28 42 -8 91 M10 -81 C20 -33 28 42 8 91" stroke="#759CAB" stroke-width="1.5"/>
          <path d="M0 -78 V-10" stroke="#A3C4C9" stroke-width="1.6"/>
          <path d="M-42 -52 Q-58 -16 -48 25 M42 -52 Q58 -16 48 25" stroke="#78E3DA" stroke-width="3.2" stroke-dasharray=".6 6"/>
          <path d="M-47 31 Q-42 50 -31 67 M47 31 Q42 50 31 67" stroke="#E9BF83" stroke-width="2.8" stroke-dasharray=".5 6"/>
        </g>
        <path d="M0 -20 C-9 -2 -1 63 0 73 C1 63 9 -2 0 -20Z" fill="#F08769" opacity=".88"/>
        <path d="M-5 -14 Q-12 -31 -23 -33 C-12 -9 -28 4 -14 14 Q-4 18 -10 1 Q-1 -6 -5 -14Z M5 -14 Q12 -31 23 -33 C12 -9 28 4 14 14 Q4 18 10 1 Q1 -6 5 -14Z" fill="#D6F1F4"/>
      </g>
    `,
  },

  signal: {
    name: "Send a signal",
    oneLiner: "Working on something nearby? Let’s talk.",
    tag: "· SIGNAL",
    verb: "Send the signal.",
    sub: "richard@floviken.se",
    href: "mailto:richard@floviken.se",
    external: false,
    bg: "#14323A",
    color: "#D6E3E6",
    tagColor: "#F2D88A",
    subColor: "#9CB6BC",
    glyph: `
      <rect x="0" y="310" width="400" height="90" fill="#0B2228"/>
      <line x1="0" y1="310" x2="400" y2="310" stroke="#1E4750" stroke-width="0.8"/>
      <polygon points="60,310 100,310 110,360 50,360" fill="#0B2228" stroke="#5D8189" stroke-width="1.1"/>
      <rect x="68" y="190" width="24" height="120" fill="#0B2228" stroke="#5D8189" stroke-width="1.1"/>
      <rect x="62" y="170" width="36" height="20" fill="#0B2228" stroke="#5D8189" stroke-width="1"/>
      <polygon points="62,170 98,170 80,148" fill="#0B2228" stroke="#5D8189" stroke-width="1"/>
      <circle cx="80" cy="180" r="4" fill="#F2D88A" opacity="0.98"/>
      <circle cx="80" cy="180" r="10" fill="#F2D88A" opacity="0.35"/>
      <circle cx="80" cy="180" r="20" fill="#F2D88A" opacity="0.12"/>
      <polygon points="86,176 400,80 400,200 86,184" fill="#F2D88A" opacity="0.18"/>
      <polygon points="86,180 400,200 400,150 86,182" fill="#F2D88A" opacity="0.1"/>
      <line x1="0" y1="328" x2="400" y2="328" stroke="#1E4750" stroke-width="0.6" opacity="0.6"/>
      <line x1="0" y1="350" x2="400" y2="350" stroke="#1E4750" stroke-width="0.6" opacity="0.45"/>
      <line x1="0" y1="372" x2="400" y2="372" stroke="#1E4750" stroke-width="0.6" opacity="0.3"/>
    `,
  },
};

export function tileMetadata(slug, overrides = {}) {
  const t = tiles[slug];
  if (!t) return null;
  const url = `https://floviken.se/${slug}`;
  const ogImage = `https://floviken.se/og/${slug}.png`;
  const title = overrides.title || t.title || `${t.name} — Floviken`;
  const description = overrides.description || t.oneLiner;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: "Floviken",
      type: "website",
      images: [{ url: ogImage, width: 1200, height: 627, alt: t.name }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}
