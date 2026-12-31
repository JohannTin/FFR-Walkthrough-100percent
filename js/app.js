// Icons: c chest, s sparkle, g gift from a person, t Tablet Shard, v Vision.
// Draws the maps, saves ticks, and runs the area menu and buttons.
const got = {};
for (const k in L) {
  got[k] = [];
  try {
    const saved = JSON.parse(localStorage.getItem("ffr-" + k));
    if (Array.isArray(saved)) got[k] = saved;
  } catch (e) {}
}
const icon = (t, x, y) =>
  t == "s"
    ? `<path d="M${x} ${y - 15}l4 11 11 4-11 4-4 11-4-11-11-4 11-4z" fill="#fff" stroke="#4d6b86" stroke-width="2"/>`
    : t == "t"
      ? `<path d="M${x - 11} ${y + 14}l-2-22 9-6 13 3 3 21-9 6z" fill="#8f8a80" stroke="#1c1a17" stroke-width="2.5" stroke-linejoin="round"/><path d="M${x - 6} ${y - 3}l12 2M${x - 5} ${y + 3}l11 2M${x - 5} ${y + 9}l7 1" stroke="#ffd75e" stroke-width="2.5"/>`
    : t == "v"
      ? `<path d="M${x} ${y - 18}l12 14-12 20-12-20z" fill="#8fd6ff" stroke="#12384f" stroke-width="2.5" stroke-linejoin="round"/><path d="M${x} ${y - 18}l4 14-4 20-4-20z" fill="#e6f7ff"/>`
    : t == "g"
      ? man(x, y + 2, "#7d9a5a")
      : `<path d="M${x - 15} ${y - 2}q0-13 15-13t15 13z" fill="#a85a2a" stroke="#2c1508" stroke-width="2.5"/><rect x="${x - 15}" y="${y - 2}" width="30" height="16" fill="#8a4520" stroke="#2c1508" stroke-width="2.5"/><rect x="${x - 4}" y="${y - 5}" width="8" height="10" fill="#f3cb62" stroke="#2c1508" stroke-width="1.5"/>`;
const words = (c, x, y, a, t) =>
  `<text class="${c}" text-anchor="${a || "middle"}">${t.map((l, i) => `<tspan x="${x}" y="${y + i * 25}">${l}</tspan>`).join("")}</text>`;
// The gold number on a chest or boss. The same gold marks the numbers in the notes.
const badge = (x, y, n, z = 1) =>
  `<g transform="translate(${x} ${y})scale(${z})"><circle r="14" fill="${n == "✓" ? "#6fbf5a" : "#f3cb62"}" stroke="#161616" stroke-width="3"/><text class="n" y="7" text-anchor="middle">${n}</text></g>`;
// A tap area of up to 90 units (44px on a phone), smaller where the next stop is close.
const hits = (s) => {
  const stops = [...L[s.list].map(([, x, y]) => [x, y]), ...s.mark];
  return L[s.list]
    .map(([, x, y], i) => {
      const near = Math.min(...stops.map(([X, Y], k) => (k == i ? 90 : Math.max(Math.abs(X - x), Math.abs(Y - y))))),
        w = Math.max(near, 40);
      return `<rect class="hit" data-k="${s.list}:${i}" x="${x - w / 2}" y="${y - w / 2}" width="${w}" height="${w}" fill="transparent"/>`;
    })
    .join("");
};
const pins = (s) =>
  L[s.list]
    .map(([n, x, y, , t, f], i) => {
      const d = got[s.list].includes(i),
        z = s.z,
        num = s.o ? s.o[i] : i + 1,
        [first, ...rest] = s.lab[i][3],
        own = s.num?.includes(i) ? `<tspan class="no">${num}</tspan> ` : "";
      return `<g class="pin${d ? " done" : ""}${f ? " gone" : ""}" role="checkbox" tabindex="0" aria-checked="${d}" aria-label="${num}. ${n}" data-k="${s.list}:${i}" data-stop="${num}"><rect x="${x - 26 * z}" y="${y - 26 * z}" width="${52 * z}" height="${48 * z}" rx="6" fill="transparent"/><g transform="translate(${x} ${y})scale(${z})translate(${-x} ${-y})"><g class="ic">${icon(t, x, y)}</g></g>${badge(x + 11 * z, y - 14 * z, d ? "✓" : num, s.bz)}${words("a", ...s.lab[i].slice(0, 3), [own + first, ...rest])}</g>`;
    })
    .join("");
