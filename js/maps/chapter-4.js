// Chapter 4 maps, in guide order. L holds the pickups and S holds the drawings.

{
L.mozul = [["Tablet Shard", 474, 566, "mozul", "t"]];
const rail = (x1, x2, y) =>
    `<path d="M${x1} ${y}H${x2}" stroke="#4a3522" stroke-width="30" stroke-dasharray="7 11"/><path d="M${x1} ${y - 8}H${x2}M${x1} ${y + 8}H${x2}" stroke="#b9bfc2" stroke-width="4"/>`,
  // a train car cut open: roof, windows, floor to walk on, wheels
  car = (x, y, w, h) =>
    `<g stroke="#1c1a17" stroke-width="2.5">${[x + 24, x + 48, x + w - 48, x + w - 24].map((c) => `<circle cx="${c}" cy="${y + h + 10}" r="11" fill="#5d6468"/>`).join("")}<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7" fill="#cdbca8"/><path d="M${x} ${y + 12}q0-12 10-12h${w - 20}q10 0 10 12v6H${x}z" fill="#7d3036"/><rect x="${x}" y="${y + h - 10}" width="${w}" height="12" fill="#4a3522"/></g>${Array.from({ length: Math.floor((w - 16) / 34) }, (_, i) => `<rect x="${x + 12 + i * 34}" y="${y + 27}" width="24" height="18" rx="3" fill="#7fb0c4" stroke="#2a2617" stroke-width="2"/>`).join("")}`,
  crate = (x, y) =>
    `<rect x="${x - 13}" y="${y - 13}" width="26" height="26" fill="#a5713f" stroke="#2a2617" stroke-width="2.5"/><path d="M${x - 13} ${y - 13}l26 26M${x + 13} ${y - 13}l-26 26" stroke="#2a2617" stroke-width="2"/>`,
  big = (x, y, c) => `<g transform="translate(${x} ${y})scale(1.35)">${man(0, 0, c)}</g>`;
S.mozul = {
  list: "mozul",
  v: [0, 0, 800, 1000],
  z: 1.3,
  bz: 1.1,
  base: () =>
    // the coast
    '<rect x="-50" y="-50" width="440" height="750" fill="#3d6d86"/><path d="M60 50h40M280 40h44M40 100h30M320 104h36" stroke="#7fb0c4" stroke-width="3" stroke-linecap="round"/>' +
    '<path d="M-50 190L40 164L120 180L250 160L320 176L390 162V700H-50z" fill="#4a5a31" stroke="#6f5f38" stroke-width="5"/><path d="M96 186L120 180L250 160L300 172L276 204L130 210z" fill="#cbb988"/>' +
    '<path d="M150 122H262L244 154H172z" fill="#8a4520" stroke="#2c1508" stroke-width="3"/><path d="M204 122V58" stroke="#2c1508" stroke-width="5"/><path d="M210 62Q254 88 210 114z" fill="#efe6d0" stroke="#2a2617" stroke-width="2.5"/>' +
    roads(["M200 190V300L190 480V560"], 24) +
    // the stone railway bridge, the road goes under it
    '<path d="M-50 334H390V410H236V396Q200 330 160 396V410H-50z" fill="#9a9284" stroke="#2a2617" stroke-width="3"/><path d="M-50 372H150M246 372H390M20 334v38M90 334v38M60 372v38M120 372v38M290 334v38M350 334v38M270 372v38M330 372v38" stroke="#5f5a50" stroke-width="2.5"/>' +
    rail(-50, 390, 322) +
    '<rect x="380" y="-50" width="500" height="1100" fill="#161616"/><rect x="-50" y="690" width="900" height="400" fill="#161616"/>' +
    // station building on the world map
    '<g stroke="#2a2617" stroke-width="2.5"><rect x="128" y="548" width="126" height="54" fill="#e6d3a6"/><path d="M116 550L142 514H240L266 550z" fill="#7d3036"/><path d="M178 602V574q13-16 26 0v28z" fill="#4a2a1a"/><circle cx="191" cy="532" r="11" fill="#f6efdc"/><path d="M191 525v7h5" fill="none"/></g>' +
    all(tree, [
      [50, 250],
      [90, 290],
      [300, 250],
      [340, 290],
      [60, 470],
      [330, 460],
      [300, 500],
      [330, 600],
      [70, 640],
    ]) +
    // the platform with the train behind it
    rail(420, 800, 186) +
    car(424, 96, 116, 68) +
    car(548, 96, 116, 68) +
    car(672, 96, 116, 68) +
    slab([430, 212, 356, 410, "c"]) +
    slab([574, 618, 72, 56, "s"]) +
    '<path d="M438 220V616" stroke="#4a3522" stroke-width="8"/><path d="M438 236h16M438 276h16M438 316h16M438 356h16M438 396h16M438 436h16M438 476h16" stroke="#4a3522" stroke-width="5"/>' +
    [
      [452, 516],
      [452, 330],
      [766, 516],
    ]
      .map(([x, y]) => `<rect x="${x - 10}" y="${y - 38}" width="20" height="44" fill="#8d8272" stroke="#2a2617" stroke-width="2.5"/><rect x="${x - 15}" y="${y - 44}" width="30" height="9" fill="#b5ada0" stroke="#2a2617" stroke-width="2.5"/>`)
      .join("") +
    '<rect x="704" y="386" width="70" height="26" fill="#a5713f" stroke="#2a2617" stroke-width="2.5"/><path d="M700 350h78l-6-22h-66z" fill="#3f7fc0" stroke="#2a2617" stroke-width="2.5"/>' +
    big(739, 372, "#c98b3a") +
    crate(500, 250) +
    crate(530, 250) +
    big(610, 262, "#3d6fb0") +
    save(696, 574) +
    `<path d="M191 606V708H610V676" fill="none" stroke="${RED}" stroke-width="7" stroke-dasharray="12 9"/>` +
    // the train
    rail(-20, 820, 930) +
    '<path d="M268 872h20M396 872h20M522 872h20M648 872h20" stroke="#5d6468" stroke-width="12"/>' +
    car(12, 800, 260, 104) +
    car(284, 800, 118, 104) +
    car(410, 800, 118, 104) +
    car(536, 800, 118, 104) +
    car(662, 800, 126, 104) +
    big(46, 862, "#a5444a") +
    big(112, 862, "#5f8f8c") +
    big(152, 862, "#d08a3a") +
    big(192, 862, "#e0d8e8") +
    big(232, 862, "#3d5a86") +
    man(306, 864, "#5a6a4a") +
    man(326, 864, "#5a6a4a") +
    man(346, 864, "#5a6a4a"),
  side: [
    [[610, 520], [474, 520], [474, 536]],
    [[610, 440], [696, 440]],
  ],
  all: [
    [[200, 214], [200, 330], [191, 480], [191, 506]],
    [[610, 662], [610, 296]],
    [[30, 886], [776, 886]],
  ],
  lab: { 0: [446, 650, "start", ["Tablet", "Shard"]] },
  mark: [
    [636, 240, 2, 656, 256, "start", "Attendant"],
    [66, 836, 3, 14, 782, "start", "Gilgamesh first"],
    [368, 842, 4, 344, 782, "middle", "3 Soldiers"],
  ],
  sub: [
    [270, 206, "Start", "start"],
    [232, 446, "Under the bridge", "start"],
    [108, 590, "Station", "end"],
    [610, 60, "The platform"],
    [656, 656, "Way in, save", "start"],
    [739, 448, "Items"],
    [14, 976, "The train: talk to all, then run right", "start"],
    [784, 782, "End", "end"],
  ],
};
}

