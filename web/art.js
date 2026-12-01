/* Illustrations for the whole demo. Inline SVG only: soft gradients, rim light, glow, ground shadows and big expressive eyes. */
(function () {
  let n = 0;
  const uid = p => `${p}${++n}`;
  const blur = (id, sd) => `<filter id="${id}" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="${sd}"/></filter>`;
  const shadow = (id, cx, cy, rx, ry) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#1a0b2e" opacity=".28" filter="url(#${id})"/>`;

  // A big glossy eye: dark pupil, two highlights.
  const eye = (cx, cy, r, ink) => `
    <ellipse cx="${cx}" cy="${cy}" rx="${r}" ry="${r * 1.2}" fill="${ink}"/>
    <circle cx="${cx + r * 0.35}" cy="${cy - r * 0.4}" r="${r * 0.38}" fill="#fff"/>
    <circle cx="${cx - r * 0.3}" cy="${cy + r * 0.45}" r="${r * 0.18}" fill="#fff" opacity=".85"/>`;

  function monk() {
    const id = uid("mk"), g = uid("mkg"), s = uid("mks"), r = uid("mkr");
    return `<svg viewBox="0 0 140 136" role="img" aria-label="monk">
      <defs>
        <linearGradient id="${g}" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stop-color="#c3aaff"/><stop offset="1" stop-color="#5a3fb0"/></linearGradient>
        <radialGradient id="${s}" cx=".38" cy=".32" r=".75"><stop offset="0" stop-color="#fff1dc"/><stop offset="1" stop-color="#f0a987"/></radialGradient>
        <linearGradient id="${r}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff4c2" stop-opacity="0"/><stop offset="1" stop-color="#fff4c2" stop-opacity=".9"/></linearGradient>
        ${blur(id, 3)}
      </defs>
      ${shadow(id, 70, 128, 46, 6)}
      <path d="M22 128 C16 90 34 58 70 56 C106 58 124 90 118 128 Z" fill="url(#${g})"/>
      <path d="M96 66 C118 80 122 108 116 128" fill="none" stroke="url(#${r})" stroke-width="3" stroke-linecap="round"/>
      <path d="M44 84 Q70 96 96 84" fill="none" stroke="#ffd27a" stroke-width="5" stroke-linecap="round"/>
      <circle cx="70" cy="46" r="29" fill="url(#${s})"/>
      <path d="M40 44 C36 12 104 12 100 44 C92 30 48 30 40 44Z" fill="url(#${g})"/>
      <circle cx="70" cy="22" r="4" fill="#f0a987"/>
      ${eye(58, 48, 4.6, "#2a1640")}${eye(82, 48, 4.6, "#2a1640")}
      <ellipse cx="50" cy="60" rx="6" ry="3.6" fill="#ff8fb4" opacity=".65"/>
      <ellipse cx="90" cy="60" rx="6" ry="3.6" fill="#ff8fb4" opacity=".65"/>
      <path d="M62 62 Q70 68 78 62" fill="none" stroke="#7a3a4f" stroke-width="2.6" stroke-linecap="round"/>
      <g transform="rotate(-24 110 92)"><rect x="98" y="88" width="40" height="6" rx="3" fill="#ffd27a"/><path d="M98 91 L86 94 L98 97Z" fill="#fff4e0"/></g>
    </svg>`;
  }

  function ghost() {
    const id = uid("gh"), g = uid("ghg"), s = uid("ghs");
    return `<svg viewBox="0 0 140 136" role="img" aria-label="ghost curator">
      <defs>
        <radialGradient id="${g}" cx=".4" cy=".3" r=".8"><stop offset="0" stop-color="#ffffff"/><stop offset=".6" stop-color="#d9ccff"/><stop offset="1" stop-color="#9d86ea"/></radialGradient>
        <radialGradient id="${s}" cx=".5" cy=".5" r=".6"><stop offset="0" stop-color="#9d86ea" stop-opacity=".0"/><stop offset="1" stop-color="#9d86ea" stop-opacity=".5"/></radialGradient>
        ${blur(id, 4)}
      </defs>
      ${shadow(id, 70, 128, 38, 5)}
      <path d="M26 116 C18 70 26 26 70 24 C114 26 122 70 114 116 L102 106 L90 118 L78 106 L70 118 L62 106 L50 118 L38 106 Z" fill="url(#${g})" stroke="#c9b6ff" stroke-width="1.5"/>
      <ellipse cx="70" cy="70" rx="48" ry="44" fill="url(#${s})"/>
      ${eye(56, 62, 7.5, "#2a1640")}${eye(84, 62, 7.5, "#2a1640")}
      <ellipse cx="44" cy="78" rx="7" ry="4" fill="#ff9ec0" opacity=".7"/>
      <ellipse cx="96" cy="78" rx="7" ry="4" fill="#ff9ec0" opacity=".7"/>
      <path d="M60 84 Q70 94 80 84" fill="none" stroke="#2a1640" stroke-width="3" stroke-linecap="round"/>
      <path d="M62 102 L70 98 L78 102 L70 108Z" fill="#ff7a6b"/>
      <path d="M70 102 L62 96 L62 108Z M70 102 L78 96 L78 108Z" fill="#ffc247"/>
    </svg>`;
  }

  function pulse() {
    const id = uid("pl"), g = uid("plg"), l = uid("pll");
    return `<svg viewBox="0 0 150 136" role="img" aria-label="telescope Pulse">
      <defs>
        <linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe38a"/><stop offset=".55" stop-color="#ffb347"/><stop offset="1" stop-color="#e5793a"/></linearGradient>
        <radialGradient id="${l}" cx=".38" cy=".35" r=".7"><stop offset="0" stop-color="#e8fbff"/><stop offset=".5" stop-color="#6fd8ff"/><stop offset="1" stop-color="#2d6fd6"/></radialGradient>
        ${blur(id, 4)}
      </defs>
      <circle cx="118" cy="38" r="44" fill="#6fd8ff" opacity=".22" filter="url(#${id})"/>
      ${shadow(id, 74, 130, 40, 5)}
      <g transform="rotate(-24 70 62)">
        <rect x="18" y="46" width="88" height="32" rx="16" fill="url(#${g})"/>
        <rect x="26" y="52" width="60" height="6" rx="3" fill="#fff" opacity=".35"/>
        <circle cx="108" cy="62" r="22" fill="url(#${l})"/>
        <circle cx="102" cy="55" r="5" fill="#fff" opacity=".8"/>
        ${eye(52, 62, 5, "#2a1640")}${eye(70, 62, 5, "#2a1640")}
        <path d="M54 72 Q61 77 68 72" fill="none" stroke="#2a1640" stroke-width="2.6" stroke-linecap="round"/>
        <ellipse cx="44" cy="72" rx="5" ry="3" fill="#ff9ec0" opacity=".7"/>
      </g>
      <path d="M62 86 L56 124 M78 86 L84 124 M70 86 L70 126" stroke="#b79cff" stroke-width="4" stroke-linecap="round"/>
      <path d="M22 18 l3 8 8 1 -6 5 2 8 -7-4 -7 4 2-8 -6-5 8-1z" fill="#ffe38a"/>
      <path d="M134 10 l2 5 5 1 -4 3 1 5 -4-3 -4 3 1-5 -4-3 5-1z" fill="#fff4c2"/>
    </svg>`;
  }

  // Cartoon painting built from symbols. Each work has its own sky, robe and glow.
  function painting(w) {
    const id = uid("pt"), sky = uid("sk"), robe = uid("rb"), halo = uid("ha"), gold = uid("gd"), lily = uid("li"), dove = uid("dv");
    const [c1, c2] = w.sky;
    const it = w.items;
    return `<svg viewBox="0 0 200 150" role="img" aria-label="${w.title.en}">
      <defs>
        <linearGradient id="${sky}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient>
        <linearGradient id="${robe}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${w.robe[0]}"/><stop offset="1" stop-color="${w.robe[1]}"/></linearGradient>
        <radialGradient id="${halo}" cx=".5" cy=".5" r=".5"><stop offset=".55" stop-color="#ffe38a" stop-opacity="0"/><stop offset=".8" stop-color="#ffd27a"/><stop offset="1" stop-color="#ffb347" stop-opacity=".2"/></radialGradient>
        <linearGradient id="${gold}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff0b0"/><stop offset="1" stop-color="#d9922e"/></linearGradient>
        <radialGradient id="${lily}" cx=".5" cy=".4" r=".6"><stop offset="0" stop-color="#fff4f8"/><stop offset="1" stop-color="#ff8fb4"/></radialGradient>
        <radialGradient id="${dove}" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#cfe6ff"/></radialGradient>
        ${blur(id, 3)}
      </defs>
      <rect width="200" height="150" fill="url(#${sky})"/>
      <circle cx="160" cy="36" r="30" fill="#fff6d0" opacity=".45" filter="url(#${id})"/>
      <path d="M0 118 Q50 100 100 116 T200 112 L200 150 L0 150Z" fill="#2a1640" opacity=".35"/>
      ${it.includes("lily") ? `<g>${[[160, 126, 0], [170, 118, 30], [152, 116, -25]].map(([x, y, a]) => `<ellipse cx="${x}" cy="${y}" rx="8" ry="5" fill="url(#${lily})" transform="rotate(${a} ${x} ${y})"/>`).join("")}</g>` : ""}
      <path d="M58 150 C58 104 80 86 100 86 C120 86 142 104 142 150Z" fill="url(#${robe})"/>
      <path d="M96 92 L100 150 M104 92 L100 150" stroke="#fff6e0" stroke-width="1.5" opacity=".4"/>
      <circle cx="100" cy="66" r="20" fill="#ffd9b8"/>
      <path d="M80 60 C80 42 120 42 120 60 C112 52 88 52 80 60Z" fill="${w.robe[1]}"/>
      ${eye(93, 68, 2.6, "#2a1640")}${eye(107, 68, 2.6, "#2a1640")}
      <ellipse cx="88" cy="74" rx="4" ry="2.4" fill="#ff8fb4" opacity=".6"/>
      <ellipse cx="112" cy="74" rx="4" ry="2.4" fill="#ff8fb4" opacity=".6"/>
      ${it.includes("halo") ? `<ellipse cx="100" cy="36" rx="30" ry="9" fill="url(#${halo})"/><ellipse cx="100" cy="36" rx="24" ry="6" fill="none" stroke="url(#${gold})" stroke-width="4.5"/>` : ""}
      ${it.includes("dove") ? `<g transform="translate(138 30)"><path d="M0 4 Q10 -8 22 0 Q14 6 0 4Z" fill="url(#${dove})" stroke="#9ec8f0" stroke-width=".8"/><path d="M8 2 Q4 -8 12 -6" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/></g>` : ""}
      ${it.includes("key") ? `<g stroke="url(#${gold})" stroke-width="5" fill="none" stroke-linecap="round"><circle cx="34" cy="112" r="8"/><path d="M42 112 H74 M66 112 V122 M74 112 V120"/></g>` : ""}
      ${it.includes("book") ? `<g><rect x="20" y="102" width="34" height="24" rx="3" fill="#4fd1a5"/><rect x="20" y="102" width="34" height="5" rx="2" fill="#2aa37b"/><path d="M24 112 H50 M24 118 H50" stroke="#e8fff6" stroke-width="1.4" opacity=".7"/></g>` : ""}
      <rect x="4" y="4" width="192" height="142" rx="6" fill="none" stroke="#ffd27a" stroke-width="4" opacity=".9"/>
    </svg>`;
  }

  // Scene thumbnails for the hall doors. Each is a glimpse of its room.
  function roomView(id) {
    const g = uid("rv"), b = uid("rb");
    if (id === "scriptorium") return `<svg viewBox="0 0 200 180" aria-hidden="true">
      <defs><radialGradient id="${g}" cx=".5" cy=".7" r=".8"><stop offset="0" stop-color="#ffd27a"/><stop offset="1" stop-color="#7a3f1d"/></radialGradient>${blur(b, 6)}</defs>
      <rect width="200" height="180" fill="url(#${g})"/>
      <rect x="20" y="30" width="160" height="10" rx="4" fill="#3a1f10" opacity=".6"/>
      <rect x="20" y="60" width="160" height="10" rx="4" fill="#3a1f10" opacity=".6"/>
      ${[30, 48, 66, 84, 102, 120, 138, 156].map((x, i) => `<rect x="${x}" y="${30 - (i % 3) * 6}" width="8" height="30" rx="2" fill="${["#c86b3c", "#8a5a2b", "#e0a24a"][i % 3]}"/>`).join("")}
      <rect x="60" y="112" width="80" height="42" rx="4" fill="#fff3d6" transform="rotate(-6 100 133)"/>
      <path d="M70 124 H124 M70 132 H124 M70 140 H112" stroke="#8a5a2b" stroke-width="2" transform="rotate(-6 100 133)"/>
      <circle cx="170" cy="150" r="22" fill="#ffe9a8" opacity=".5" filter="url(#${b})"/>
    </svg>`;
    if (id === "museum") return `<svg viewBox="0 0 200 180" aria-hidden="true">
      <defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e2fff4"/><stop offset="1" stop-color="#6fd8c0"/></linearGradient>${blur(b, 6)}</defs>
      <rect width="200" height="180" fill="url(#${g})"/>
      ${[24, 70, 116, 162].map(x => `<rect x="${x}" y="40" width="14" height="110" rx="6" fill="#ffffff" opacity=".7"/>`).join("")}
      <rect x="54" y="48" width="92" height="66" rx="6" fill="#ffd27a" stroke="#c98a2e" stroke-width="4"/>
      <circle cx="100" cy="80" r="14" fill="#fff4c2" filter="url(#${b})"/>
      <circle cx="100" cy="80" r="9" fill="#ffb8c8"/>
      <ellipse cx="100" cy="164" rx="90" ry="8" fill="#1e3b35" opacity=".2"/>
    </svg>`;
    return `<svg viewBox="0 0 200 180" aria-hidden="true">
      <defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1f1a5e"/><stop offset=".7" stop-color="#6a3fb8"/><stop offset="1" stop-color="#ff8fa3"/></linearGradient>${blur(b, 8)}</defs>
      <rect width="200" height="180" fill="url(#${g})"/>
      <circle cx="140" cy="60" r="46" fill="#7fd8ff" opacity=".35" filter="url(#${b})"/>
      <circle cx="60" cy="40" r="28" fill="#ff9ecb" opacity=".25" filter="url(#${b})"/>
      ${[[30, 30], [70, 18], [120, 26], [166, 46], [96, 62], [24, 84], [178, 100]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i % 2 ? 1.6 : 2.4}" fill="#fff4c2"/>`).join("")}
      <path d="M40 180 Q100 96 160 180Z" fill="#14103a"/>
      <rect x="88" y="108" width="24" height="18" rx="5" fill="#ffd27a"/>
    </svg>`;
  }

  window.ART = { monk, ghost, pulse, painting, roomView, eye, uid };
})();
