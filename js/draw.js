// The shapes the maps are drawn with: floors, houses, trees, fire and so on.
const tone = {
    0: "#7f7050",
    1: "#a99668",
    2: "#cbb988",
    s: "#b7a473",
    g: "#7f9a4c",
    p: "#d8c48f",
    w: "#a5713f",
    c: "#cdbca8",
    r: "#a5444a",
  },
  RED = "#e23b2e",
  BLUE = "#49b3ea";
const slab = ([x, y, w, h, k]) =>
  `<rect x="${x}" y="${y + 9}" width="${w}" height="${h}" fill="#0c0c0c"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${tone[k]}"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#${"swr".includes(k) ? "step" : "tile"})"/>`;
const flat = ([x, y, w, h, k]) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="${tone[k]}"/>${k == "w" ? `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#step)"/>` : ""}`;
const dash = (a) =>
  a
    .map(
      ([x, y, w, h]) =>
        `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#5e5238" fill-opacity=".55" stroke="#2a2617" stroke-width="2.5" stroke-dasharray="7 5"/>`,
    )
    .join("");
const save = (x, y) =>
  `<ellipse cx="${x}" cy="${y}" rx="17" ry="11" fill="none" stroke="#c2247a" stroke-width="4"/><path d="M${x} ${y - 24}l7 12-7 14-7-14z" fill="#ff5fa8" stroke="#7d1149" stroke-width="2"/>`;
const man = (x, y, c) =>
  `<circle cx="${x}" cy="${y - 9}" r="7" fill="#eed6b0" stroke="#26231a" stroke-width="2"/><path d="M${x - 9} ${y + 12}q0-14 9-14t9 14z" fill="${c}" stroke="#26231a" stroke-width="2"/>`;
const fire = (x, y, s = 1) =>
  `<g transform="translate(${x} ${y})scale(${s})"><path d="M0 14C-16 14-16-2-6-14-5-6-1-7 1-20 13-10 16 14 0 14z" fill="#f0652a" stroke="#5c1a0a" stroke-width="2"/><path d="M0 12C-8 12-7 2 0-6 7 2 8 12 0 12z" fill="#ffd45e"/></g>`;
const ladder = (x, y) =>
  `<path d="M${x - 7} ${y - 18}v36M${x + 7} ${y - 18}v36M${x - 7} ${y - 9}h14M${x - 7} ${y}h14M${x - 7} ${y + 9}h14" stroke="#4a2a1a" stroke-width="4"/>`;
const house = (x, y, w, c) =>
  `<rect x="${x - w / 2 + 6}" y="${y - 38}" width="${w - 12}" height="44" fill="#1a1c12" opacity=".5"/><rect x="${x - w / 2 + 6}" y="${y - 38}" width="${w - 12}" height="38" fill="#e6d3a6" stroke="#2a2617" stroke-width="2.5"/><path d="M${x - w / 2 - 4} ${y - 34}L${x - w / 2 + 14} ${y - 70}H${x + w / 2 - 14}L${x + w / 2 + 4} ${y - 34}z" fill="${c}" stroke="#2a2617" stroke-width="2.5"/><path d="M${x - w / 2 + 4} ${y - 46}H${x + w / 2 - 4}M${x - w / 2 + 10} ${y - 58}H${x + w / 2 - 10}" stroke="#000" stroke-opacity=".2" stroke-width="3"/><rect x="${x - 9}" y="${y - 24}" width="18" height="24" fill="#6b4122" stroke="#2a2617" stroke-width="2"/>`;
const tree = (x, y) =>
  `<rect x="${x - 3}" y="${y - 6}" width="6" height="14" fill="#5a3a1e"/><circle cx="${x}" cy="${y - 16}" r="15" fill="#33481f"/><circle cx="${x - 4}" cy="${y - 20}" r="9" fill="#4a6a2c"/>`;
const peak = (x, y, s) =>
  `<path d="M${x - s} ${y}L${x - s * 0.2} ${y - s * 1.2}L${x + s * 0.1} ${y - s * 0.9}L${x + s * 0.3} ${y - s * 1.05}L${x + s} ${y}z" fill="#8b7a5e" stroke="#2a2617" stroke-width="2.5"/><path d="M${x - s * 0.2} ${y - s * 1.2}L${x + s * 0.1} ${y - s * 0.9}L${x + s * 0.3} ${y - s * 1.05}L${x + s} ${y}H${x + s * 0.1}z" fill="#5f5140"/>`;
const beast = (x, y) =>
  `<g transform="translate(${x - 402} ${y - 184})"><path d="M402 162l-16-16 4 24-6 14 12 22h22l12-22-6-14 4-24-16 16z" fill="#7c1f33" stroke="#2a0810" stroke-width="3"/><path d="M396 184l8 4M418 184l-8 4" stroke="#ffd45e" stroke-width="4"/></g>`;
const roads = (a, w) =>
  `<g fill="none" stroke-linejoin="round" stroke-linecap="round">${[
    ["#2f3a1d", w + 7],
    ["#d8c48f", w],
  ]
    .map(([c, s]) => a.map((d) => `<path d="${d}" stroke="${c}" stroke-width="${s}"/>`).join(""))
    .join("")}</g>`;
const all = (f, a) => a.map((x) => f(...x)).join("");
// squeeze: [from, to, factor] shortens empty stretches of a tall map so it fits one screen
const squeeze = (a) => (y) =>
  +a.reduce((o, [f, t, k]) => o - (1 - k) * Math.max(0, Math.min(y, t) - f), y).toFixed(1);
const wr = (f, [x, y, w, h, k]) => [x, f(y), w, +(f(y + h) - f(y)).toFixed(1), k],
  mv = (f, y, m) => `<g transform="translate(0 ${(f(y) - y).toFixed(1)})">${m}</g>`;