{
L.zoldaad = [
  ["Hi-Potion x2", 340, 162, "zoldaad", "s"],
  ["Fire Sprite Earrings", 592, 184, "zoldaad", "s"],
  ["Shantotto", 716, 128, "zoldaad", "v"],
  ["Knife of Paralysis x2", 270, 306, "zoldaad", "s"],
  ["Antidote Herb x3", 74, 190, "zoldaad", "s"],
  ["Tablet Shard (Capital Station)", 246, 428, "zoldaad", "t"],
  ["Reito", 128, 616, "zoldaad", "s"],
  ["Cecil", 304, 540, "zoldaad", "v"],
  ["Cursed Ring", 430, 410, "zoldaad", "s"],
  ["Clown Hammer", 440, 566, "zoldaad", "s"],
  ["Turbo Ether", 660, 462, "zoldaad", "s"],
  ["Annihilaticon", 610, 650, "zoldaad", "s"],
  ["Y'shtola", 700, 778, "zoldaad", "v"],
  ["Healing Spring x2", 530, 846, "zoldaad", "s"],
  ["Shuriken x2", 742, 900, "zoldaad", "s"],
  ["Ether Plate", 372, 1066, "zoldaad", "s"],
];
const cave = (x, y, s = 40, c = "#161616") =>
    peak(x, y, s) + `<path d="M${x - 14} ${y}v-14q14-18 28 0v14z" fill="${c}" stroke="#2a2617" stroke-width="2.5"/>`,
  rail = (d) =>
    `<g fill="none"><path d="${d}" stroke="#2f3a1d" stroke-width="22"/><path d="${d}" stroke="#4a3522" stroke-width="20" stroke-dasharray="5 8"/><path d="${d}" stroke="#b9bfc2" stroke-width="12"/><path d="${d}" stroke="#4d4636" stroke-width="7"/></g>`,
  station = (x, y) =>
    `<g stroke="#2a2617" stroke-width="2.5"><rect x="${x - 34}" y="${y - 30}" width="68" height="34" fill="#e6d3a6"/><path d="M${x - 42} ${y - 28}l14-22h56l14 22z" fill="#7d3036"/><path d="M${x - 9} ${y + 4}v-20q9-10 18 0v20z" fill="#4a2a1a"/><circle cx="${x}" cy="${y - 40}" r="8" fill="#f6efdc"/></g>`,
  worm = (x, y) =>
    `<path d="M${x - 22} ${y + 14}q-6-40 18-42 24 0 22 22 0 8 10 6" fill="none" stroke="#3a2614" stroke-width="21" stroke-linecap="round"/><path d="M${x - 22} ${y + 14}q-6-40 18-42 24 0 22 22 0 8 10 6" fill="none" stroke="#b9764a" stroke-width="15" stroke-linecap="round"/><path d="M${x - 28} ${y + 2}h12M${x - 27} ${y - 11}l11 4M${x - 10} ${y - 34}l3 12M${x + 8} ${y - 26}l-7 9" stroke="#3a2614" stroke-width="2.5"/><circle cx="${x + 28}" cy="${y}" r="5" fill="#3a2614"/>`;
S.zoldaad = {
  list: "zoldaad",
  v: [0, 0, 800, 1160],
  z: 1.2,
  o: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 13, 14, 15, 16, 18],
  base: () =>
    '<rect x="-50" y="-50" width="900" height="1260" fill="#3d6d86"/>' +
    '<path d="M130 74L290 40L450 58L620 36L760 66L784 230L758 400L786 560L772 720L788 900L764 1040L650 1112L460 1132L300 1126L240 1040L290 930L250 800L180 720L70 694L28 580L44 420L20 300L30 150z" fill="#4a5a31" stroke="#6f5f38" stroke-width="5" stroke-linejoin="round"/>' +
    '<path d="M270 1100L262 1040L330 990L450 930L560 966L600 1030L560 1090L440 1112L310 1108z" fill="#a58f5c"/>' +
    '<path d="M50 800h44M130 900h50M60 1000h40M160 1080h40M180 14h40M560 16h40" stroke="#7fb0c4" stroke-width="3" stroke-linecap="round"/>' +
    rail("M206 410Q330 420 372 366Q412 310 412 220Q412 92 480 92H540Q650 96 654 230L660 436") +
    roads(
      [
        "M270 140L340 162L470 170L592 184L716 134",
        "M270 140L200 236L126 296V440",
        "M200 236L270 306",
        "M126 296L74 190",
        "M126 440H246",
        "M126 440V616",
        "M126 500L240 520L340 520L440 566L540 562",
        "M340 520L430 410",
        "M540 562V500",
        "M540 562L492 660",
        "M540 562L640 556L728 610",
        "M640 556L660 470",
        "M640 556L610 650",
        "M728 610L700 770L664 870L648 970",
        "M680 826L530 846",
        "M664 870L742 900",
        "M648 970L590 1034L480 1040L372 1066",
      ],
      16,
    ) +
    all(peak, [
      [180, 120, 32],
      [480, 300, 36],
      [540, 330, 46],
      [590, 400, 34],
      [720, 290, 42],
      [724, 420, 30],
      [230, 640, 40],
      [300, 720, 48],
      [380, 660, 34],
      [400, 780, 44],
      [470, 740, 32],
      [520, 700, 24],
      [380, 900, 36],
      [330, 850, 28],
      [566, 1004, 30],
      [604, 1086, 30],
      [745, 1010, 30],
    ]) +
    all(tree, [
      [320, 90],
      [240, 90],
      [60, 330],
      [70, 370],
      [170, 330],
      [560, 240],
      [500, 230],
      [60, 640],
      [180, 580],
      [600, 780],
      [560, 780],
      [730, 700],
      [470, 860],
      [500, 480],
    ]) +
    station(470, 134) +
    station(190, 420) +
    // the capital: dark steel walls and towers at the sea
    '<g stroke="#1c1a17" stroke-width="2.5"><path d="M22 478V400h16v-26h18v20h10v-44h20v44h10v-20h16v104z" fill="#6f757c"/><path d="M66 350l10-20 10 20zM38 374l9-14 9 14z" fill="#a5444a"/><path d="M58 478v-26q9-12 18 0v26z" fill="#2a2617"/></g><path d="M32 416h6M32 432h6M94 416h6M94 432h6M73 372h6M73 388h6" stroke="#f3cb62" stroke-width="5"/>' +
    // the hideout: a cave with two flags
    cave(540, 494, 40) +
    '<path d="M508 494v-34M572 494v-34" stroke="#2a2617" stroke-width="3"/><path d="M508 460h-16v14h16zM572 460h16v14h-16z" fill="#c4403a" stroke="#2a2617" stroke-width="2"/>' +
    cave(492, 662, 40, "#6d1626") +
    cave(648, 982, 40, "#6d1626") +
    // the factory
    '<g transform="translate(0 20)"><g stroke="#1c1a17" stroke-width="2.5"><path d="M696 552V500h13v52zM718 552V488h13v64z" fill="#8d8272"/><path d="M684 602V560l22-16v16l22-16v16l22-16v16h24v42z" fill="#6f757c"/><path d="M716 602v-20h22v20z" fill="#2a2617"/></g><path d="M702 492q-8-12 4-20M724 480q-8-12 4-20" fill="none" stroke="#b5ada0" stroke-width="5" stroke-linecap="round"/></g>' +
    worm(446, 990),
  side: [
    [[270, 140], [316, 154]],
    [[366, 164], [470, 170], [562, 181]],
    [[616, 174], [692, 144]],
    [[200, 236], [250, 286]],
    [[126, 296], [86, 214]],
    [[126, 440], [220, 440]],
    [[126, 440], [126, 588]],
    [[126, 500], [240, 520], [276, 520]],
    [[330, 520], [342, 520], [412, 554]],
    [[342, 520], [414, 430]],
    [[468, 566], [532, 562]],
    [[540, 562], [504, 638]],
    [[640, 556], [656, 490]],
    [[640, 556], [617, 624]],
    [[726, 628], [704, 748]],
    [[694, 800], [664, 870], [650, 950]],
    [[680, 826], [558, 844]],
    [[664, 870], [716, 890]],
    [[640, 984], [590, 1034], [480, 1040], [400, 1060]],
  ],
  all: [
    [[270, 140], [200, 236], [126, 296], [126, 440], [96, 456]],
    [[540, 504], [540, 562], [640, 556], [686, 582]],
  ],
  lab: {
    0: [330, 212, "middle", ["Hi-Potion", "x2"]],
    1: [590, 234, "middle", ["Fire Sprite", "Earrings"]],
    2: [726, 88, "middle", ["Shantotto"]],
    3: [262, 352, "middle", ["Knife of", "Paralysis x2"]],
    4: [14, 124, "start", ["Antidote", "Herb x3"]],
    5: [276, 432, "start", ["Tablet", "Shard"]],
    6: [128, 668, "middle", ["Reito"]],
    7: [290, 592, "middle", ["Cecil"]],
    8: [462, 396, "start", ["Cursed", "Ring"]],
    9: [420, 616, "middle", ["Clown", "Hammer"]],
    10: [690, 446, "start", ["Turbo", "Ether"]],
    11: [646, 702, "middle", ["Annihilaticon"]],
    12: [670, 776, "end", ["Y'shtola"]],
    13: [530, 898, "middle", ["Healing", "Spring x2"]],
    14: [742, 952, "middle", ["Shuriken", "x2"]],
    15: [372, 1118, "middle", ["Ether Plate"]],
  },
  mark: [
    [526, 634, 11, 468, 696, "middle", "Gogmagog"],
    [612, 952, 17, 648, 1010, "middle", "Pyroviper"],
    [484, 972, 19, 430, 948, "middle", "Sandworms"],
  ],
  sub: [
    [262, 122, "Start"],
    [470, 72, "Mozul Station"],
    [190, 474, "Station"],
    [66, 506, "Capital"],
    [540, 446, "Rebel Hideout"],
    [748, 652, "Factory"],
  ],
};
}

