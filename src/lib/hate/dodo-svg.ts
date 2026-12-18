/** Dodo the panda, drawn as SVG markup so the same art serves the page and the certificate image. */
export type DodoMood = "sleepy" | "bored" | "sarcastic" | "asleep" | "impressed";

const INK = "#2B2D42";
const FUR = "#FFFDF8";
const SAGE = "#A3B18A";
const TERRA = "#E07A5F";
const CREAM = "#F8F5F0";

type Eye = "open" | "half" | "closed";

function eye(cx: number, cy: number, kind: Eye): string {
  if (kind === "closed")
    return `<path d="M${cx - 7} ${cy} Q${cx} ${cy + 6} ${cx + 7} ${cy}" fill="none" stroke="${FUR}" stroke-width="2.6" stroke-linecap="round"/>`;
  if (kind === "half")
    return `<path d="M${cx - 7} ${cy} A7 7 0 0 0 ${cx + 7} ${cy} Z" fill="${FUR}"/><path d="M${cx - 3.5} ${cy} A3.5 3.5 0 0 0 ${cx + 3.5} ${cy} Z" fill="${INK}"/><path d="M${cx - 8} ${cy} H${cx + 8}" stroke="${FUR}" stroke-width="2" stroke-linecap="round"/>`;
  return `<circle cx="${cx}" cy="${cy}" r="7" fill="${FUR}"/><circle cx="${cx}" cy="${cy + 1}" r="3.6" fill="${INK}"/><circle cx="${cx + 1.5}" cy="${cy - 1}" r="1.2" fill="${FUR}"/>`;
}

const FACE: Record<DodoMood, { l: Eye; r: Eye; mouth: string; extra: string }> = {
  sleepy: { l: "half", r: "half", mouth: `<path d="M94 106 Q100 109 106 106" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>`, extra: "" },
  bored: { l: "half", r: "half", mouth: `<path d="M92 107 H108" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>`, extra: "" },
  sarcastic: {
    l: "half",
    r: "open",
    mouth: `<path d="M92 107 Q102 111 110 102" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>`,
    extra: `<path d="M108 54 Q118 47 129 53" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`,
  },
  asleep: {
    l: "closed",
    r: "closed",
    mouth: `<ellipse cx="100" cy="107" rx="3.2" ry="2.4" fill="${INK}"/>`,
    extra: `<g fill="${TERRA}" font-family="Fraunces, Georgia, serif" font-weight="700"><text x="150" y="44" font-size="20">z</text><text x="164" y="28" font-size="15">z</text><text x="175" y="16" font-size="11">z</text></g>`,
  },
  impressed: { l: "open", r: "open", mouth: `<ellipse cx="100" cy="107" rx="4" ry="5" fill="${INK}"/>`, extra: "" },
};

export function dodoSvg(mood: DodoMood): string {
  const f = FACE[mood];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" role="img" aria-hidden="true">
<ellipse cx="100" cy="188" rx="84" ry="8" fill="${INK}" opacity=".08"/>
<g stroke="${INK}" stroke-width="2.5" stroke-linejoin="round">
<rect x="6" y="172" width="46" height="11" rx="2" fill="${SAGE}"/>
<rect x="10" y="161" width="40" height="11" rx="2" fill="${TERRA}" transform="rotate(-7 30 166)"/>
<rect x="150" y="174" width="44" height="10" rx="2" fill="${INK}"/>
<g transform="rotate(24 172 158)"><rect x="152" y="150" width="20" height="15" rx="2" fill="${CREAM}"/><rect x="172" y="150" width="20" height="15" rx="2" fill="${CREAM}"/><path d="M152 150 L172 154 L192 150" fill="none"/></g>
</g>
<ellipse cx="72" cy="183" rx="17" ry="10" fill="${INK}"/><ellipse cx="128" cy="183" rx="17" ry="10" fill="${INK}"/>
<ellipse cx="100" cy="150" rx="50" ry="38" fill="${FUR}" stroke="${INK}" stroke-width="3"/>
<ellipse cx="56" cy="142" rx="13" ry="23" fill="${INK}" transform="rotate(18 56 142)"/>
<ellipse cx="144" cy="142" rx="13" ry="23" fill="${INK}" transform="rotate(-18 144 142)"/>
<g transform="rotate(-8 100 152)" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"><rect x="78" y="140" width="44" height="28" rx="3" fill="${SAGE}"/><path d="M100 140 V168" /><path d="M84 148 H95 M84 155 H95 M105 148 H116 M105 155 H116" stroke-width="1.6" stroke-linecap="round"/></g>
<circle cx="62" cy="40" r="15" fill="${INK}"/><circle cx="138" cy="40" r="15" fill="${INK}"/>
<circle cx="100" cy="78" r="46" fill="${FUR}" stroke="${INK}" stroke-width="3"/>
<ellipse cx="82" cy="76" rx="13" ry="16" fill="${INK}" transform="rotate(-16 82 76)"/>
<ellipse cx="118" cy="76" rx="13" ry="16" fill="${INK}" transform="rotate(16 118 76)"/>
${eye(83, 78, f.l)}${eye(117, 78, f.r)}
<circle cx="68" cy="98" r="6" fill="${TERRA}" opacity=".45"/><circle cx="132" cy="98" r="6" fill="${TERRA}" opacity=".45"/>
<ellipse cx="100" cy="96" rx="6" ry="4" fill="${INK}"/>
${f.mouth}${f.extra}
</svg>`;
}

export const dodoDataUrl = (mood: DodoMood) => `data:image/svg+xml;charset=utf-8,${encodeURIComponent(dodoSvg(mood))}`;
