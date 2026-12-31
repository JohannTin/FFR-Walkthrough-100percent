const searchText = (value) =>
  value
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/['’]/g, "")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();

const initGuideSearch = ({ views, options, getSavedArea, getCurrentArea, openArea, pickedUp }) => {
  const trigger = document.getElementById("find");
  const dialog = document.getElementById("guide-search");
  const input = document.getElementById("search-query");
  const resume = document.getElementById("resume-area");
  const status = document.getElementById("search-status");
  const results = document.getElementById("search-results");
  const kinds = { c: "Chest", s: "Sparkle", g: "Reward", t: "Tablet Shard", v: "Vision" };
  const titles = new Map();
  const entries = views.flatMap((view, i) => {
    const id = view.dataset.v;
    const area = options[i].text;
    const chapter = options[i].parentElement.label;
    const map = view.querySelector(".map");
    titles.set(id, area);
    const entry = { id, name: area, detail: chapter, title: searchText(area), terms: searchText(area + " " + chapter) };
    if (!map) return [entry];

    const scene = S[map.dataset.o];
    return [entry, ...L[scene.list].map(([name, , , , kind, missable], index) => {
      const stop = scene.o?.[index] ?? index + 1;
      const type = kinds[kind || "c"];
      return {
        id, name, missable, index,
        list: scene.list,
        pin: scene.list + ":" + index,
        detail: area + " · Stop " + stop + " · " + type,
        title: searchText(name),
        terms: searchText(name + " " + area + " " + type + " " + chapter),
      };
    })];
  });
  const add = (id, name, detail, spot) => {
    if (entries.some((entry) => entry.id === id && entry.title === searchText(name))) return;
    entries.push({ id, name, detail, spot, title: searchText(name), terms: searchText(name + " " + detail) });
  };
  const plain = (node) => {
    const copy = node.cloneNode(true);
    copy.querySelectorAll(".n").forEach((number) => number.remove());
    return copy.textContent.replace(/\s+/g, " ").trim();
  };
  // Bosses, the other stops on the maps, then the tables with data-find on the look-up pages.
  views.forEach((view) => {
    const id = view.dataset.v;
    view.querySelectorAll('[data-t="Boss"]').forEach((section) => {
      const name = plain(section.querySelector("h2")).replace(/^Boss: /, "");
      if (!/^(Bosses|Trials|optional fights)$/.test(name)) add(id, name, titles.get(id) + " · Boss", section);
    });
    const map = view.querySelector(".map");
    if (map) S[map.dataset.o].mark.forEach((stop) => add(id, stop[6], titles.get(id) + " · Stop " + stop[2]));
    view.querySelectorAll("[data-find] tr").forEach((row) => {
      const [first, second] = row.children;
      const kind = row.closest("[data-find]").dataset.find;
      if (!row.querySelector("td")) return;
      if (kind === "Shard reward") add(id, plain(second).split(",")[0], titles.get(id) + " · Reward for " + plain(first), row);
      else add(id, plain(first), titles.get(id) + " · " + kind, row);
    });
  });
  // Nothing by that name: look in the text of every page.
  let texts;
  const mentions = (words) => {
    texts ||= views.flatMap((view) => [...view.querySelectorAll(".p")].map((section) => ({ id: view.dataset.v, section, text: searchText(section.textContent) })));
    return texts
      .filter(({ text }) => words.every((word) => text.includes(word)))
      .map(({ id, section }) => ({
        id,
        name: titles.get(id),
        detail: "Mentioned in " + section.dataset.t,
        spot: [...section.querySelectorAll("li, tr, p:not(.area-name), h2, h3")].find((part) => {
          const text = searchText(part.textContent);
          return words.every((word) => text.includes(word));
        }) || section,
      }));
  };

  const render = () => {
    const query = searchText(input.value);
    results.replaceChildren();
    const saved = getSavedArea();
    resume.hidden = !!query || !saved || saved === getCurrentArea();
    resume.textContent = resume.hidden ? "" : "Continue in " + titles.get(saved);
    if (!query) {
      status.textContent = "";
      return;
    }

    const words = query.split(" ");
    const rank = (entry) => {
      if (entry.title === query) return 0;
      if (entry.title.startsWith(query)) return 1;
      if (entry.title.includes(query)) return 2;
      if (words.every((word) => entry.title.includes(word))) return 3;
      return entry.pin || entry.spot ? 5 : 4;
    };
    const matches = entries
      .filter((entry) => words.every((word) => entry.terms.includes(word)))
      .sort((a, b) => rank(a) - rank(b));
    if (!matches.length) matches.push(...mentions(words));
    status.textContent = matches.length === 0
      ? "No matches."
      : matches.length + (matches.length === 1 ? " match" : " matches");

    for (const entry of matches) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "search-result";
      button.textContent = entry.name;
      const detail = document.createElement("span");
      detail.textContent = entry.detail;
      if (entry.missable) detail.textContent += " · May be missable";
      if (entry.pin && pickedUp(entry.list, entry.index)) detail.textContent += " · Collected";
      button.append(detail);
      button.onclick = () => {
        dialog.close();
        openArea(entry.id, entry.pin, entry.spot);
      };
      results.append(button);
    }
    results.scrollTop = 0;
  };

  const open = () => {
    input.value = "";
    render();
    dialog.showModal();
    input.focus();
  };
  trigger.onclick = () => {
    trigger.focus({ preventScroll: true });
    open();
  };
  input.oninput = render;
  resume.onclick = () => {
    const saved = getSavedArea();
    dialog.close();
    if (saved) openArea(saved);
  };

  dialog.addEventListener("keydown", (event) => {
    if (event.isComposing) return;
    if (event.key === "Escape") {
      event.preventDefault();
      dialog.close();
      return;
    }
    const first = results.firstElementChild;
    if (event.target === input && event.key === "Enter" && first) {
      event.preventDefault();
      first.click();
    }
    if (event.key === "ArrowDown") {
      const next = event.target === input
        ? (resume.hidden ? first : resume)
        : event.target === resume ? first : event.target.nextElementSibling;
      if (next?.matches("button")) {
        event.preventDefault();
        next.focus();
      }
    }
    if (event.key === "ArrowUp" && (event.target === resume || results.contains(event.target))) {
      event.preventDefault();
      (event.target.previousElementSibling || input).focus();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "/" || event.ctrlKey || event.metaKey || event.altKey || dialog.open) return;
    if (event.target.closest?.("input, textarea, select, [contenteditable]")) return;
    event.preventDefault();
    open();
  });
};