{
L.coli = [
  ["Mist Turbo Ether", 80, 160, "coli", "c"],
  ["Hoodwink Garb", 214, 160, "coli", "c"],
  ["Mist Hi-Potion x2", 348, 160, "coli", "c"],
  ["Tablet Shard", 54, 600, "coli", "t"],
  ["Lunar Sword and Brigandine", 424, 562, "coli", "g"],
];
const guard = (x, y) =>
    `<g stroke="#2a2617" stroke-width="2.5"><rect x="${x - 16}" y="${y}" width="32" height="12" fill="#6f695f"/><path d="M${x - 11} ${y}v-26q11-12 22 0v26z" fill="#b5ada0"/><circle cx="${x}" cy="${y - 38}" r="8" fill="#b5ada0"/><path d="M${x - 9} ${y - 24}h18v14q-9 12-18 0z" fill="#8d9aa3"/></g>`,
  crate = (x, y) =>
    `<rect x="${x - 14}" y="${y - 14}" width="28" height="28" fill="#a5713f" stroke="#2a2617" stroke-width="2.5"/><path d="M${x - 14} ${y - 14}l28 28M${x + 14} ${y - 14}l-28 28" stroke="#2a2617" stroke-width="2"/>`,
  shrub = (x, y) =>
    `<path d="M${x} ${y}v-24M${x} ${y - 8}h-9v-9M${x} ${y - 5}h9v-10" fill="none" stroke="#2c3d1c" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`,
  arch = (x, y, w, h) => `<path d="M${x} ${y}v${-h}q${w / 2}-${w * 0.6} ${w} 0v${h}z" fill="#4a3a2a"/>`;
S.coli = {
  list: "coli",
  v: [0, 0, 800, 1130],
  z: 1.25,
  bz: 1.1,
  base: () =>
    // the castle: vault, long gallery, gate
    [
      [470, 176, 312, 48, "c"],
      [620, 40, 72, 140, "r"],
      [620, 220, 72, 70, "s"],
      [418, 184, 60, 34, "c"],
      [14, 110, 134, 114, 0],
      [148, 110, 134, 114, 0],
      [282, 110, 134, 114, 0],
    ]
      .map(slab)
      .join("") +
    '<path d="M148 110V176M282 110V176" stroke="#2a2617" stroke-width="7"/><path d="M416 110V186M416 216V228" stroke="#2a2617" stroke-width="7"/>' +
    '<path d="M638 92V66q18-22 36 0v26z" fill="#f3cb62" stroke="#5c4210" stroke-width="3"/><path d="M656 56v36" stroke="#5c4210" stroke-width="2.5"/>' +
    fire(560, 178, 0.6) + fire(752, 178, 0.6) +
    // the city
    '<rect x="-50" y="336" width="900" height="370" fill="#5b564b"/>' +
    '<path d="M500 336V262h28v16h26v-16h28v16h26v-16h96v16h26v-16h28v16h26v-16h66v74z" fill="#8d8272" stroke="#2a2617" stroke-width="3"/><path d="M500 306H850" stroke="#000" stroke-opacity=".18" stroke-width="3"/><path d="M630 336V292q26-32 52 0v44z" fill="#4a2a1a" stroke="#2a2617" stroke-width="3"/>' +
    [
      [616, 380, 168, 256, "c"],
      [634, 334, 44, 60, "s"],
      [14, 574, 640, 62, "c"],
      [770, 480, 60, 50, "c"],
    ]
      .map(flat)
      .join("") +
    '<ellipse cx="728" cy="438" rx="36" ry="23" fill="#5a97b3" stroke="#6f695f" stroke-width="6"/><path d="M716 436h22" stroke="#d5e8f0" stroke-width="3"/>' +
    house(724, 626, 84, "#3f7fc0") +
    // the arena
    '<g stroke="#2a2617" stroke-width="3"><path d="M96 536V426q0-62 166-62t166 62v110z" fill="#c9b48a"/><ellipse cx="262" cy="416" rx="150" ry="40" fill="#8a7444"/><ellipse cx="262" cy="420" rx="110" ry="24" fill="#d8c48f"/><path d="M96 470Q262 520 428 470" fill="none" stroke-width="4"/></g>' +
    [112, 152, 192, 314, 354, 394].map((x) => arch(x, 532, 20, 20)).join("") +
    '<path d="M232 540V500q30-34 60 0v40z" fill="#2a1a10" stroke="#2a2617" stroke-width="3"/>' +
    slab([228, 536, 68, 42, "s"]) +
    guard(200, 562) +
    guard(324, 562) +
    `<path d="M112 380v-36M412 380v-36" stroke="#2a2617" stroke-width="4"/><path d="M112 344l28 9-28 9zM412 344l28 9-28 9z" fill="#a5444a" stroke="#2a2617" stroke-width="2"/>` +
    crate(26, 556) + crate(56, 556) + crate(26, 526) +
    // the desert
    '<rect x="-50" y="736" width="900" height="460" fill="#3d6d86"/><path d="M36 800L170 770L340 786L560 772L690 790L770 860L748 980L770 1070L640 1104L430 1090L220 1112L50 1084L20 960z" fill="#a58f5c" stroke="#6f5f38" stroke-width="5" stroke-linejoin="round"/>' +
    roads(["M120 976L260 1000L400 962", "M260 1000L420 1050L560 1020L598 944"], 18) +
    '<path d="M62 974V870l-10-8v-26h15v13h13v-13h18v13h13v-13h15v26l-10 8v104z" fill="#b9c3cc" stroke="#2a2617" stroke-width="2.5"/><path d="M79 974v-22q10-13 20 0v22z" fill="#3a3020"/>' +
    all(peak, [
      [240, 900, 40],
      [700, 900, 34],
      [720, 1060, 30],
    ]) +
    peak(604, 940, 46) +
    '<path d="M588 940v-16q16-20 32 0v16z" fill="#161616" stroke="#2a2617" stroke-width="2.5"/>' +
    // the Sealing Stone
    '<path d="M344 962l8-70 30-42 48-12 42 28 16 50-4 46z" fill="#8d8272" stroke="#2a2617" stroke-width="3" stroke-linejoin="round"/><path d="M430 838l-10 40 18 36-10 48h56l4-46-16-50z" fill="#6f695f"/><path d="M344 962l8-70 30-42 48-12 42 28 16 50-4 46z" fill="none" stroke="#2a2617" stroke-width="3" stroke-linejoin="round"/>' +
    '<circle cx="408" cy="912" r="24" fill="none" stroke="#ffb03a" stroke-width="4"/><path d="M408 892l15 30h-30zM408 900v24" fill="none" stroke="#ffb03a" stroke-width="3.5"/>' +
    all(shrub, [
      [180, 850],
      [330, 1080],
      [120, 1060],
      [600, 830],
    ]),
  side: [
    [[656, 288], [656, 202], [430, 202], [80, 202]],
    [[260, 1000], [420, 1050], [560, 1020], [596, 956]],
  ],
  all: [
    [[656, 340], [656, 606], [262, 606], [262, 548]],
    [[262, 606], [86, 606]],
    [[132, 978], [260, 1000], [382, 968]],
  ],
  lab: {
    0: [80, 56, "middle", ["Mist Turbo", "Ether"]],
    1: [214, 56, "middle", ["Hoodwink", "Garb"]],
    2: [356, 56, "middle", ["Mist Hi-", "Potion x2"]],
    3: [16, 666, "start", ["Tablet Shard"]],
    4: [452, 540, "start", ["Lunar Sword,", "Brigandine"]],
  },
  mark: [
    [262, 500, 6, 262, 356, "middle", "Fledgling League"],
    [470, 850, 7, 412, 1000, "start", "Titan"],
  ],
  sub: [
    [214, 254, "Vault"],
    [704, 74, "Throne", "start"],
    [600, 322, "Castle", "end"],
    [640, 372, "Start", "end"],
    [728, 512, "Square"],
    [796, 474, "Shops", "end"],
    [262, 688, "Colosseum District"],
    [20, 766, "The desert", "start"],
    [96, 1006, "Siren's Tower"],
    [626, 972, "Marauder Cave", "start"],
    [430, 1086, "Chat: Quaking Desert"],
  ],
};
}

