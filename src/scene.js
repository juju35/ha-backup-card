// ---------------------------------------------------------------------------
// The room of the illustrated header: an archive room
// ---------------------------------------------------------------------------

const sceneR = (x, y, w, h, fill, r = 0, extra = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"${r ? ` rx="${r}"` : ""} ${extra}/>`;
const sceneP = (d, fill, extra = "") => `<path d="${d}" fill="${fill}" ${extra}/>`;
const sceneL = (d, stroke, w = 1, extra = "") =>
  `<path d="${d}" stroke="${stroke}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
const sceneO = (x, y, r, fill, extra = "") => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${extra}/>`;
const sceneSeq = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");

// The link from the server to the cloud (the packets follow it).
export const BK_LINK = "M335 33 Q342 13 356 15 Q372 17 386 28";
// The right end of a 430 × 80 room (viewBox 200 0 230 80), its left part cropped on a narrow card. `state`: ok, running,
// late, failed or idle; `uid` keeps each card's ids apart on a page with several cards.
export const bkSceneSvg = (state, uid, night) => {
  const k = (day, dark) => (night ? dark : day);
  const labels = ["#5b8fd0", "#6bb0a0", "#d9a23f", "#c96a5a"];
  const tape = (r, i) => {
    const [x, y] = [229 + i * 11.5, [10, 33, 56][r] + 4];
    if (state === "failed" && r === 1 && i === 2) return `<g class="bk-tape">${sceneR(x, y, 10, 16, "#e5383b", 1)}${sceneL(`M${x + 3} ${y + 5}l4 4M${x + 7} ${y + 5}l-4 4`, "#fff", 1.3)}</g>`;
    return `<g class="bk-tape">${sceneR(x, y, 10, 16, labels[(i + r) % 4], 1)}${sceneR(x + 2, y + 3, 6, 4, "#fff", 0.5)}</g>`;
  };
  const leds = sceneSeq(
    4,
    (i) =>
      `<rect class="bk-bay" x="320" y="${38 + i * 10}" width="26" height="7.5" rx="1"/><rect class="bk-slot2" x="329" y="${41 + i * 10}" width="13" height="1.6" rx=".8"/><circle class="bk-led${
        state === "failed" && i === 1 ? " bad" : ""
      }" cx="324" cy="${41.8 + i * 10}" r="1.3" style="animation-delay:${(i * 0.3).toFixed(1)}s"/>`,
  );
  const packets =
    state === "running"
      ? sceneSeq(3, (i) => `<rect class="bk-pk" x="-2.6" y="-2.6" width="5.2" height="5.2" rx="1" style="animation-delay:-${(i * 0.6).toFixed(1)}s;--d:${25 + i * 25}%"/>`)
      : "";
  const mark = (cls, x, y) => `<g class="bk-mark ${cls}" transform="translate(${x} ${y})"><circle r="7"/><path class="bk-mark-line" d="M0 -3.4v3.8M0 3v.3"/></g>`;
  const badge =
    {
      ok: '<g class="bk-mark ok" transform="translate(418 42)"><circle r="7"/><path class="bk-mark-line" d="M-3 0l2 2 3.9-4"/></g>',
      running:
        '<g class="bk-mark active" transform="translate(418 42)"><circle r="7"/><g class="bk-turn"><circle r="3.4" fill="none"/><path class="bk-mark-line" d="M0 -3.2a3.2 3.2 0 1 1 -3.2 3.2"/></g></g>',
      failed: mark("crit blink", 356, 15),
      late: mark("warn", 356, 15),
    }[state] || "";
  const sky = night
    ? [[382, 13, 0.7], [396, 10, 0.5], [418, 13, 0.6], [380, 40, 0.5]].map(([x, y, r]) => `<circle class="bk-star" cx="${x}" cy="${y}" r="${r}"/>`).join("") + sceneO(416, 15, 3.4, "#f1ecd2")
    : sceneO(415, 15, 4, "#ffc62e") + sceneO(415, 15, 7.5, "#ffdf70", 'opacity=".35"');
  return `<svg class="bk-scene" viewBox="200 0 230 80" preserveAspectRatio="xMaxYMax slice" aria-hidden="true" focusable="false">
    <defs><clipPath id="bk-win-${uid}"><rect x="373" y="7" width="52" height="42"/></clipPath>
    <linearGradient id="bk-sky-${uid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${k("#8fcbf3", "#14233f")}"/><stop offset="1" stop-color="${k("#dff2fd", "#2a406a")}"/></linearGradient></defs>
    ${sceneR(224, 6, 66, 74, k("#7b8794", "#4a5563"), 1.5)}${[10, 33, 56].map((y, r) => sceneR(227, y, 60, 20, k("#dfe5ea", "#2f3945")) + sceneSeq(5, (i) => tape(r, i))).join("")}
    <rect class="bk-frame" x="370" y="4" width="58" height="48" rx="1"/>${sceneR(373, 7, 52, 42, `url(#bk-sky-${uid})`)}
    <g clip-path="url(#bk-win-${uid})">${sky}</g>
    <g transform="translate(371.5 7) scale(1.12)"><path class="bk-cloud ${state}" d="M14 22a8 8 0 0 1 15 -3a6 6 0 0 1 6 10h-23a6 6 0 0 1 2 -7z"/><path d="M19 26a5 5 0 0 1 6 -3.5M28 27a5 5 0 0 1 5 -4" fill="none" stroke="${k("#b7cfe6", "#9fb4d8")}" stroke-width="1.1" stroke-linecap="round"/></g>
    <path class="bk-link ${state}" d="${BK_LINK}"/>${packets}
    <rect class="bk-server" x="316" y="33" width="34" height="47" rx="2"/>${leds}
    <rect class="bk-disk" x="354" y="63" width="17" height="17" rx="2"/><rect class="bk-disk-top" x="357" y="66" width="11" height="2.2" rx="1"/><circle class="bk-led" cx="362.5" cy="75" r="1.2"/>
    ${sceneR(382, 62, 40, 18, k("#c99a68", "#6b4d35"), 1)}${sceneL("M382 71H422", k("#a87447", "#4f3827"), 1)}${sceneR(396, 65.5, 12, 3.5, k("#fff", "#c4cbd3"), 0.6)}
    ${badge}
  </svg>`;
};