const line = (p, w, c) => {
  const d = "M" + p.map((a) => a.join(" ")).join("L");
  let a = "";
  for (let i = 1; i < p.length; i++) {
    const [x, y] = p[i - 1],
      [X, Y] = p[i],
      l = Math.hypot(X - x, Y - y),
      t = (Math.atan2(Y - y, X - x) * 180) / Math.PI;
    if (l < (w > 7 ? 70 : 46)) continue;
    for (let k = 1, n = Math.max(1, Math.round(l / 170)); k <= n; k++) {
      const q = k / (n + 1);
      a += `<path d="M-9-11L11 0L-9 11z" transform="translate(${x + (X - x) * q} ${y + (Y - y) * q}) rotate(${t}) scale(${w / 6})" fill="${c}" stroke="#161616" stroke-width="2.5" stroke-linejoin="round"/>`;
    }
  }
  return `<path d="${d}" fill="none" stroke="#161616" stroke-width="${w + 4}" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round"/>${a}`;
};
const draw = () => {
  document.querySelectorAll("[data-o]").forEach((o) => {
    const s = S[o.dataset.o];
    o.innerHTML = `<svg viewBox="${s.v.join(" ")}" role="group" aria-label="Route map. Each numbered pickup can be ticked off.">${s.base()}${s.side.map((r) => line(r, 6, BLUE)).join("")}${s.all.map((r) => line(r, 7.5, RED)).join("")}${s.fix ? `<path d="${s.fix}" fill="none" stroke="${RED}" stroke-width="7.5" stroke-linejoin="round"/>` : ""}${s.sub.map(([x, y, t, a]) => words("b", x, y, a, [t])).join("")}${s.mark.map(([x, y, n, lx, ly, a, t]) => badge(x, y, n, s.bz) + words("a", lx, ly, a, [t])).join("")}${hits(s)}${pins(s)}</svg>`;
  });
};
const tick = (e) => {
  const at = e.target.closest?.(".pin, .hit");
  if (!at) return;
  const p = at.closest("svg").querySelector(`.pin[data-k="${at.dataset.k}"]`);
  if (e.type == "keydown") {
    if (e.key != " " && e.key != "Enter") return;
    e.preventDefault();
  }
  const [k, n] = p.dataset.k.split(":"),
    i = +n,
    on = got[k].includes(i);
  got[k] = on ? got[k].filter((x) => x != i) : [...got[k], i];
  try {
    localStorage.setItem("ffr-" + k, JSON.stringify(got[k]));
  } catch (x) {}
  p.classList.toggle("done", !on);
  p.setAttribute("aria-checked", String(!on));
  const number = p.querySelector(".n");
  number.textContent = on ? p.dataset.stop : "✓";
  number.previousElementSibling.setAttribute("fill", on ? "#f3cb62" : "#6fbf5a");
};
document.addEventListener("click", tick);
document.addEventListener("keydown", tick);
draw();
const sel = document.getElementById("area"),
  tabs = [...document.querySelectorAll("#tabs button")],
  views = [...document.querySelectorAll("main")],
  ids = views.map((v) => v.dataset.v),
  pv = document.getElementById("prev"),
  nx = document.getElementById("next");
const go = (i) => {
    location.hash = ids[i];
  },
  cur = () => views.find((v) => !v.hidden),
  part = (n) => cur().querySelector(n == "Map" ? ".map" : `[data-t="${n}"]`);
// Light up the button of the section you are reading.
const mark = () => {
  let now;
  for (const b of tabs) {
    const p = part(b.textContent);
    if (b.offsetWidth && p && (!now || p.getBoundingClientRect().top < 150)) now = b;
  }
  tabs.forEach((b) => (b == now ? b.setAttribute("aria-current", "true") : b.removeAttribute("aria-current")));
};
tabs.forEach((b) => (b.onclick = () => part(b.textContent).scrollIntoView()));
// Put both directions at the end of each map page, including on phones.
views.forEach((view, i) => {
  if (view.classList.contains("ref")) return;
  // The menu is too narrow for most names on a phone, so the full name is above the notes.
  const name = document.createElement("p");
  name.className = "area-name";
  name.textContent = sel.options[i].parentElement.label + " · " + sel.options[i].text;
  view.querySelector(".p").prepend(name);
  const nav = document.createElement("nav");
  nav.className = "area-nav";
  nav.setAttribute("aria-label", "Area navigation");
  for (const [label, target] of [["Previous", i - 1], ["Next", i + 1]]) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = label;
    button.disabled = !views[target] || views[target].classList.contains("ref");
    if (!button.disabled) {
      const destination = document.createElement("strong");
      destination.textContent = sel.options[target].text;
      button.append(destination);
      button.onclick = () => go(target);
    }
    nav.append(button);
  }
  view.lastElementChild.append(nav);
});
const getSavedArea = () => {
  try {
    const id = localStorage.getItem("ffr-tab");
    return views[ids.indexOf(id)]?.querySelector(".map") ? id : null;
  } catch (e) {
    return null;
  }
};
const show = () => {
  let h = location.hash.slice(1);
  if (!ids.includes(h)) h = getSavedArea() || ids[0];
  const i = ids.indexOf(h);
  views.forEach((v, k) => (v.hidden = k != i));
  sel.value = h;
  if (location.hash.slice(1) != h)
    try {
      history.replaceState(null, "", "#" + h);
    } catch (e) {}
  pv.disabled = !i;
  nx.disabled = i == ids.length - 1;
  pv.onclick = () => go(i - 1);
  nx.onclick = () => go(i + 1);
  if (part("Map")) {
    try {
      localStorage.setItem("ffr-tab", h);
    } catch (e) {}
  }
  // Every area shows the same buttons. The ones without a section are greyed out.
  tabs.forEach((b) => (b.disabled = !part(b.textContent)));
  mark();
};
sel.onchange = () => go(sel.selectedIndex);
addEventListener("scroll", mark, { passive: true });
addEventListener("resize", mark);
let nextPin, nextSpot;
const showFromTop = () => {
  document.querySelector(".found")?.classList.remove("found");
  show();
  scrollTo({ top: 0, behavior: "instant" });
  if (nextPin) {
    const pin = cur().querySelector(`.pin[data-k="${nextPin}"]`);
    pin?.classList.add("found");
    pin?.focus({ preventScroll: true });
    nextPin = undefined;
  }
  if (nextSpot) {
    nextSpot.classList.add("found");
    nextSpot.tabIndex = -1;
    nextSpot.scrollIntoView({ behavior: "instant" });
    nextSpot.focus({ preventScroll: true });
    nextSpot = undefined;
  }
};
addEventListener("hashchange", showFromTop);
show();
initGuideSearch({
  views,
  options: sel.options,
  getSavedArea,
  getCurrentArea: () => cur().dataset.v,
  openArea: (id, pin, spot) => {
    nextPin = pin;
    nextSpot = spot;
    if (id === cur().dataset.v) showFromTop();
    else go(ids.indexOf(id));
  },
  pickedUp: (list, index) => got[list].includes(index),
});