{
L.capital = [
  ["Healing Spring x2", 236, 770, "capital", "c"],
  ["Tablet Shard (Castle Plaza)", 744, 846, "capital", "t"],
  ["Phoenix Pinion", 488, 462, "capital", "c"],
  ["Tablet Shard (Residential District)", 744, 542, "capital", "t"],
  ["Tablet Shard (Slums)", 524, 84, "capital", "t"],
];
const block = (x, y, w, h) =>
    `<rect x="${x}" y="${y + 10}" width="${w}" height="${h}" rx="8" fill="#17191b"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="#857d72"/>`,
  street = (a, w = 44) =>
    `<g fill="none" stroke-linejoin="round" stroke-linecap="round">${a.map((d) => `<path d="${d}" stroke="#cdbca8" stroke-width="${w}"/>`).join("")}</g>`,
  rail = (d) =>
    `<path d="${d}" stroke="#1d2022" stroke-width="40"/><path d="${d}" stroke="#6b5a48" stroke-width="34" stroke-dasharray="6 9"/><path d="${d}" stroke="#aab2b8" stroke-width="24"/><path d="${d}" stroke="#43484c" stroke-width="17"/>`,
  stop = (x, y) =>
    `<rect x="${x - 4}" y="${y - 34}" width="8" height="36" fill="#4a5157" stroke="#1c1a17" stroke-width="2"/><rect x="${x - 14}" y="${y - 48}" width="28" height="20" rx="3" fill="#a5444a" stroke="#1c1a17" stroke-width="2.5"/><path d="M${x - 8} ${y - 41}h16M${x - 8} ${y - 35}h10" stroke="#f0e6d0" stroke-width="2.5"/>`,
  stall = (x, y, c) =>
    `<rect x="${x - 30}" y="${y - 22}" width="60" height="24" fill="#a5713f" stroke="#2a2617" stroke-width="2.5"/><path d="M${x - 36} ${y - 22}l6-22h60l6 22z" fill="${c}" stroke="#2a2617" stroke-width="2.5" stroke-linejoin="round"/><path d="M${x - 14} ${y - 44}l-3 22M${x + 14} ${y - 44}l3 22" stroke="#f0e6d0" stroke-width="5"/>`,
  barrel = (x, y) =>
    `<rect x="${x - 10}" y="${y - 14}" width="20" height="28" rx="5" fill="#8a5a34" stroke="#2c1508" stroke-width="2.5"/><path d="M${x - 10} ${y - 5}h20M${x - 10} ${y + 5}h20" stroke="#2c1508" stroke-width="2.5"/>`,
  lamp = (x, y) =>
    `<path d="M${x} ${y}v-40" stroke="#1c1a17" stroke-width="5"/><circle cx="${x}" cy="${y - 44}" r="8" fill="#ffe08a" stroke="#1c1a17" stroke-width="2.5"/>`,
  pot = (x, y) => `<path d="M${x - 9} ${y - 8}h18l-3 6q8 14-6 14t-6-14z" fill="#a5573a" stroke="#2a2617" stroke-width="2.5"/>`,
  roof = (x, y, w, h) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#3f4549"/><path d="M${x} ${y + h / 2}h${w}" stroke="#2b2f32" stroke-width="3"/>`;
S.capital = {
  list: "capital",
  v: [0, 0, 800, 1070],
  z: 1.2,
  bz: 1.1,
  o: [1, 2, 4, 5, 6],
  base: () =>
    '<rect x="-50" y="-50" width="900" height="1170" fill="#2f3437"/>' +
    all(roof, [[190, 250, 110, 50], [20, 262, 90, 44], [450, 950, 130, 60], [610, 970, 150, 60], [450, 1024, 100, 40], [180, 20, 100, 70], [226, 120, 70, 90]]) +
    '<path d="M-50-50H150L172 60 140 130 164 210 60 232-50 226z" fill="#3d6d86" stroke="#6f5f38" stroke-width="6" stroke-linejoin="round"/><path d="M20 50h40M80 100h36M16 150h36M70 190h30" stroke="#7fb0c4" stroke-width="3" stroke-linecap="round"/>' +
    '<path d="M40 100h70l-12 20H54z" fill="#6b3a1c" stroke="#1c0f08" stroke-width="2.5"/><path d="M62 100V84h26v16M76 84V66" stroke="#1c0f08" stroke-width="4" fill="#b5ada0"/>' +
    block(456, 40, 336, 246) +
    block(456, 344, 336, 246) +
    block(456, 648, 336, 246) +
    block(8, 344, 286, 246) +
    block(8, 690, 286, 340) +
    // the streetcar line, one track up and one down
    `<g fill="none" stroke-linejoin="round">${rail("M340 930V70Q340 34 374 34 410 34 410 70V1010")}</g>` +
    street(["M50 1066V890H330", "M150 976H400"]) +
    street(["M330 130H740V206H420", "M330 542H744", "M330 846H744", "M330 520H60"]) +
    '<rect x="470" y="770" width="308" height="100" rx="6" fill="#cdbca8"/>' +
    // hotel, open from above
    '<rect x="24" y="706" width="254" height="150" fill="#5a3a22"/>' +
    flat([32, 714, 238, 134, "w"]) +
    '<rect x="32" y="784" width="176" height="15" fill="#d8b98a" stroke="#2c1508" stroke-width="2.5"/><path d="M212 790H262" stroke="#2c1508" stroke-width="3" stroke-dasharray="6 5"/><rect x="216" y="842" width="42" height="16" fill="#cdbca8"/>' +
    man(150, 766, "#5f8fb0") +
    man(76, 826, "#7d6a94") +
    // the castle and its plaza
    '<g stroke="#1c1a17" stroke-width="2.5" stroke-linejoin="round"><path d="M500 770V690h36v24h44V676h70v38h44v-24h36v80z" fill="#6d7378"/><path d="M494 692l24-34 24 34zM574 678l41-40 41 40zM688 692l24-34 24 34z" fill="#7c2a33"/><path d="M590 770v-34q25-30 50 0v34z" fill="#24282b"/><path d="M602 730v40M615 722v48M628 730v40" stroke="#8a9299" stroke-width="3"/><path d="M552 722v22M678 722v22" stroke="#24282b" stroke-width="7"/></g>' +
    man(560, 806, "#c98b3a") +
    '<g fill="#e23b2e" stroke="#1c1a17" stroke-width="1.5"><circle cx="546" cy="784" r="4"/><circle cx="560" cy="778" r="4"/><circle cx="574" cy="784" r="4"/></g>' +
    // shops
    house(64, 480, 84, "#7c2a33") +
    stall(152, 482, "#3f7fc0") +
    stall(240, 482, "#5f7a3a") +
    man(192, 526, "#7c2a33") + man(216, 526, "#7c2a33") + man(166, 526, "#5f8fb0") +
    // homes, the west one open from above
    '<rect x="466" y="372" width="118" height="128" fill="#5a3a22"/>' +
    flat([474, 380, 102, 112, "w"]) +
    '<rect x="526" y="486" width="38" height="18" fill="#cdbca8"/><rect x="484" y="390" width="42" height="26" fill="#e6d3a6" stroke="#2a2617" stroke-width="2.5"/>' +
    pot(548, 414) + pot(484, 432) +
    house(656, 430, 92, "#3f6f8c") +
    house(744, 430, 78, "#7c2a33") +
    lamp(780, 556) +
    // slums
    barrel(560, 78) + barrel(582, 84) + barrel(572, 100) +
    house(510, 270, 76, "#6b5a48") + house(594, 270, 72, "#5f5140") + house(676, 270, 76, "#6b5a48") +
    '<path d="M480 226l14 8M640 224l16 9" stroke="#2a2617" stroke-width="4"/><circle cx="560" cy="168" r="15" fill="#4a5157" stroke="#1c1a17" stroke-width="3"/><path d="M552 162h16M552 168h16M552 174h16" stroke="#1c1a17" stroke-width="2"/>' +
    man(756, 168, "#5f7a3a") +
    stop(448, 116) + stop(448, 528) + stop(448, 832) + stop(306, 506) + stop(306, 876) +
    // the others, waiting by the hotel
    man(120, 984, "#a5444a") + man(144, 976, "#3d6fb0") + man(168, 984, "#c98b3a") +
    '<path d="M30 966v52h44" fill="none" stroke="#2a2617" stroke-width="4" stroke-dasharray="7 5"/>',
  side: [
    [[237, 890], [237, 806]],
    [[340, 846], [712, 846]],
    [[340, 542], [712, 542]],
    [[545, 542], [545, 466], [518, 466]],
    [[524, 130], [524, 112]],
  ],
  all: [
    [[50, 1060], [50, 890], [340, 890], [340, 130], [724, 130], [724, 206], [410, 206], [410, 976], [196, 976]],
    [[340, 520], [236, 520]],
  ],
  lab: {
    0: [14, 678, "start", ["Healing Spring x2"]],
    1: [704, 886, "end", ["Tablet Shard"]],
    2: [592, 484, "start", ["Phoenix", "Pinion"]],
    3: [704, 582, "end", ["Tablet Shard"]],
    4: [600, 84, "start", ["Tablet", "Shard"]],
  },
  mark: [
    [216, 496, 3, 190, 572, "middle", "Soldiers"],
    [770, 146, 7, 786, 220, "end", "Man"],
    [182, 958, 8, 150, 1022, "middle", "Party"],
  ],
  sub: [
    [462, 30, "Slums", "start"],
    [462, 332, "Residential District", "start"],
    [462, 636, "Castle Plaza", "start"],
    [14, 332, "Commercial District", "start"],
    [14, 642, "Imperial Hotel", "start"],
    [74, 1052, "Start", "start"],
  ],
};
}

{
L.tunnel = [
  ["Lucky Bell", 322, 250, "tunnel", "c"],
  ["Ether x2", 566, 452, "tunnel", "c"],
  ["Tablet Shard (below the metal walkway)", 456, 640, "tunnel", "t"],
  ["Magicite Shard", 762, 560, "tunnel", "c"],
  ["Tablet Shard (behind the wall under the bridge)", 754, 780, "tunnel", "t"],
  ["Mist Hi-Potion x2", 366, 1086, "tunnel", "c"],
  ["Mist Turbo Ether", 202, 224, "tunnel", "c"],
];
const metal = ([x, y, w, h]) =>
    `<rect x="${x}" y="${y + 9}" width="${w}" height="${h}" fill="#0c0c0c"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#7f8b93" stroke="#3b444a" stroke-width="3"/><path d="M${x + 4} ${y + h / 2}h${w - 8}" stroke="#56626a" stroke-width="${h - 12}" stroke-dasharray="3 9"/>`,
  gate = (x, y, h) =>
    `<path d="M${x} ${y}v${h}M${x + 9} ${y}v${h}M${x + 18} ${y}v${h}" stroke="#0c0c0c" stroke-width="8"/><path d="M${x} ${y}v${h}M${x + 9} ${y}v${h}M${x + 18} ${y}v${h}" stroke="#aab2b8" stroke-width="4"/><path d="M${x - 4} ${y + h * 0.3}h26M${x - 4} ${y + h * 0.7}h26" stroke="#aab2b8" stroke-width="4"/>`,
  rungs = (x, a, b) =>
    `<path d="M${x - 10} ${a}V${b}M${x + 10} ${a}V${b}${Array.from({ length: Math.floor((b - a) / 13) }, (_, i) => `M${x - 10} ${a + 7 + i * 13}h20`).join("")}" stroke="#b98a4e" stroke-width="4" fill="none"/>`,
  pipe = (x, y) =>
    `<circle cx="${x}" cy="${y}" r="20" fill="#56626a" stroke="#0c0c0c" stroke-width="3"/><circle cx="${x}" cy="${y}" r="12" fill="#161616"/><path d="M${x - 8} ${y + 4}h16v46h-16z" fill="#5f8f86"/>`,
  crimson = (x, y) =>
    `<path d="M${x - 14} ${y - 16}h28l-4 9q18 10 12 26-4 10-22 10t-22-10q-6-16 12-26z" fill="#b5303c" stroke="#3a0a10" stroke-width="3" stroke-linejoin="round"/><path d="M${x - 9} ${y + 6}h6M${x + 4} ${y + 6}h6" stroke="#ffd45e" stroke-width="4"/>`;
S.tunnel = {
  list: "tunnel",
  v: [0, 0, 800, 1180],
  z: 1.2,
  o: [1, 2, 3, 5, 6, 7, 8],
  base: () =>
    // second visit, on the left
    '<rect x="4" y="130" width="236" height="800" rx="8" fill="#20301f"/>' +
    // the canal the bridge goes over
    '<rect x="262" y="560" width="126" height="410" rx="6" fill="#7f7050"/><rect x="270" y="568" width="110" height="394" fill="#3f6f6a"/><path d="M290 640v40M350 700v50M300 900v40M345 590v34M356 900v36" stroke="#7fb3a8" stroke-width="3" stroke-linecap="round"/>' +
    pipe(325, 560) +
    [
      [520, 40, 230, 52, 2],
      [440, 144, 180, 46, 2],
      [444, 188, 46, 44, "s"],
      [396, 228, 110, 46, 2],
      [456, 272, 46, 60, "s"],
      [262, 328, 424, 48, 1],
      [544, 376, 44, 104, 0],
      [642, 282, 40, 50, "s"],
      [740, 284, 42, 222, "s"],
      [446, 500, 344, 46, 1],
      [434, 546, 44, 56, "s"],
      [426, 600, 96, 72, 0],
      [650, 546, 44, 84, "s"],
      [560, 626, 180, 76, 1],
      [738, 588, 48, 70, "s"],
      [728, 536, 62, 54, 0],
      [566, 700, 90, 400, 1],
      [470, 898, 98, 44, 1],
      [470, 822, 44, 78, "s"],
      [396, 1000, 172, 44, 0],
      [336, 1000, 64, 116, 0],
      [566, 1072, 226, 72, 2],
      [716, 754, 76, 56, 0],
      [16, 770, 164, 60, 2],
      [16, 480, 164, 54, 1],
      [16, 200, 216, 54, 2],
    ]
      .map(slab)
      .join("") +
    // hidden ways through the wall
    dash([[298, 226, 98, 48], [656, 836, 104, 36], [724, 810, 36, 30]]) +
    metal([636, 236, 154, 48]) +
    metal([170, 778, 510, 44]) +
    '<path d="M170 776H680M170 824H680" stroke="#c3ccd2" stroke-width="3"/>' +
    gate(528, 34, 58) +
    gate(272, 322, 56) +
    gate(24, 194, 60) +
    '<rect x="560" y="1002" width="10" height="42" fill="#6b4a2a" stroke="#1c1208" stroke-width="2.5"/>' +
    '<rect x="784" y="1082" width="10" height="52" fill="#6b4a2a" stroke="#1c1208" stroke-width="2.5"/>' +
    rungs(590, 80, 158) +
    rungs(150, 520, 784) +
    rungs(50, 240, 494) +
    crimson(604, 660) +
    save(738, 1100) +
    save(54, 802) +
    '<path d="M60 206l-14 8M700 60l20-12" stroke="#5e5238" stroke-width="3"/>',
  side: [
    [[467, 250], [352, 250]],
    [[566, 352], [566, 420]],
    [[714, 523], [456, 523], [456, 608]],
    [[630, 854], [742, 854], [742, 808]],
    [[590, 1022], [366, 1022], [366, 1054]],
    [[780, 1122], [636, 1122], [636, 920], [492, 920], [492, 800], [150, 800], [150, 507], [50, 507], [50, 227], [170, 227]],
  ],
  all: [
    [[730, 66], [590, 66], [590, 167], [467, 167], [467, 250], [479, 250], [479, 352], [662, 352], [662, 260], [761, 260], [761, 523], [672, 523], [672, 664], [610, 664], [610, 1092], [700, 1092]],
  ],
  lab: {
    0: [322, 206, "middle", ["Lucky Bell"]],
    1: [534, 440, "end", ["Ether x2"]],
    2: [474, 712, "middle", ["Tablet Shard"]],
    3: [784, 612, "end", ["Magicite", "Shard"]],
    4: [782, 880, "end", ["Tablet Shard"]],
    5: [326, 1070, "end", ["Mist", "Hi-Potion", "x2"]],
    6: [120, 168, "middle", ["Mist Turbo Ether"]],
  },
  mark: [
    [584, 644, 4, 784, 737, "end", "Crimson Pot"],
    [52, 210, 9, 70, 290, "start", "To the castle"],
  ],
  sub: [
    [776, 30, "Start", "end"],
  ],
};
}

{
L.hideout = [
  ["Remedy", 432, 300, "hideout", "c"],
  ["Tablet Shard (above Jake's room)", 50, 130, "hideout", "t"],
  ["Robe of Roses", 316, 128, "hideout", "c"],
  ["Tablet Shard (behind the metal pillar)", 616, 218, "hideout", "t"],
  ["Phoenix Pinion", 758, 218, "hideout", "c"],
];
const flag = (x, y) =>
    `<path d="M${x} ${y + 26}V${y - 26}" stroke="#2a2617" stroke-width="4"/><path d="M${x} ${y - 26}h24v30l-12-6-12 6z" fill="#c8323c" stroke="#2a2617" stroke-width="2"/><path d="M${x + 12} ${y - 25}v22" stroke="#f0e6d0" stroke-width="7"/>`,
  crate = (x, y) =>
    `<rect x="${x - 14}" y="${y - 14}" width="28" height="28" fill="#a5713f" stroke="#2c1508" stroke-width="2.5"/><path d="M${x - 14} ${y - 14}l28 28M${x + 14} ${y - 14}l-28 28" stroke="#6b4122" stroke-width="3"/>`,
  room = (x, y, w, h) =>
    `<rect x="${x - 8}" y="${y - 8}" width="${w + 16}" height="${h + 16}" fill="#4a3f2c"/>` + flat([x, y, w, h, "w"]),
  stall = (x, y, c) =>
    `<rect x="${x - 30}" y="${y - 22}" width="60" height="24" fill="#a5713f" stroke="#2a2617" stroke-width="2.5"/><path d="M${x - 36} ${y - 22}l6-22h60l6 22z" fill="${c}" stroke="#2a2617" stroke-width="2.5" stroke-linejoin="round"/>`,
  lantern = (x, y) =>
    `<path d="M${x} ${y}v-10" stroke="#2a2617" stroke-width="3"/><rect x="${x - 6}" y="${y}" width="12" height="16" rx="3" fill="#ffd45e" stroke="#2a2617" stroke-width="2.5"/>`,
  rungs = (x, a, b) =>
    `<path d="M${x - 10} ${a}V${b}M${x + 10} ${a}V${b}${Array.from({ length: Math.floor((b - a) / 13) }, (_, i) => `M${x - 10} ${a + 7 + i * 13}h20`).join("")}" stroke="#b98a4e" stroke-width="4" fill="none"/>`,
  bed = (x, y) =>
    `<rect x="${x - 14}" y="${y - 22}" width="28" height="44" rx="4" fill="#5f8fb0" stroke="#2a2617" stroke-width="2.5"/><rect x="${x - 10}" y="${y - 18}" width="20" height="12" rx="3" fill="#f0e6d0"/>`,
  moogle = (x, y) =>
    `<g stroke="#26231a" stroke-width="2.5"><path d="M${x} ${y - 20}q2-12 8-14" fill="none"/><circle cx="${x + 9}" cy="${y - 36}" r="7" fill="#e23b2e"/><circle cx="${x}" cy="${y - 10}" r="12" fill="#f4efe4"/><ellipse cx="${x}" cy="${y + 10}" rx="12" ry="11" fill="#f4efe4"/></g><path d="M${x - 5} ${y - 11}h3M${x + 3} ${y - 11}h3" stroke="#26231a" stroke-width="3"/>`;
S.hideout = {
  list: "hideout",
  v: [0, 0, 800, 940],
  z: 1.25,
  bz: 1.1,
  base: () =>
    '<path d="M10 60H360L390 190H550L580 120H792V460L770 780H700V930H520V800H290V930H90V790L30 760 10 420z" fill="#3a3426" stroke="#24201a" stroke-width="6" stroke-linejoin="round"/>' +
    [
      [20, 96, 340, 62, 2],
      [24, 236, 116, 70, 1],
      [586, 190, 204, 56, 2],
      [40, 440, 720, 330, 1],
      [70, 412, 292, 40, 1],
      [412, 334, 42, 116, "s"],
      [384, 270, 98, 66, 2],
      [676, 244, 46, 204, "s"],
      [130, 768, 70, 164, "s"],
      [580, 768, 70, 164, "s"],
    ]
      .map(slab)
      .join("") +
    dash([[138, 238, 210, 38], [310, 276, 38, 142]]) +
    room(130, 304, 158, 88) +
    '<rect x="192" y="390" width="38" height="24" fill="#cbb988"/>' +
    room(524, 306, 112, 80) +
    '<rect x="560" y="384" width="38" height="60" fill="#cbb988"/><rect x="548" y="326" width="62" height="30" rx="6" fill="#8a5a34" stroke="#2c1508" stroke-width="2.5"/>' +
    flag(158, 424) + flag(242, 424) +
    crate(44, 262) + crate(44, 290) + crate(72, 290) +
    rungs(112, 136, 262) +
    '<path d="M586 190H790M586 190v-14M636 190v-14M686 190v-14M738 190v-14M790 190v-14M586 176H790" stroke="#aab2b8" stroke-width="4"/><rect x="640" y="164" width="16" height="76" fill="#8a9299" stroke="#1c1a17" stroke-width="2.5"/>' +
    '<rect x="704" y="164" width="30" height="40" fill="#8a5a34" stroke="#2c1508" stroke-width="2.5"/><path d="M704 178h30M704 191h30" stroke="#2c1508" stroke-width="3"/>' +
    lantern(166, 318) +
    man(180, 356, "#c98b3a") +
    bed(690, 560) + bed(730, 560) +
    '<path d="M654 520h96v90" fill="none" stroke="#6b5a3a" stroke-width="7"/>' +
    stall(520, 560, "#7c2a33") + stall(606, 560, "#3f7fc0") +
    moogle(110, 560) +
    save(110, 680) +
    man(330, 556, "#7c2a33") + man(356, 566, "#5f7a3a") + man(306, 568, "#5f8fb0") +
    man(676, 716, "#3d6fb0"),
  side: [
    [[211, 470], [433, 470], [433, 330]],
    [[211, 432], [329, 432], [329, 257], [112, 257], [112, 128], [80, 128]],
    [[112, 128], [286, 128]],
    [[433, 470], [699, 470], [699, 218], [648, 218]],
    [[699, 218], [728, 218]],
  ],
  all: [
    [[165, 920], [165, 640], [250, 640], [250, 500], [211, 470], [211, 366]],
    [[250, 640], [615, 640], [615, 920]],
  ],
  lab: {
    0: [432, 246, "middle", ["Remedy"]],
    1: [24, 80, "start", ["Tablet Shard"]],
    2: [360, 84, "end", ["Robe of Roses"]],
    3: [620, 156, "middle", ["Tablet", "Shard"]],
    4: [784, 153, "end", ["Phoenix", "Pinion"]],
  },
  mark: [
    [356, 540, 6, 330, 612, "middle", "Rebels"],
    [198, 338, 7, 240, 370, "middle", "Jake"],
    [692, 698, 8, 676, 756, "middle", "Lasswell"],
  ],
  sub: [
    [214, 900, "From the tunnel", "start"],
    [664, 900, "World map", "start"],
    [112, 728, "Save"],
    [112, 610, "Moogle"],
    [562, 600, "Shops"],
    [712, 640, "Inn"],
  ],
};
}

{
const iron = ([x, y, w, h]) => {
  const v = h > w;
  return `<rect x="${x}" y="${y + 8}" width="${w}" height="${h}" fill="#0c0c0c"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#76828a"/><path d="${v ? `M${x + 3} ${y}v${h}M${x + w - 3} ${y}v${h}` : `M${x} ${y + 3}h${w}M${x} ${y + h - 3}h${w}`}" stroke="#2c3338" stroke-width="5"/>`;
};
const lava = (x, y, w, h) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#7a2c12"/>` +
  Array.from({ length: Math.floor(h / 44) }, (_, r) =>
    Array.from({ length: Math.floor((w - 20) / 92) }, (_, c) => `<path d="M${x + 16 + c * 92 + (r % 2) * 40} ${y + 26 + r * 44}q9-8 18 0t18 0" fill="none" stroke="#e58a2c" stroke-width="3" stroke-linecap="round"/>`).join(""),
  ).join("");
// a belt from one platform to the next, the chevrons show which way it runs
const belt = (x, y, X, Y, w = 34) => {
  const l = Math.hypot(X - x, Y - y),
    t = (Math.atan2(Y - y, X - x) * 180) / Math.PI;
  return `<g transform="translate(${x} ${y})rotate(${t.toFixed(1)})"><rect y="${-w / 2}" width="${l}" height="${w}" fill="#2b2f33" stroke="#8d979d" stroke-width="4"/>${Array.from({ length: Math.max(1, Math.floor(l / 20)) }, (_, i) => `<path d="M${6 + i * 20} ${-w / 2 + 5}l8 ${w / 2 - 5}-8 ${w / 2 - 5}" fill="none" stroke="#f3cb62" stroke-width="3.5"/>`).join("")}</g>`;
};
const crystal = (x, y) =>
  `<rect x="${x - 7}" y="${y - 8}" width="14" height="16" fill="#e0d8c4" stroke="#2a2617" stroke-width="2.5"/><path d="M${x} ${y - 28}l8 10-8 12-8-12z" fill="#6fd3ea" stroke="#12384f" stroke-width="2.5"/>`;
const lever = (x, y) =>
  `<rect x="${x - 20}" y="${y - 16}" width="40" height="32" rx="4" fill="#4b5358" stroke="#1c2023" stroke-width="3"/><circle cx="${x}" cy="${y}" r="11" fill="#f08a2e" stroke="#4a1f08" stroke-width="3"/>`;
// a walkway that turns on a pin
const turn = (x, y, l, a) =>
  `<g transform="translate(${x} ${y})rotate(${a})">${iron([-l / 2, -14, l, 28])}</g><circle cx="${x}" cy="${y}" r="9" fill="#c9d0d4" stroke="#1c2023" stroke-width="3"/>`;
const hop = (d, c = RED) =>
  `<path d="${d}" fill="none" stroke="#161616" stroke-width="11"/><path d="${d}" fill="none" stroke="${c}" stroke-width="7" stroke-dasharray="12 9"/>`;
const pipe = (d) => `<path d="${d}" fill="none" stroke="#2c3338" stroke-width="20"/><path d="${d}" fill="none" stroke="#4b5358" stroke-width="12"/>`;
L.factory = [
  ["Tablet Shard (west walkway)", 40, 884, "factory", "t"],
  ["Knife of Blind x3", 36, 616, "factory", "c"],
  ["Lightning Scroll I x3", 562, 824, "factory", "c"],
  ["Crimson Pot", 716, 704, "factory", "g"],
  ["Tablet Shard (turning walkways)", 66, 252, "factory", "t"],
  ["Magicite", 66, 146, "factory", "c"],
  ["Hoodwink Garb", 722, 146, "factory", "c"],
];
S.factory = {
  list: "factory",
  v: [0, 0, 800, 1180],
  z: 1.15,
  o: [1, 2, 4, 5, 7, 8, 9],
  base: () =>
    lava(8, 60, 784, 332) +
    lava(210, 560, 258, 430) +
    pipe("M560 510V450H790") +
    pipe("M20 440H180V530") +
    // the bridge to the generator, with the three parts that come down
    [[356, 560, 68, 60], [356, 680, 68, 60], [356, 800, 68, 60], [356, 920, 68, 80]].map(iron).join("") +
    [620, 740, 860].map((y) => `<rect x="356" y="${y + 4}" width="68" height="52" fill="#b5651f" stroke="#1c2023" stroke-width="3"/><path d="M356 ${y + 21}h68M356 ${y + 39}h68" stroke="#1c2023" stroke-width="2.5"/>`).join("") +
    // turning walkways, the last ones are not lined up
    turn(236, 146, 268, 0) +
    turn(236, 252, 268, 0) +
    turn(216, 324, 84, 58) +
    turn(548, 146, 280, 0) +
    turn(562, 262, 140, 62) +
    turn(385, 226, 224, 90) +
    [
      [330, 440, 150, 122, 2],
      // the floor with the save point
      [250, 996, 222, 80, 2],
      [364, 1074, 52, 82, "s"],
      // west way
      [186, 1008, 66, 36, "s"],
      [70, 998, 118, 56, 1],
      [14, 866, 186, 48, 1],
      [20, 744, 122, 48, 0],
      [14, 598, 186, 48, 2],
      [206, 700, 74, 62, 2],
      // east belts
      [470, 1008, 14, 38, 1],
      [482, 998, 60, 60, 1],
      [482, 906, 60, 48, 1],
      [586, 906, 54, 48, 1],
      [486, 806, 226, 42, 1],
      [660, 906, 54, 48, 1],
      [740, 906, 54, 48, 1],
      [740, 806, 54, 42, 1],
      [680, 684, 114, 66, 1],
      [638, 718, 44, 32, "s"],
      [556, 684, 84, 66, 1],
      [548, 566, 110, 56, 2],
      // upper level
      [262, 338, 238, 50, 2],
      [330, 66, 110, 50, 2],
      [30, 122, 72, 50, 1],
      [30, 228, 72, 50, 1],
      [686, 122, 72, 50, 1],
    ]
      .map(slab)
      .join("") +
    iron([152, 912, 36, 88]) +
    iron([200, 606, 60, 32]) +
    iron([228, 606, 32, 96]) +
    belt(512, 998, 512, 954) +
    belt(542, 930, 586, 930) +
    belt(613, 906, 613, 848) +
    belt(687, 848, 687, 906) +
    belt(714, 930, 740, 930) +
    belt(767, 906, 767, 848) +
    belt(767, 806, 767, 750) +
    belt(600, 684, 600, 622) +
    belt(512, 848, 512, 906) +
    '<path d="M548 594H512V806" fill="none" stroke="#8d979d" stroke-width="38" stroke-linejoin="round"/><path d="M548 594H512V806" fill="none" stroke="#2b2f33" stroke-width="30" stroke-linejoin="round"/>' +
    [630, 660, 690, 720, 750, 780].map((y) => `<path d="M500 ${y}l12 8 12-8" fill="none" stroke="#f3cb62" stroke-width="3.5"/>`).join("") +
    crystal(410, 366) +
    crystal(442, 366) +
    crystal(474, 366) +
    ladder(296, 372) +
    hop("M296 392V996") +
    ladder(296, 1012) +
    // small switches and ladders of the west way
    crystal(92, 1030) +
    crystal(42, 774) +
    crystal(186, 626) +
    hop("M118 890V766") +
    ladder(118, 888) +
    ladder(118, 772) +
    hop("M84 766V624") +
    ladder(84, 760) +
    ladder(84, 636) +
    hop("M264 754V1010") +
    ladder(264, 750) +
    lever(240, 726) +
    lever(604, 590) +
    lever(385, 88) +
    '<rect x="352" y="446" width="76" height="54" rx="6" fill="#4b5358" stroke="#1c2023" stroke-width="3"/><circle cx="390" cy="473" r="20" fill="#f0652a" stroke="#1c2023" stroke-width="4"/><circle cx="390" cy="473" r="9" fill="#ffd45e"/>' +
    fire(390, 532, 1.3) +
    save(444, 1062),
  side: [
    [[118, 890], [62, 890]],
    [[84, 622], [60, 622]],
    [[613, 830], [584, 830]],
    [[385, 252], [92, 252]],
    [[385, 146], [92, 146]],
    [[385, 146], [696, 146]],
  ],
  all: [
    [[390, 1156], [390, 1026], [170, 1026], [170, 890], [118, 890]],
    [[118, 772], [84, 772]],
    [[84, 622], [244, 622], [244, 708]],
    [[390, 1026], [512, 1026], [512, 930], [613, 930], [613, 830], [687, 830], [687, 930], [767, 930], [767, 736], [600, 736], [600, 608]],
    [[296, 366], [385, 366], [385, 108]],
    [[390, 1026], [390, 556]],
  ],
  lab: {
    0: [14, 950, "start", ["Tablet", "Shard"]],
    1: [14, 552, "start", ["Knife of", "Blind x3"]],
    2: [766, 778, "end", ["Lightning Scroll I x3"]],
    3: [794, 660, "end", ["Crimson Pot"]],
    4: [14, 312, "start", ["Tablet Shard"]],
    5: [66, 204, "middle", ["Magicite"]],
    6: [722, 204, "middle", ["Hoodwink", "Garb"]],
  },
  mark: [
    [259, 708, 3, 128, 832, "start", "West switch"],
    [626, 574, 6, 604, 548, "middle", "East switch"],
    [408, 74, 10, 420, 50, "middle", "North switch"],
    [416, 514, 11, 489, 514, "start", "Ignis"],
  ],
  sub: [
    [430, 1140, "Start", "start"],
    [462, 1102, "Save"],
    [20, 40, "Upper level", "start"],
    [512, 374, "Small switches", "start"],
    [282, 422, "Long ladder", "end"],
    [490, 470, "Generator", "start"],
  ],
};
}

{
const floor = ([x, y, w, h]) =>
  `<rect x="${x}" y="${y + 8}" width="${w}" height="${h}" fill="#191818"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#989184"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#tile)"/>`;
const cell = (x, y, w, h, gap) =>
  floor([x, y, w, h]) +
  `<path d="M${x} ${y + h}V${y}H${x + w}V${y + h}" fill="none" stroke="#414147" stroke-width="6"/><path d="M${x} ${y + h}h${w}" fill="none" stroke="#34373c" stroke-width="9" stroke-dasharray="4 7"/>` +
  (gap ? `<path d="M${x} ${y + gap}v24" fill="none" stroke="#ccb38c" stroke-width="7" stroke-dasharray="4 4"/>` : "");
const stair = (x, y) =>
  `<rect x="${x - 26}" y="${y - 33}" width="52" height="66" fill="#a99c8c" stroke="#3c3940" stroke-width="4"/><path d="M${x - 24} ${y - 21}h48m-48 14h48m-48 14h48m-48 14h48" stroke="#4f4a4b" stroke-width="4"/>`;
const torch = (x, y) => fire(x, y, 0.55);

L.dungeon = [
  ["Phoenix Pinion x2", 211, 170, "dungeon", "c"],
  ["Tablet Shard (merchant's cell)", 278, 506, "dungeon", "t"],
  ["Pulse Cannon", 288, 649, "dungeon", "c"],
  ["Turbo Ether", 607, 434, "dungeon", "c"],
  ["Tablet Shard (Beefy Man's cell)", 145, 884, "dungeon", "t"],
  ["X-Potion and Mist Ether", 228, 919, "dungeon", "g"],
  ["Phoenix Pinion", 695, 876, "dungeon", "c"],
];
S.dungeon = {
  list: "dungeon",
  v: [0, 0, 800, 1030],
  z: 1.1,
  o: [3, 4, 5, 6, 7, 8, 9],
  base: () =>
    [
      [79, 206, 484, 64], [481, 78, 82, 128], [481, 270, 82, 459],
      [79, 270, 66, 473], [142, 475, 180, 72], [142, 623, 192, 58],
      [560, 510, 218, 60], [481, 725, 82, 224], [99, 932, 666, 66],
    ].map(floor).join("") +
    cell(151, 133, 114, 75) + cell(280, 133, 111, 75) + cell(404, 133, 56, 75) +
    cell(175, 457, 141, 90) + cell(175, 594, 149, 87) +
    cell(569, 399, 99, 113) + cell(669, 399, 105, 113, 43) +
    cell(106, 851, 175, 83) + cell(393, 890, 88, 44) + cell(620, 837, 145, 97) +
    `<path d="M712 459H609" stroke="#49b3ea" stroke-width="6" stroke-dasharray="9 6"/><path d="M483 108h78" stroke="#34373c" stroke-width="9" stroke-dasharray="4 7"/>` +
    stair(113, 302) + stair(522, 707) + save(584, 971) +
    man(342, 181, "#79548b") + man(716, 466, "#6d6e7b") + man(255, 515, "#6a8248") +
    man(734, 901, "#b1773c") + man(432, 916, "#647998") + torch(472, 290) + torch(145, 405) + torch(565, 692),
  all: [
    [[451, 938], [451, 975], [521, 975], [521, 240], [336, 240], [336, 205]],
    [[521, 211], [521, 79]],
  ],
  side: [
    [[336, 240], [211, 240], [211, 192]],
    [[211, 240], [112, 240], [112, 506], [254, 506]],
    [[112, 506], [112, 651], [261, 651]],
    [[521, 544], [738, 544], [738, 459], [711, 459]],
    [[451, 975], [146, 975], [146, 906]],
    [[228, 975], [228, 942]],
    [[521, 975], [695, 975], [695, 900]],
  ],
  lab: {
    0: [208, 112, "middle", ["Phoenix Pinion x2"]],
    1: [312, 461, "end", ["Tablet Shard"]],
    2: [324, 607, "end", ["Pulse Cannon"]],
    3: [606, 385, "middle", ["Turbo Ether"]],
    4: [145, 829, "middle", ["Tablet Shard"]],
    5: [230, 825, "start", ["X-Potion +", "Mist Ether"]],
    6: [760, 812, "end", ["Phoenix Pinion"]],
  },
  mark: [
    [438, 975, 1, 437, 876, "middle", "Your cell"],
    [356, 217, 2, 337, 108, "start", "Shera"],
    [545, 80, 10, 521, 52, "middle", "To the castle"],
  ],
  sub: [
    [80, 193, "Cells", "start"],
    [151, 382, "Lower block", "start"],
    [468, 408, "Middle passage", "end"],
    [728, 580, "Hidden gap"],
    [93, 795, "Start block", "start"],
    [583, 930, "Save"],
  ],
};
}

{
const floor = ([x, y, w, h, c]) =>
  `<rect x="${x}" y="${y + 8}" width="${w}" height="${h}" fill="#1d171a"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#tile)"/>`;
const hall = (x, y, w, h) => floor([x, y, w, h, "#a88d8c"]);
const room = (x, y, w, h) =>
  floor([x, y, w, h, "#bc9f92"]) +
  `<path d="M${x} ${y + h}V${y}H${x + w}V${y + h}" fill="none" stroke="#44383d" stroke-width="7"/>`;
const steps = (x, y) =>
  `<rect x="${x - 28}" y="${y - 29}" width="56" height="58" fill="#8f786f" stroke="#463237" stroke-width="3"/><path d="M${x - 27} ${y - 20}h54m-54 12h54m-54 12h54m-54 12h54" stroke="#4c393b" stroke-width="4"/>`;
const horse = (x, y) =>
  `<g transform="translate(${x} ${y})"><rect x="-20" y="6" width="40" height="12" fill="#514b55" stroke="#29242c" stroke-width="3"/><path d="M-15 7l5-20 15-2 5-12 8-1-2 8 9 7-4 7-11-4-3 17z" fill="#77717a" stroke="#3b343b" stroke-width="3"/></g>`;
const link = (d) =>
  `<path d="${d}" fill="none" stroke="#30252a" stroke-width="10"/><path d="${d}" fill="none" stroke="${RED}" stroke-width="6" stroke-dasharray="10 7"/>`;

L.zcastle = [
  ["Tablet Shard (behind the horse statue)", 334, 910, "zcastle", "t"],
  ["Tablet Shard (by the book)", 514, 636, "zcastle", "t"],
  ["Hairpin of Grace", 190, 919, "zcastle", "s"],
  ["Turbo Ether", 87, 612, "zcastle", "g"],
  ["X-Potion", 218, 612, "zcastle", "c"],
  ["Kikokusenga", 660, 611, "zcastle", "c"],
  ["Kaiser Sword", 540, 296, "zcastle", "c"],
  ["Mist Turbo Ether", 118, 331, "zcastle", "c"],
];
S.zcastle = {
  list: "zcastle",
  v: [0, 0, 800, 1130],
  z: 1.12,
  o: [2, 3, 4, 5, 6, 7, 10, 11],
  base: () =>
    hall(81, 1004, 657, 70) + hall(383, 838, 70, 247) + room(164, 894, 452, 109) +
    hall(43, 672, 734, 71) + room(43, 575, 237, 97) + room(467, 577, 131, 95) +
    room(619, 575, 156, 97) + hall(383, 519, 70, 315) +
    room(484, 243, 291, 176) + hall(82, 324, 402, 64) + hall(82, 184, 73, 176) +
    room(43, 65, 310, 145) +
    link("M418 837V796") + link("M418 520V464H635V419") +
    '<path d="M383 524h70M383 519h70" stroke="#6f3e3b" stroke-width="6" stroke-dasharray="4 5"/>' +
    '<rect x="395" y="699" width="46" height="98" rx="6" fill="#833c47"/><path d="M402 704v87m32-87v87" stroke="#c09b61" stroke-width="3"/>' +
    '<rect x="396" y="931" width="44" height="103" rx="6" fill="#833c47"/><path d="M402 938v89m32-89v89" stroke="#c09b61" stroke-width="3"/>' +
    '<rect x="173" y="899" width="34" height="16" fill="#6c4a72" stroke="#d3a45d" stroke-width="4"/>' +
    '<rect x="602" y="249" width="62" height="31" rx="5" fill="#874049" stroke="#3b2734" stroke-width="5"/><rect x="616" y="240" width="32" height="23" rx="4" fill="#874049" stroke="#3b2734" stroke-width="4"/>' +
    '<path d="M561 605h27m-27 11h27m-27 11h27" stroke="#573742" stroke-width="7"/>' +
    '<path d="M93 192h51" stroke="#842f3b" stroke-width="13"/>' +
    '<path d="M313 98l28-16 38 13 60 2v15h-60l-37 15-29-13z" fill="#9b6a4e" stroke="#432c30" stroke-width="4"/>' +
    horse(336, 962) + horse(502, 962) + steps(418, 865) + steps(418, 779) +
    steps(119, 285) + save(468, 540) + save(150, 232) +
    man(745, 628, "#6d4452") + tree(520, 279) + tree(552, 278) +
    fire(575, 256, 0.55) + fire(695, 256, 0.55),
  all: [
    [[730, 1037], [418, 1037], [418, 835]],
    [[418, 797], [418, 524]],
    [[635, 415], [635, 339]],
    [[602, 365], [119, 365], [119, 156], [307, 156]],
  ],
  side: [
    [[418, 973], [336, 973], [336, 935]],
    [[336, 973], [190, 973], [190, 941]],
    [[418, 707], [522, 707], [522, 655]],
    [[522, 707], [696, 707], [696, 643], [674, 618]],
    [[696, 643], [744, 640]],
    [[418, 707], [126, 707], [126, 646], [106, 625]],
    [[126, 647], [218, 647], [218, 634]],
    [[635, 365], [540, 365], [540, 318]],
    [[119, 365], [119, 352]],
  ],
  lab: {
    0: [396, 875, "end", ["Tablet Shard"]],
    1: [507, 590, "middle", ["Tablet Shard"]],
    2: [36, 875, "start", ["Hairpin of Grace"]],
    3: [43, 551, "start", ["Turbo Ether"]],
    4: [218, 575, "middle", ["X-Potion"]],
    5: [696, 562, "middle", ["Kikokusenga"]],
    6: [493, 308, "end", ["Kaiser Sword"]],
    7: [155, 284, "start", ["Mist Turbo Ether"]],
  },
  mark: [
    [609, 1037, 1, 609, 1096, "middle", "Wraith Soldiers"],
    [747, 653, 8, 768, 698, "end", "Captain"],
    [630, 317, 9, 756, 302, "end", "Emperor"],
    [158, 156, 12, 145, 109, "middle", "Evan"],
    [307, 155, 13, 332, 197, "start", "Lazarov"],
  ],
  sub: [
    [738, 1010, "From the dungeon", "end"],
    [364, 1080, "1F Hall", "end"],
    [368, 760, "2F Landing", "end"],
    [502, 543, "Save", "start"],
    [608, 658, "Book", "end"],
    [764, 240, "Throne Room", "end"],
    [399, 442, "To the throne", "end"],
    [184, 235, "Save", "start"],
    [57, 50, "Roof", "start"],
  ],
};
}
