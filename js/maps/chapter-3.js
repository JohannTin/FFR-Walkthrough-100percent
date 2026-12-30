// Chapter 3 maps, one block per area. Same layout as chapter-1-part-1.js: L = items, S = drawing, route and labels.
{
L.olds = [
  ["Mist Hi-Potion", 292, 1076, "olds", "s"],
  ["Hasaito", 78, 936, "olds", "s"],
  ["Firion", 340, 956, "olds", "v"],
  ["Gold Needle x3", 520, 690, "olds", "s"],
  ["Talisman", 672, 1080, "olds", "s"],
  ["Shuriken x3", 706, 484, "olds", "s"],
  ["Squall", 716, 372, "olds", "v"],
  ["Wind Scroll I x3", 92, 690, "olds", "s"],
  ["Tidus", 58, 566, "olds", "v"],
  ["Knife of Confuse x2", 664, 226, "olds", "s"],
  ["Gold Needle x2", 372, 196, "olds", "s"],
];
const cave = (x, y, s = 40, c = "#161616") =>
    peak(x, y, s) + `<path d="M${x - 14} ${y}v-14q14-18 28 0v14z" fill="${c}" stroke="#2a2617" stroke-width="2.5"/>`,
  plank = (d) =>
    `<path d="${d}" stroke="#2a2617" stroke-width="28"/><path d="${d}" stroke="#a5713f" stroke-width="20"/><path d="${d}" stroke="#5e3a1a" stroke-width="20" stroke-dasharray="3 7"/>`,
  river = (d, w = 20) =>
    `<path d="${d}" fill="none" stroke="#2f3a1d" stroke-width="${w + 6}" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#3d6d86" stroke-width="${w}" stroke-linejoin="round"/>`,
  ruby = (x, y) =>
    `<path d="M${x - 13} ${y - 5}l7-9h12l7 9-13 18z" fill="#e0405a" stroke="#4a0a18" stroke-width="2.5" stroke-linejoin="round"/><path d="M${x - 13} ${y - 5}h26M${x - 5} ${y - 5}l5 18 5-18" fill="none" stroke="#ffb3c0" stroke-width="1.5"/>`,
  mech = (x, y) =>
    `<g transform="translate(${x} ${y})" stroke="#1c2023" stroke-width="2.5"><path d="M-12 8v12M12 8v12" stroke-width="6"/><rect x="-17" y="-14" width="34" height="24" rx="5" fill="#7c868c"/><path d="M-17-4h-9v12M17-4h9v12" fill="none" stroke-width="5"/><circle cy="-3" r="5" fill="#e23b2e"/></g>`;
S.olds = {
  list: "olds",
  v: [0, 0, 780, 1170],
  z: 1.2,
  o: [1, 3, 4, 6, 9, 11, 12, 15, 16, 17, 18],
  base: () =>
    '<rect x="-50" y="-50" width="880" height="1270" fill="#3d6d86"/>' +
    '<path d="M250 40L420 26L640 60L740 150L764 330L752 560L716 660L740 800L744 960L736 1110L620 1130L520 1110L450 1150L340 1140L220 1112L110 1050L26 1000L30 880L60 800L24 700L20 520L70 400L60 300L130 170z" fill="#4a5a31" stroke="#6f5f38" stroke-width="5" stroke-linejoin="round"/>' +
    '<path d="M222 1112L340 1140L450 1150L520 1112L470 1076L380 1086L300 1104z" fill="#cbb988"/>' +
    river("M330 266V600Q330 740 230 800T48 842") +
    river("M262 390Q270 560 262 640T300 740") +
    river("M480 540Q560 500 640 530T760 542") +
    '<ellipse cx="500" cy="100" rx="96" ry="42" fill="#3d6d86" stroke="#2f3a1d" stroke-width="4"/><path d="M450 96h34M510 112h40" stroke="#7fb0c4" stroke-width="3" stroke-linecap="round"/>' +
    roads(
      [
        "M440 1120L446 1020L430 900L440 760L430 626",
        "M430 626H196L210 520L218 440",
        "M218 470L150 440L118 420",
        "M196 626L180 700V750",
        "M180 700L92 690L62 580",
        "M430 626H594L590 540L530 440L460 402L590 340L520 290",
        "M590 340L664 236",
        "M520 290L430 270L372 206",
        "M594 626L660 720L730 756",
        "M594 626L690 600L708 480L716 390",
        "M470 626L520 690",
        "M440 780L520 800L560 826",
        "M520 800L508 890L560 960L640 970L668 1076",
        "M440 1086L292 1076L204 1010L78 936",
        "M446 1000L340 960",
        "M432 880H340",
      ],
      16,
    ) +
    plank("M312 626H348") +
    plank("M246 626H280") +
    plank("M590 552V500") +
    plank("M697 556V520") +
    plank("M716 750L768 772") +
    // Olderion: a round white city in the water
    '<ellipse cx="430" cy="530" rx="74" ry="56" fill="#3d6d86" stroke="#2f3a1d" stroke-width="4"/><g stroke="#2a2617" stroke-width="2.5"><path d="M374 548V516h18v-26q14-22 28 0v10h20v-22q15-26 30 0v38h18v32q-56 34-114 0z" fill="#e4e2d6"/><path d="M390 492q16-30 32 0zM438 480q17-36 34 0z" fill="#3f8fc0"/><path d="M418 562v-22q12-16 24 0v22z" fill="#5a4a34"/></g>' +
    plank("M430 566V604") +
    // the seven waterfalls left of the Waterfall Way door
    '<path d="M142 398V336l20-14h112l16 14v62z" fill="#8b7a5e" stroke="#2a2617" stroke-width="2.5"/>' +
    [150, 160, 170, 180, 190]
      .map((x) => `<path d="M${x} 334v62" stroke="#bfe0ee" stroke-width="5"/>`)
      .join("") +
    '<path d="M204 398v-26q15-20 30 0v26z" fill="#161616" stroke="#2a2617" stroke-width="2.5"/>' +
    '<ellipse cx="592" cy="1006" rx="40" ry="20" fill="#3d6d86" stroke="#2f3a1d" stroke-width="3"/><ellipse cx="712" cy="960" rx="20" ry="12" fill="#3d6d86" stroke="#2f3a1d" stroke-width="3"/>' +
    all(peak, [
      [310, 130, 44],
      [196, 216, 46],
      [126, 292, 34],
      [310, 270, 38],
      [610, 160, 40],
      [690, 170, 30],
      [604, 900, 36],
      [50, 660, 24],
    ]) +
    all(tree, [
      [286, 912],
      [300, 1000],
      [272, 958],
      [390, 990],
      [500, 760],
      [600, 780],
      [630, 800],
      [250, 880],
      [170, 890],
      [380, 700],
      [130, 500],
      [470, 1020],
      [520, 1050],
    ]) +
    cave(520, 290, 46) +
    cave(330, 868, 38, "#6d1626") +
    cave(566, 838, 38) +
    house(180, 772, 72, "#9a5a3a") +
    mech(200, 984) +
    ruby(104, 418) +
    ruby(656, 960) +
    ruby(688, 612),
  side: [
    [[440, 1086], [318, 1078]],
    [[268, 1062], [226, 1028]],
    [[172, 992], [104, 950]],
    [[446, 1000], [368, 968]],
    [[432, 880], [356, 880]],
    [[470, 626], [506, 670]],
    [[440, 780], [520, 800], [548, 818]],
    [[520, 800], [508, 890], [560, 960], [634, 968]],
    [[660, 984], [670, 1052]],
    [[594, 626], [664, 608]],
    [[692, 590], [704, 510]],
    [[709, 456], [714, 402]],
    [[218, 470], [150, 440], [124, 426]],
    [[196, 626], [180, 700]],
    [[180, 700], [118, 693]],
    [[86, 664], [66, 596]],
    [[590, 340], [648, 256]],
    [[520, 290], [430, 270], [388, 220]],
  ],
  all: [
    [[440, 1120], [446, 1020], [430, 900], [440, 760], [430, 580]],
    [[430, 626], [594, 626], [590, 540], [530, 440], [460, 402], [590, 340], [530, 298]],
    [[430, 626], [196, 626], [210, 520], [218, 410]],
    [[594, 626], [660, 720], [744, 762]],
  ],
  lab: {
    0: [292, 1128, "middle", ["Mist", "Hi-Potion"]],
    1: [78, 988, "middle", ["Hasaito"]],
    2: [330, 1010, "middle", ["Firion"]],
    3: [548, 690, "start", ["Gold", "Needle x3"]],
    4: [672, 1130, "middle", ["Talisman"]],
    5: [684, 478, "end", ["Shuriken", "x3"]],
    6: [690, 372, "end", ["Squall"]],
    7: [92, 742, "middle", ["Wind", "Scroll x3"]],
    8: [94, 566, "start", ["Tidus"]],
    9: [664, 278, "middle", ["Knife of", "Confuse x2"]],
    10: [350, 170, "end", ["Gold", "Needle x2"]],
  },
  mark: [
    [228, 964, 2, 200, 1034, "middle", "Destroyers"],
    [364, 838, 5, 318, 808, "middle", "Ruby Cave"],
    [600, 808, 7, 620, 838, "start", "Rukh Cave"],
    [676, 942, 8, 716, 918, "middle", "1st Ruby"],
    [708, 596, 10, 690, 652, "middle", "2nd Ruby"],
    [122, 402, 13, 60, 384, "middle", "3rd Ruby"],
    [216, 732, 14, 176, 800, "middle", "Dwelling"],
  ],
  sub: [
    [462, 1144, "Start", "start"],
    [500, 604, "Olderion", "start"],
    [512, 332, "Cave of Waters", "end"],
    [500, 164, "Lake Dorr"],
    [748, 806, "Port", "end"],
    [240, 312, "Waterfall Way"],
  ],
};
}
{
L.older = [
  ["Tablet Shard (gondola pier)", 566, 868, "older", "t"],
  ["Jump rope: Magicite Shard, Mist Hi-Potion, Mist Ether", 168, 896, "older", "g"],
  ["Jeweled Ring", 62, 908, "older", "c"],
  ["Tablet Shard (central plaza)", 374, 596, "older", "t"],
  ["Tablet Shard (north plaza)", 450, 326, "older", "t"],
  ["Rock Piercer", 508, 382, "older", "c"],
  ["Tablet Shard (stone bridge)", 640, 502, "older", "t"],
  ["Mirage Robe", 712, 306, "older", "c"],
];
const block = (x, y, w, h) =>
    `<rect x="${x}" y="${y + 10}" width="${w}" height="${h}" rx="8" fill="#22424f"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="#8f8877"/>`,
  street = (a, w = 38) =>
    `<g fill="none" stroke-linejoin="round" stroke-linecap="round">${a.map((d) => `<path d="${d}" stroke="#cdbca8" stroke-width="${w}"/>`).join("")}</g>`,
  bridge = (x1, y1, x2, y2, w = 38) =>
    `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="#2a2617" stroke-width="${w + 8}"/><path d="M${x1} ${y1}L${x2} ${y2}" stroke="#b5ada0" stroke-width="${w}"/><path d="M${x1} ${y1}L${x2} ${y2}" stroke="#6f695f" stroke-width="${w}" stroke-dasharray="3 12"/>`,
  boat = (x, y) =>
    `<path d="M${x - 34} ${y - 10}q6 22 20 22h28q14 0 20-22-10 8-20 8h-28q-10 0-20-8z" fill="#6b3a1c" stroke="#2c1508" stroke-width="2.5" stroke-linejoin="round"/>`,
  statue = (x, y) =>
    `<rect x="${x - 9}" y="${y}" width="18" height="10" fill="#8d8272" stroke="#2a2617" stroke-width="2"/><path d="M${x - 6} ${y}q0-14 6-16 6 2 6 16z" fill="#e6e0d2" stroke="#2a2617" stroke-width="2"/><circle cx="${x}" cy="${y - 20}" r="5" fill="#e6e0d2" stroke="#2a2617" stroke-width="2"/>`,
  T = "#3f8f8c";
S.older = {
  list: "older",
  v: [0, 0, 800, 1060],
  z: 1.2,
  bz: 1.1,
  o: [1, 2, 3, 4, 6, 7, 9, 10],
  base: () =>
    '<rect x="-50" y="-50" width="900" height="1160" fill="#3d6d86"/>' +
    '<path d="M30 60h40M250 60h46M400 130h40M270 170h40M40 560h50M170 620h44M60 720h40M210 540h40M700 640h40M560 1030h40M130 1030h44M740 200h34" stroke="#7fb0c4" stroke-width="3" stroke-linecap="round"/>' +
    block(116, 800, 410, 190) +
    block(600, 884, 190, 116) +
    block(630, 690, 160, 100) +
    block(350, 300, 200, 134) +
    block(246, 330, 110, 90) +
    block(24, 330, 166, 90) +
    block(540, 50, 180, 126) +
    '<circle cx="450" cy="612" r="118" fill="#22424f"/><circle cx="450" cy="602" r="118" fill="#8f8877"/><circle cx="450" cy="602" r="102" fill="#cdbca8"/><circle cx="450" cy="602" r="102" fill="none" stroke="#a5957f" stroke-width="3" stroke-dasharray="14 8"/>' +
    '<circle cx="712" cy="340" r="66" fill="#22424f"/><circle cx="712" cy="332" r="66" fill="#8f8877"/><circle cx="712" cy="332" r="54" fill="#cdbca8"/>' +
    bridge(362, 800, 400, 690) +
    bridge(530, 652, 640, 726) +
    bridge(526, 956, 606, 956, 32) +
    bridge(246, 378, 188, 378) +
    bridge(452, 990, 452, 1064, 46) +
    bridge(452, 494, 452, 430, 44) +
    bridge(546, 556, 690, 474) +
    bridge(690, 474, 706, 388) +
    bridge(545, 318, 580, 170, 30) +
    street(["M136 908H452", "M340 908L362 800", "M640 726H760", "M606 956H770", "M246 378H372", "M188 378H50", "M142 378V280"]) +
    '<rect x="378" y="838" width="142" height="136" rx="6" fill="#cdbca8"/><rect x="368" y="314" width="164" height="110" rx="6" fill="#cdbca8"/><rect x="556" y="122" width="150" height="44" rx="6" fill="#cdbca8"/>' +
    [
      [30, 888, 100, 44, "w"],
      [508, 846, 92, 44, "w"],
      [92, 216, 100, 74, "w"],
      [556, 28, 60, 34, "w"],
    ]
      .map(flat)
      .join("") +
    '<path d="M522 838h26v8h-26zM526 828h18v10h-18zM530 818h10v10h-10z" fill="#b5ada0" stroke="#2a2617" stroke-width="2"/>' +
    '<ellipse cx="450" cy="600" rx="36" ry="25" fill="#5a97b3" stroke="#6f695f" stroke-width="5"/><path d="M438 598h22" stroke="#d5e8f0" stroke-width="3"/>' +
    statue(402, 606) +
    statue(500, 606) +
    '<g transform="translate(600 598)"><circle r="34" fill="none" stroke="#2c1508" stroke-width="13"/><circle r="34" fill="none" stroke="#a5713f" stroke-width="7"/><path d="M-34 0H34M0-34V34M-24-24L24 24M24-24L-24 24" stroke="#2c1508" stroke-width="5"/><circle r="7" fill="#a5713f" stroke="#2c1508" stroke-width="2"/></g>' +
    boat(652, 858) +
    boat(52, 960) +
    boat(230, 262) +
    boat(500, 44) +
    `<g stroke="#2a2617" stroke-width="2.5"><path d="M24 398V340h12v-10h40v10h12v58H74V366q-18-20-36 0v32z" fill="#b5ada0"/><path d="M410 1030V986h12v-12h14v56zM494 1030V986h-12v-12h-14v56z" fill="#b5ada0"/></g>` +
    '<path d="M632 494h16l-3 14h-10z" fill="#a5573a" stroke="#2a2617" stroke-width="2"/>' +
    house(248, 884, 104, "#9a5a3a") +
    house(720, 938, 112, "#3f7fc0") +
    house(672, 126, 82, T) +
    house(748, 716, 72, T) +
    tree(268, 360) +
    [[600, 700], [582, 142], [218, 378]].map(([x, y]) => `<ellipse cx="${x}" cy="${y + 4}" rx="24" ry="15" fill="#6a4a8a" stroke="#2a1838" stroke-width="2.5"/><path d="M${x - 14} ${y + 6}q7-6 14 0t14 0" fill="none" stroke="#b79ad6" stroke-width="3"/>`).join("") +
    all(tree, [
      [450, 384],
      [712, 290],
    ]) +
    man(414, 520, "#5f8fb0") +
    man(386, 372, "#c98b3a") +
    man(142, 256, "#3d6fb0") +
    man(640, 148, "#c98bb0") +
    man(306, 946, "#6d5a94") +
    man(640, 948, "#8a7d9a"),
  side: [
    [[452, 868], [542, 868]],
    [[340, 908], [92, 908]],
    [[452, 956], [640, 956]],
    [[396, 700], [374, 624]],
    [[530, 560], [560, 548], [690, 474], [706, 388], [712, 334]],
    [[504, 652], [532, 653], [590, 690]],
    [[530, 332], [545, 318], [580, 170], [580, 146]],
    [[142, 378], [64, 378]],
  ],
  all: [[[452, 1056], [452, 908], [340, 908], [362, 800], [396, 700], [476, 672], [538, 628], [530, 556], [452, 516], [452, 412], [372, 378], [142, 378], [142, 280]]],
  lab: {
    0: [600, 822, "middle", ["Tablet Shard"]],
    1: [172, 962, "middle", ["Jump rope"]],
    2: [12, 838, "start", ["Jeweled", "Ring"]],
    3: [322, 580, "end", ["Tablet", "Shard"]],
    4: [440, 286, "middle", ["Tablet Shard"]],
    5: [560, 388, "start", ["Rock", "Piercer"]],
    6: [690, 536, "start", ["Tablet", "Shard"]],
    7: [716, 224, "middle", ["Mirage", "Robe"]],
  },
  mark: [
    [432, 500, 5, 384, 516, "end", "Soldier"],
    [404, 352, 8, 340, 316, "end", "Youth"],
    [162, 236, 11, 142, 200, "middle", "Nichol"],
    [616, 684, 12, 590, 756, "middle", "Water spot"],
    [566, 128, 13, 530, 118, "end", "Water spot"],
    [660, 130, 14, 740, 160, "middle", "Sarah"],
    [218, 356, 15, 236, 446, "middle", "Water spot"],
    [328, 936, 16, 346, 962, "start", "Ilias"],
    [84, 340, 17, 12, 446, "start", "Old Town"],
    [660, 930, 18, 640, 1000, "middle", "Woman"],
  ],
  sub: [
    [240, 806, "Inn, save"],
    [724, 854, "Shops"],
    [560, 1040, "Start"],
    [690, 38, "Orphanage"],
  ],
};
}
{
const lane = (d, w = 36) =>
  `<g fill="none" stroke-linejoin="round" stroke-linecap="round"><path d="${d}" stroke="#0c0c0c" stroke-width="${w + 8}" transform="translate(0 5)"/><path d="${d}" stroke="#7f7050" stroke-width="${w + 8}"/><path d="${d}" stroke="#3d7f9e" stroke-width="${w}"/><path d="${d}" stroke="#7fbcd2" stroke-width="2.5" stroke-dasharray="14 22"/></g>`;
const raft = (x, y) =>
  `<g stroke="#2a1a0c" stroke-width="2.5"><rect x="${x - 18}" y="${y - 13}" width="36" height="26" rx="3" fill="#b98a4e"/><path d="M${x - 18} ${y - 4}h36M${x - 18} ${y + 5}h36"/></g>`;
const knob = (x, y) =>
  `<rect x="${x - 8}" y="${y - 22}" width="16" height="32" fill="#e0d8c4" stroke="#2a2617" stroke-width="2.5"/><circle cx="${x}" cy="${y - 24}" r="8" fill="#6fd3ea" stroke="#12384f" stroke-width="2.5"/>`;
const rungs = (x, a, b) =>
  `<path d="M${x - 9} ${a}V${b}M${x + 9} ${a}V${b}${Array.from({ length: Math.floor((b - a) / 14) }, (_, i) => `M${x - 9} ${a + 8 + i * 14}h18`).join("")}" stroke="#8a5a34" stroke-width="4" fill="none"/>`;
const falls = (x, y, w, h) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#5fa9c6"/><path d="M${x + w * 0.2} ${y}v${h}M${x + w * 0.5} ${y}v${h}M${x + w * 0.8} ${y}v${h}" stroke="#d9eef7" stroke-width="4" stroke-dasharray="26 9"/><ellipse cx="${x + w / 2}" cy="${y + h}" rx="${w * 0.72}" ry="13" fill="#d9eef7" fill-opacity=".8"/>`;
L.cave = [
  ["Magicite Shard", 472, 982, "cave", "c"],
  ["Total Calisthenics", 762, 908, "cave", "c"],
  ["Tablet Shard", 582, 786, "cave", "t"],
  ["Shuriken x3", 756, 552, "cave", "c"],
  ["Ice Scroll I x2", 482, 398, "cave", "c"],
  ["Ninja Gear", 710, 208, "cave", "c"],
  ["Tablet Shard", 300, 646, "cave", "t"],
  ["Tablet Shard", 46, 630, "cave", "t"],
];
S.cave = {
  list: "cave",
  v: [0, 0, 800, 1190],
  z: 1.2,
  o: [1, 2, 3, 4, 5, 6, 7, 9],
  base: () =>
    '<rect x="4" y="100" width="138" height="1086" rx="8" fill="#20301f"/><rect width="800" height="140" fill="#7f9a4c"/>' +
    '<path d="M170 72Q180 14 330 18T640 26Q742 48 716 88T520 124T260 122Q168 118 170 72z" fill="#d8c48f"/><path d="M182 72Q192 24 332 27T634 36Q724 54 704 84T518 114T264 112Q180 110 182 72z" fill="#3d6d86"/>' +
    '<path d="M250 88q14-9 28 0t28 0M500 60q14-9 28 0t28 0M560 92q14-9 28 0t28 0M300 48q14-9 28 0t28 0" fill="none" stroke="#7fbcd2" stroke-width="3"/>' +
    all(tree, [[24, 44], [58, 34], [128, 46], [24, 120], [140, 124], [768, 52], [744, 124], [780, 112]]) +
    lane("M600 1060H400V850H545V925H590V990H635V828") +
    lane("M472 1060V1015") +
    lane("M740 672V590M740 672H672V705H400V520H540V610H630V462") +
    lane("M480 520V490") +
    '<rect x="446" y="238" width="338" height="96" fill="#7f7050"/><rect x="450" y="242" width="330" height="88" fill="#3d7f9e"/><path d="M700 262h50M690 306h60M480 254h40M500 314h60" stroke="#7fbcd2" stroke-width="2.5" stroke-dasharray="14 10"/>' +
    falls(172, 690, 58, 330) +
    falls(276, 566, 50, 56) +
    '<ellipse cx="201" cy="1022" rx="46" ry="16" fill="#3d7f9e" stroke="#7f7050" stroke-width="4"/>' +
    [
      // entrance hall and the way to the first raft
      [150, 1056, 208, 116, 2],
      [356, 1102, 210, 38, 1],
      [560, 1084, 82, 56, 1],
      // hall 1
      [440, 958, 64, 50, 0],
      [655, 884, 140, 50, 0],
      [552, 764, 240, 50, 1],
      [722, 744, 36, 24, "s"],
      // hall 2
      [690, 698, 102, 46, 1],
      [708, 530, 84, 46, 0],
      [456, 436, 48, 58, "s"],
      [430, 376, 104, 50, 0],
      // hall 3
      [604, 338, 52, 112, "s"],
      [494, 184, 288, 50, 1],
      [396, 260, 52, 50, 1],
      [326, 260, 72, 42, 1],
      [326, 300, 42, 322, 1],
      // upper floor
      [152, 620, 216, 62, 2],
      [192, 528, 44, 94, "s"],
      [152, 416, 150, 114, 2],
      // north terraces
      [12, 1090, 140, 56, "g"],
      [12, 850, 122, 54, "g"],
      [12, 610, 122, 54, "g"],
      [12, 370, 122, 54, "g"],
      [55, 138, 40, 234, "p"],
    ]
      .map(slab)
      .join("") +
    '<path d="M660 930v-26q0-22 18-22" fill="none" stroke="#0c0c0c" stroke-width="7"/>' +
    '<rect x="145" y="1094" width="9" height="44" fill="#6b4a2a" stroke="#1c1208" stroke-width="2.5"/>' +
    rungs(40, 906, 1092) +
    rungs(108, 666, 852) +
    rungs(108, 426, 612) +
    `<path d="M256 684V1056" stroke="#8a5a34" stroke-width="5" stroke-dasharray="12 9"/>` +
    knob(626, 1112) +
    knob(776, 720) +
    knob(520, 212) +
    raft(600, 1064) +
    raft(740, 672) +
    save(322, 1098) +
    save(176, 658) +
    beast(214, 474) +
    beast(400, 76),
  side: [
    [[472, 1060], [472, 1004]],
    [[635, 910], [738, 910]],
    [[635, 790], [604, 790]],
    [[740, 655], [740, 574]],
    [[480, 520], [480, 418]],
    [[572, 286], [572, 212], [686, 212]],
    [[108, 640], [70, 640]],
  ],
  all: [
    [[230, 1170], [230, 1121], [600, 1121], [600, 1060], [400, 1060], [400, 850], [545, 850], [545, 925], [590, 925], [590, 990], [635, 990], [635, 790], [740, 790], [740, 672], [672, 672], [672, 705], [400, 705], [400, 520], [540, 520], [540, 610], [630, 610], [630, 286], [347, 286], [347, 658], [214, 658], [214, 506]],
    [[230, 1121], [40, 1121], [40, 878], [108, 878], [108, 398], [75, 398], [75, 76], [180, 76], [364, 76]],
  ],
  lab: {
    0: [472, 900, "middle", ["Magicite", "Shard"]],
    1: [798, 962, "end", ["Total", "Calisthenics"]],
    2: [542, 800, "end", ["Tablet Shard"]],
    3: [798, 510, "end", ["Shuriken x3"]],
    4: [476, 362, "middle", ["Ice Scroll I x2"]],
    5: [700, 170, "middle", ["Ninja Gear"]],
    6: [274, 716, "start", ["Tablet", "Shard"]],
    7: [14, 692, "start", ["Tablet", "Shard"]],
  },
  mark: [
    [252, 446, 8, 152, 396, "start", "Wave Lopros"],
    [440, 52, 10, 464, 72, "start", "Leviathan"],
  ],
  sub: [
    [250, 1158, "Start", "start"],
    [352, 1080, "Save", "end"],
    [270, 860, "Rope", "start"],
    [270, 884, "ladder", "start"],
    [160, 712, "Save", "start"],
    [76, 1172, "2nd visit"],
    [280, 1000, "Entrance", "start"],
    [600, 1166, "Hall 1"],
    [470, 620, "Hall 2"],
    [742, 316, "Hall 3"],
    [160, 372, "Upper floor", "start"],
    [560, 104, "Lake Dorr"],
    [796, 872, "Pure Water", "end"],
  ],
};
}
{
L.oldtown = [
  ["Ether", 500, 660, "oldtown", "c", 1],
  ["Mist Hi-Potion", 226, 560, "oldtown", "c", 1],
  ["Lightning Scroll I x3", 742, 312, "oldtown", "c", 1],
];
const road = (d, w) =>
    `<path d="${d}" fill="none" stroke="#22424f" stroke-width="${w}" transform="translate(0 9)"/><path d="${d}" fill="none" stroke="#a89f8d" stroke-width="${w}"/><path d="${d}" fill="none" stroke="#c3b7a2" stroke-width="${w - 14}"/>`,
  puddle = (x, y, r) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.36}" fill="#5a97b3" opacity=".75"/>`,
  rubble = (x, y) =>
    `<path d="M${x - 16} ${y + 6}l4-14 10-2 4 8 8-4 8 12z" fill="#7d7464" stroke="#2a2617" stroke-width="2" stroke-linejoin="round"/>`,
  mob = (x, y, c) =>
    `<path d="M${x - 15} ${y + 12}q-3-26 15-28 18 2 15 28l-7-5-8 5-8-5z" fill="${c}" stroke="#1c1a17" stroke-width="2.5" stroke-linejoin="round"/><path d="M${x - 6} ${y - 4}h3M${x + 4} ${y - 4}h3" stroke="#ffd45e" stroke-width="4"/>`,
  dragon = (x, y) =>
    `<g transform="translate(${x} ${y})" stroke="#12384f" stroke-width="3" stroke-linejoin="round"><path d="M-46 26Q-60-4-34-14-8-22-14 2-18 22 8 22 36 20 30-6 26-24 8-26L-2-44 20-38Q50-32 50 0 50 36 8 38-26 38-46 26z" fill="#4f9fc4"/><path d="M8-26L-20-22-12-36-2-44z" fill="#8fd6ff"/><path d="M4-33h4" stroke="#ffd45e" stroke-width="5"/></g>`,
  T = "#3f8f8c";
S.oldtown = {
  list: "oldtown",
  v: [0, 0, 800, 900],
  z: 1.25,
  bz: 1.1,
  o: [3, 8, 9],
  base: () =>
    '<rect x="-50" y="-50" width="900" height="1000" fill="#3d6d86"/>' +
    '<path d="M20 60h40M180 120h44M30 860h40M320 860h50M600 600h44M690 520h40M280 660h34M180 440h30" stroke="#7fb0c4" stroke-width="3" stroke-linecap="round"/>' +
    '<g fill="#6f6959"><rect x="120" y="140" width="250" height="140" rx="8"/><rect x="545" y="376" width="300" height="118" rx="8"/><rect x="520" y="640" width="320" height="130" rx="8"/><rect x="110" y="640" width="370" height="130" rx="8"/><rect x="110" y="310" width="230" height="110" rx="8"/></g>' +
    road("M800 780H90V290H790", 58) +
    road("M430 290V470", 50) +
    road("M500 780V640", 48) +
    road("M430 456L350 520", 30) +
    road("M280 566L200 566", 44) +
    '<path d="M350 518L322 540M302 552L276 566" stroke="#2a2617" stroke-width="34"/><path d="M350 518L322 540M302 552L276 566" stroke="#b5ada0" stroke-width="26"/>' +
    '<rect x="58" y="560" width="64" height="64" fill="#3d6d86"/><path d="M90 556V628" stroke="#2a2617" stroke-width="50"/><path d="M90 556V628" stroke="#b5ada0" stroke-width="42"/><path d="M90 556V628" stroke="#6f695f" stroke-width="42" stroke-dasharray="3 12"/>' +
    '<rect x="510" y="86" width="236" height="150" fill="#22424f"/><rect x="510" y="76" width="236" height="150" fill="#c3b7a2" stroke="#a89f8d" stroke-width="7"/><path d="M510 226h236M560 80v142M628 80v142M696 80v142M514 126h228M514 176h228" stroke="#a5957f" stroke-width="2"/><rect x="600" y="222" width="56" height="44" fill="#c3b7a2"/>' +
    '<g stroke="#2a2617" stroke-width="2.5" fill="#b5ada0"><path d="M54 470V420h14v-10h44v10h14v50h-14v-26q-22-20-44 0v26z"/><path d="M766 748v-28h34v-14h20v110h-20v-6h-34v-16h26v-46z"/></g>' +
    puddle(260, 786, 34) + puddle(640, 292, 30) + puddle(200, 296, 28) + puddle(560, 200, 32) + puddle(96, 690, 18) +
    house(200, 226, 84, T) + house(310, 226, 84, "#8b4a3a") +
    house(610, 466, 84, "#8b4a3a") + house(720, 466, 84, T) +
    house(610, 730, 84, T) + house(710, 730, 76, "#8b4a3a") +
    house(200, 730, 84, "#8b4a3a") + house(310, 730, 84, T) + house(400, 730, 60, "#8b4a3a") +
    house(200, 396, 84, T) +
    rubble(376, 470) + rubble(160, 800) + rubble(540, 268) + rubble(730, 210) +
    '<path d="M520 672h26v10h-26zM522 682v10M544 682v10" fill="#7a4a24" stroke="#2c1508" stroke-width="2.5"/>' +
    mob(660, 758, "#6a4a7a") + mob(142, 758, "#7a5a2a") + mob(116, 516, "#7a3a3a") +
    man(540, 762, "#c98b3a") +
    save(396, 270) +
    man(476, 268, "#5f8fb0") +
    '<g transform="translate(446 420)"><path d="M-12 12q-4-16 6-18l-2-12 6 5h6l6-5-2 12q8 4 4 18z" fill="#efe6d0" stroke="#26231a" stroke-width="2.5" stroke-linejoin="round"/><path d="M-1-6h2M6-6h2" stroke="#26231a" stroke-width="3"/></g>' +
    dragon(628, 140),
  side: [
    [[500, 780], [500, 688]],
    [[430, 312], [430, 456], [350, 519], [288, 566], [256, 566]],
    [[628, 290], [742, 290]],
  ],
  all: [[[780, 780], [90, 780], [90, 290], [628, 290], [628, 194]]],
  lab: {
    0: [474, 652, "end", ["Ether !"]],
    1: [214, 618, "middle", ["Mist", "Hi-Potion !"]],
    2: [788, 354, "end", ["Lightning", "Scroll x3 !"]],
  },
  mark: [
    [684, 744, 1, 660, 844, "middle", "Fight"],
    [558, 744, 2, 540, 844, "middle", "Boy"],
    [166, 744, 4, 130, 844, "middle", "Fight"],
    [138, 498, 5, 160, 506, "start", "Fight"],
    [494, 252, 6, 466, 350, "start", "Free healer"],
    [472, 406, 7, 496, 430, "start", "Cat"],
    [690, 106, 10, 628, 56, "middle", "Water Dragon"],
  ],
  sub: [
    [790, 844, "Start", "end"],
    [396, 236, "Save", "middle"],
  ],
};
}
{
const fall = (x, y, w, h) =>
  `<rect x="${x - w / 2}" y="${y}" width="${w}" height="${h}" fill="#5fa9cc"/><path d="${[0.2, 0.5, 0.8].map((k, i) => `M${x - w / 2 + w * k} ${y + 4 + i * 5}V${y + h - 6}`).join("")}" stroke="#e2f3fa" stroke-width="3" stroke-linecap="round"/><path d="M${x - w / 2 - 6} ${y + h}q6-14 14-4 6-12 14-2 8-10 ${Math.max(6, w - 28)} 6z" fill="#e2f3fa"/>`;
const pool = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="#24495c"/>`;
const rock = (x, y) =>
  `<path d="M${x - 30} ${y + 18}l6-22 16-10 22 4 14 14 2 14z" fill="#8d8272" stroke="#2a2617" stroke-width="2.5"/>`;
L.falls = [
  ["Aquatic Veil", 580, 1000, "falls", "c"],
  ["Eye Drops x2", 745, 1156, "falls", "c"],
  ["Tablet Shard", 745, 900, "falls", "t"],
  ["Devout's Armor", 500, 644, "falls", "c"],
  ["Tablet Shard", 230, 802, "falls", "t"],
  ["Phoenix Pinion", 220, 602, "falls", "c"],
  ["Tablet Shard", 212, 274, "falls", "t"],
  ["Guardian Sword", 58, 196, "falls", "c"],
];
S.falls = {
  list: "falls",
  v: [0, 100, 800, 1100],
  z: 1.25,
  o: [1, 2, 3, 5, 6, 7, 8, 9],
  base: () =>
    pool(6, 220, 372, 340) +
    pool(6, 690, 372, 150) +
    pool(404, 1034, 380, 90) +
    pool(404, 846, 380, 40) +
    pool(404, 690, 380, 40) +
    pool(70, 960, 250, 60) +
    fall(130, 214, 46, 78) +
    fall(292, 214, 46, 78) +
    fall(110, 660, 50, 60) +
    fall(290, 660, 50, 60) +
    fall(750, 1010, 40, 60) +
    fall(120, 940, 40, 66) +
    fall(270, 940, 40, 66) +
    [
      [80, 1004, 230, 130, 2],
      [308, 1072, 104, 36, 1],
      [410, 1068, 366, 44, 1],
      [722, 1110, 46, 76, 0],
      [534, 974, 92, 52, 0],
      [450, 920, 40, 150, "s"],
      [410, 880, 366, 44, 1],
      [410, 718, 366, 44, 1],
      [454, 620, 92, 50, 0],
      [366, 722, 48, 36, "s"],
      [20, 718, 350, 44, 1],
      [194, 760, 72, 68, 0],
      [20, 500, 330, 40, "w"],
      [200, 538, 40, 88, "w"],
      [310, 330, 40, 172, "w"],
      [20, 290, 352, 44, 1],
      [12, 168, 92, 56, 0],
      [370, 294, 240, 36, 2],
      [640, 350, 40, 120, "s"],
      [576, 462, 200, 76, 2],
    ]
      .map(slab)
      .join("") +
    fall(58, 224, 60, 68) +
    fall(580, 1024, 60, 46) +
    fall(172, 762, 34, 60) +
    rock(212, 280) +
    '<circle cx="660" cy="321" r="62" fill="#0c0c0c"/><circle cx="660" cy="312" r="62" fill="#cbb988"/><circle cx="660" cy="312" r="62" fill="url(#tile)"/><circle cx="660" cy="300" r="26" fill="#4d8fb0" stroke="#e0d8c4" stroke-width="7"/><path d="M660 312l-8-6 5-20q3-6 6 0l5 20z" fill="#e6f7ff" stroke="#24434f" stroke-width="2"/>' +
    `<path d="M690 872V768" stroke="${RED}" stroke-width="7" stroke-dasharray="12 9"/><path d="M45 712V546" stroke="${RED}" stroke-width="7" stroke-dasharray="12 9"/>` +
    ladder(690, 880) +
    ladder(690, 764) +
    ladder(45, 720) +
    ladder(45, 540) +
    ladder(500, 694) +
    `<g transform="translate(600 730)scale(1.3)">${man(0, 0, "#a5444a")}</g>` +
    save(130, 1076) +
    save(620, 506),
  side: [
    [[470, 1090], [580, 1090], [580, 1026]],
    [[580, 1090], [745, 1090], [745, 1130]],
    [[690, 902], [722, 902]],
    [[500, 740], [500, 670]],
    [[230, 740], [230, 778]],
    [[220, 520], [220, 578]],
    [[330, 312], [236, 312]],
    [[236, 312], [58, 312], [58, 222]],
  ],
  all: [
    [[200, 1134], [200, 1090], [470, 1090], [470, 902], [690, 902], [690, 884]],
    [[690, 756], [690, 740], [45, 740], [45, 726]],
    [[45, 536], [45, 520], [330, 520], [330, 312], [660, 312], [660, 500], [762, 500]],
  ],
  lab: {
    0: [636, 996, "start", ["Aquatic", "Veil"]],
    1: [708, 1156, "end", ["Eye", "Drops x2"]],
    2: [745, 816, "middle", ["Tablet", "Shard"]],
    3: [556, 646, "start", ["Devout's", "Armor"]],
    4: [276, 802, "start", ["Tablet", "Shard"]],
    5: [254, 596, "start", ["Phoenix", "Pinion"]],
    6: [212, 212, "middle", ["Tablet", "Shard"]],
    7: [12, 148, "start", ["Guardian Sword"]],
  },
  mark: [[626, 716, 4, 600, 796, "middle", "Gilgamesh"]],
  sub: [
    [130, 1126, "Save"],
    [200, 1172, "From Olderion"],
    [560, 1148, "1st floor"],
    [580, 950, "2nd floor"],
    [466, 798, "3rd floor"],
    [130, 868, "1st floor"],
    [130, 486, "2nd floor"],
    [62, 630, "Ladder", "start"],
    [660, 230, "Altar of the Water Maiden"],
    [620, 556, "Save"],
    [762, 556, "Exit", "end"],
  ],
};
}
{
L.amore = [
  ["Aegis Robe", 92, 616, "amore", "c"],
  ["Tablet Shard (well)", 584, 868, "amore", "t"],
  ["Water Scroll I x2", 740, 716, "amore", "c"],
  ["Tablet Shard (tree)", 532, 470, "amore", "t"],
  ["Morning Star", 84, 316, "amore", "c"],
];
const isle = (d) =>
    `<path d="${d}" fill="#8b7a5e" stroke="#2a2617" stroke-width="3" stroke-linejoin="round" transform="translate(0 14)"/><path d="${d}" fill="#5f7a3a" stroke="#33481f" stroke-width="3" stroke-linejoin="round"/>`,
  wood = (x1, y1, x2, y2, w = 38) =>
    `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="#2c1508" stroke-width="${w + 8}"/><path d="M${x1} ${y1}L${x2} ${y2}" stroke="#a5713f" stroke-width="${w}"/><path d="M${x1} ${y1}L${x2} ${y2}" stroke="#6b4122" stroke-width="${w}" stroke-dasharray="3 12"/>`,
  falls = (x, y, w, h) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#7fb8d0"/><path d="${[0.2, 0.5, 0.8].map((k) => `M${x + w * k} ${y + 6}v${h - 14}`).join("")}" stroke="#e6f7ff" stroke-width="4" stroke-dasharray="26 9"/><ellipse cx="${x + w / 2}" cy="${y + h}" rx="${w * 0.7}" ry="9" fill="#d5e8f0"/>`;
S.amore = {
  list: "amore",
  v: [0, 0, 800, 940],
  z: 1.3,
  bz: 1.1,
  base: () =>
    '<rect x="-50" y="-50" width="900" height="1040" fill="#3d6d86"/>' +
    '<rect x="-50" y="-50" width="900" height="136" fill="#8b7a5e"/><path d="M-50 86H850" stroke="#2a2617" stroke-width="4"/>' +
    falls(150, -10, 70, 120) + falls(640, -10, 90, 120) +
    '<path d="M60 160h44M300 170h40M700 220h46M620 300h40M340 620h36M40 480h36M690 600h40M400 900h36M730 900h34" stroke="#7fb0c4" stroke-width="3" stroke-linecap="round"/>' +
    isle("M90 720L330 700 380 750 370 860 300 900 110 890 60 830z") +
    isle("M500 816L640 806 690 850 660 906 530 910 480 870z") +
    isle("M390 440L600 420 640 480 590 540 400 540z") +
    isle("M160 380L342 368 352 480 320 540 190 536z") +
    isle("M320 130L560 120 610 200 560 262 350 268 290 210z") +
    '<path d="M30 288H262V352H30z" fill="#8b7a5e" stroke="#2a2617" stroke-width="3"/><path d="M46 320H244" stroke="#b7a473" stroke-width="34" stroke-linecap="round"/>' +
    roads(["M216 910V800", "M130 800H350", "M440 490H262", "M440 230V60"], 24) +
    wood(360, 800, 440, 800) +
    wood(420, 740, 780, 740, 60) +
    wood(440, 800, 440, 740) +
    wood(440, 720, 440, 530) +
    wood(440, 450, 440, 256) +
    wood(570, 768, 570, 822, 30) +
    wood(240, 392, 240, 340, 34) +
    '<g stroke="#2a2617" stroke-width="2.5"><path d="M402 88V40h14V28h48v12h14v48h-16V58q-22-18-44 0v30z" fill="#b5ada0"/><path d="M628 868v-22h36v22z" fill="#a39a88"/><path d="M632 846v-26M660 846v-26" /><path d="M622 822l24-18 24 18z" fill="#9a5a3a"/></g>' +
    '<rect x="50" y="556" width="230" height="86" fill="#5e5238" stroke="#d6d2bc" stroke-width="3" stroke-dasharray="8 6"/><path d="M128 560v44M204 560v44" stroke="#2a2617" stroke-width="5"/><path d="M216 700V650" stroke="#d6d2bc" stroke-width="3" stroke-dasharray="8 6"/>' +
    house(216, 786, 116, "#9a5a3a") +
    house(500, 726, 92, "#3f7fc0") +
    house(640, 726, 100, "#a5444a") +
    house(262, 470, 92, "#9a5a3a") +
    all(tree, [
      [570, 474],
      [320, 760],
      [190, 440],
      [330, 180],
      [560, 180],
      [520, 880],
      [360, 230],
    ]) +
    save(122, 792) +
    man(320, 836, "#5f8fb0"),
  side: [
    [[216, 800], [216, 616], [120, 616]],
    [[570, 740], [570, 846]],
    [[440, 740], [740, 740]],
    [[440, 490], [506, 490]],
    [[440, 490], [324, 490], [324, 388], [240, 388], [240, 320], [116, 320]],
  ],
  all: [[[216, 930], [216, 800], [440, 800], [440, 66]]],
  lab: {
    0: [92, 536, "middle", ["Aegis Robe"]],
    1: [560, 926, "end", ["Tablet Shard"]],
    2: [788, 646, "end", ["Water", "Scroll x2"]],
    3: [600, 470, "start", ["Tablet", "Shard"]],
    4: [30, 266, "start", ["Morning Star"]],
  },
  mark: [[340, 822, 6, 346, 880, "middle", "Soldier"]],
  sub: [
    [200, 684, "Upstairs", "end"],
    [122, 846, "Inn, save"],
    [500, 646, "Items"],
    [620, 646, "Weapons", "middle"],
    [236, 932, "Start", "start"],
    [492, 78, "North gate", "start"],
  ],
};
}
{
L.oldn = [["Blessed Cults", 236, 560, "oldn", "s"]];
const cave = (x, y, s) =>
    peak(x, y, s) + `<path d="M${x - 16} ${y}v-16q16-20 32 0v16z" fill="#161616" stroke="#2a2617" stroke-width="2.5"/>`,
  plank = (d) =>
    `<path d="${d}" stroke="#2a2617" stroke-width="32"/><path d="${d}" stroke="#a5713f" stroke-width="24"/><path d="${d}" stroke="#5e3a1a" stroke-width="24" stroke-dasharray="3 7"/>`;
S.oldn = {
  list: "oldn",
  v: [0, 0, 780, 760],
  z: 1.3,
  bz: 1.1,
  base: () =>
    '<rect x="-50" y="-50" width="880" height="860" fill="#3d6d86"/><path d="M40 60h40M330 90h50M560 60h46M420 170h40M20 300h30M690 480h50M700 90h40" stroke="#7fb0c4" stroke-width="3" stroke-linecap="round"/>' +
    '<path d="M90 226L190 200L290 236L420 262L560 226L650 240L690 320L640 430L664 560L600 700L560 800H250L120 720L40 640L36 520L90 430L70 320z" fill="#4a5a31" stroke="#6f5f38" stroke-width="5" stroke-linejoin="round"/>' +
    '<path d="M161 128L185 96H265L287 128L265 150H185z" fill="#8b7a5e" stroke="#2a2617" stroke-width="3"/>' +
    roads(
      [
        "M440 740V620",
        "M440 530V480H330L200 440L160 360L215 300V260",
        "M330 480L300 570L236 566L130 600",
        "M215 300L330 330L480 310L610 300",
      ],
      20,
    ) +
    '<path d="M215 250V140" stroke="#2a2617" stroke-width="34"/><path d="M215 250V140" stroke="#b5ada0" stroke-width="26"/><path d="M215 250V140" stroke="#6f695f" stroke-width="26" stroke-dasharray="3 12"/>' +
    // Water Shrine
    '<g transform="translate(25 0)" stroke="#2a2617" stroke-width="2.5"><path d="M140 116V70h100v46z" fill="#cfd9da"/><path d="M130 72L190 30L250 72z" fill="#5f9fbd"/><path d="M156 114V76M172 114V76M208 114V76M224 114V76" stroke-width="5" stroke="#8fa5ab"/><path d="M180 116V92q10-14 20 0v24z" fill="#1c2a33"/></g>' +
    // altar on the cape
    '<ellipse cx="120" cy="300" rx="34" ry="14" fill="#b5ada0" stroke="#2a2617" stroke-width="2.5"/><path d="M108 298v-28h24v28z" fill="#cfd9da" stroke="#2a2617" stroke-width="2.5"/>' +
    '<path d="M150 302H206" stroke="#d8c48f" stroke-width="12"/>' +
    all(peak, [
      [330, 420, 44],
      [400, 430, 34],
      [560, 420, 46],
      [300, 700, 50],
      [590, 690, 44],
      [380, 720, 36],
    ]) +
    all(tree, [
      [280, 270],
      [420, 290],
      [540, 280],
      [480, 400],
      [180, 510],
      [90, 480],
      [560, 520],
      [610, 540],
      [230, 390],
    ]) +
    cave(120, 606, 52) +
    cave(440, 748, 48) +
    house(400, 610, 70, "#9a5a3a") +
    house(478, 596, 66, "#3f7fc0") +
    house(440, 624, 60, "#a3673f") +
    plank("M606 300H688") +
    '<path d="M690 300H776L764 336H706z" fill="#4a3428" stroke="#1c0f08" stroke-width="3"/><path d="M730 300V214" stroke="#1c0f08" stroke-width="6"/><path d="M734 222Q776 244 736 286z" fill="#2c2c30" stroke="#0c0c0c" stroke-width="2.5"/><circle cx="746" cy="250" r="6" fill="#e6e0d0"/>',
  side: [
    [[330, 480], [300, 570], [268, 568]],
    [[204, 576], [146, 596]],
    [[215, 300], [330, 330], [480, 310], [668, 300]],
  ],
  all: [
    [[440, 720], [440, 634]],
    [[440, 540], [440, 480], [330, 480], [200, 440], [160, 360], [215, 300], [215, 126]],
  ],
  lab: { 0: [240, 614, "start", ["Blessed", "Cults"]] },
  mark: [
    [168, 566, 2, 130, 648, "middle", "Mindflayer"],
    [664, 268, 3, 660, 366, "middle", "Pirate ship"],
    [146, 272, 4, 98, 236, "middle", "Warden's Cape"],
  ],
  sub: [
    [520, 600, "Amore", "start"],
    [500, 742, "Waterfall Way", "start"],
    [290, 76, "Water Shrine", "start"],
  ],
};
}
{
const water = (x, y, w, h) =>
  `<rect x="${x - 4}" y="${y - 4}" width="${w + 8}" height="${h + 8}" fill="#7f7050"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#2f6480"/>`;
const wave = (x, y) => `<path d="M${x} ${y}q9-7 18 0t18 0" fill="none" stroke="#6fb0c8" stroke-width="2.5"/>`;
const ring = (x, y, r, hole) => {
  const o = (R) => `M${[...Array(8)].map((_, i) => ((a) => `${(x + R * Math.cos(a)).toFixed(1)} ${(y + R * Math.sin(a)).toFixed(1)}`)((i + 0.5) * (Math.PI / 4))).join("L")}z`;
  return `<path d="${o(r)}" fill="#0c0c0c" transform="translate(0 9)"/><path d="${o(r)}" fill="#cbb988"/><path d="${o(r)}" fill="url(#tile)"/>${hole ? `<path d="${o(hole)}" fill="#2f6480" stroke="#6e6345" stroke-width="5"/>` : ""}`;
};
const seal = (x, y) =>
  `<circle cx="${x}" cy="${y}" r="21" fill="#e0d8c4" stroke="#2a2617" stroke-width="3"/><circle cx="${x}" cy="${y}" r="15" fill="#2f8fc0" stroke="#12384f" stroke-width="2.5"/><path d="M${x} ${y - 10}q9 11 0 18q-9-7 0-18z" fill="#d9f2ff"/>`;
const crate = (x, y, s = 26) =>
  `<rect x="${x - s / 2}" y="${y - s / 2}" width="${s}" height="${s}" fill="#b98a4e" stroke="#2a1a0c" stroke-width="2.5"/><path d="M${x - s / 2} ${y - s / 2}l${s} ${s}M${x + s / 2} ${y - s / 2}l${-s} ${s}" stroke="#2a1a0c" stroke-width="2"/>`;
const sunk = (x, y) => `<g opacity=".6">${crate(x, y, 20)}</g>`;
const knob = (x, y) =>
  `<rect x="${x - 7}" y="${y - 14}" width="14" height="24" fill="#e0d8c4" stroke="#2a2617" stroke-width="2.5"/><circle cx="${x}" cy="${y - 17}" r="8" fill="#6fd3ea" stroke="#12384f" stroke-width="2.5"/>`;
const raft = (x, y) =>
  `<g stroke="#2a1a0c" stroke-width="2.5"><rect x="${x - 18}" y="${y - 13}" width="36" height="26" rx="3" fill="#b98a4e"/><path d="M${x - 18} ${y - 4}h36M${x - 18} ${y + 5}h36"/></g>`;
const lift = (x, y) =>
  `<rect x="${x - 17}" y="${y - 13}" width="34" height="26" rx="4" fill="#5d7f94" stroke="#1c2a33" stroke-width="3"/>` +
  all((a, b) => `<circle cx="${x + a}" cy="${y + b}" r="5" fill="#ffd45e" stroke="#1c2a33" stroke-width="2"/>`, [[-20, -16], [20, -16], [-20, 16], [20, 16]]);
const push = (x, a, b) => `<path d="M${x} ${a}V${b}M${x - 7} ${b + (a < b ? -8 : 8)}L${x} ${b}l7 ${a < b ? -8 : 8}" fill="none" stroke="#fff" stroke-width="4"/>`;
const hop = (d, c = RED, w = 7) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-dasharray="12 9"/>`;
L.shrine3 = [
  ["Scale Mail", 192, 72, "shrine3", "c"],
  ["Magicite Shard", 352, 72, "shrine3", "c"],
  ["Viridian Pot", 124, 830, "shrine3", "g"],
  ["Lightning Scroll I x3", 597, 506, "shrine3", "c"],
  ["R'lyeh Text", 678, 742, "shrine3", "c"],
  ["Tablet Shard", 314, 736, "shrine3", "t"],
  ["Piercing Mace", 256, 602, "shrine3", "c"],
  ["Tablet Shard", 184, 622, "shrine3", "t"],
  ["Calm Armlet", 316, 470, "shrine3", "c"],
  ["Tablet Shard", 216, 1076, "shrine3", "t"],
];
S.shrine3 = {
  list: "shrine3",
  v: [0, 0, 800, 1190],
  z: 1.15,
  o: [2, 3, 4, 5, 6, 8, 9, 10, 11, 13],
  base: () =>
    water(14, 110, 386, 194) +
    '<rect x="14" y="84" width="386" height="46" fill="#5fa9c6"/><path d="M30 84v46M52 84v46M118 84v46M146 84v46M172 84v46M238 84v46M262 84v46M288 84v46M312 84v46M378 84v46" stroke="#d9eef7" stroke-width="4" stroke-dasharray="18 7"/>' +
    all(wave, [[110, 260], [230, 270], [250, 170], [110, 170], [320, 250], [30, 270]]) +
    water(14, 350, 424, 352) +
    all(wave, [[90, 480], [230, 370], [30, 700 - 14], [350, 520], [236, 540], [96, 350 + 14], [360, 680]]) +
    '<rect x="560" y="480" width="76" height="388" fill="#0c0c0c"/><rect x="560" y="474" width="76" height="390" fill="#4b6470"/><rect x="560" y="824" width="162" height="40" fill="#4b6470"/><path d="M572 560h30M600 620h26M570 680h24M604 800h24" stroke="#2f6480" stroke-width="5" stroke-linecap="round"/>' +
    [
      // first floor, three openings behind the waterfall
      [38, 44, 74, 50, 0],
      [155, 44, 74, 50, 0],
      [315, 44, 74, 50, 0],
      [396, 190, 90, 50, 1],
      [508, 236, 64, 30, "s"],
      [470, 262, 140, 64, 2],
      // north room, upper level
      [334, 382, 100, 50, 2],
      [22, 382, 190, 50, 2],
      [152, 430, 60, 22, 2],
      [22, 430, 52, 92, 2],
      [22, 602, 74, 58, 2],
      [280, 446, 72, 46, 1],
      [388, 430, 40, 142, "s"],
      // north room, lower level
      [322, 570, 112, 70, 0],
      [226, 578, 60, 48, 0],
      [148, 596, 70, 50, 0],
      [364, 636, 34, 72, 0],
      // north stairs, crossroads and Pot balcony
      [288, 706, 142, 52, 1],
      [362, 756, 38, 46, "s"],
      [210, 826, 128, 32, 1],
      [88, 802, 124, 56, 1],
      [420, 824, 64, 34, 1],
      // crate room
      [480, 636, 74, 228, 2],
      [552, 710, 20, 36, "s"],
      [634, 708, 76, 56, 0],
      [718, 570, 76, 294, 2],
      // lower level
      [364, 884, 34, 46, 1],
      [284, 896, 82, 32, "s"],
      [226, 886, 60, 50, 1],
      [180, 1046, 214, 58, 1],
      // B2
      [600, 1010, 40, 60, "s"],
      [540, 916, 160, 98, 2],
    ]
      .map(slab)
      .join("") +
    ring(540, 176, 72, 30) +
    ring(380, 842, 48, 20) +
    ring(620, 1112, 62) +
    '<path d="M362 710v-20q19-20 38 0v20" fill="none" stroke="#e0d8c4" stroke-width="7"/><path d="M604 1016v-18q16-18 32 0v18" fill="none" stroke="#e0d8c4" stroke-width="7"/>' +
    // ladder tower
    '<rect x="148" y="508" width="66" height="98" fill="#a99668" stroke="#2a2617" stroke-width="2.5"/><rect x="142" y="478" width="78" height="54" fill="#cbb988" stroke="#2a2617" stroke-width="2.5"/>' +
    ladder(181, 562) +
    seal(75, 68) +
    seal(756, 606) +
    seal(181, 505) +
    all((x) => crate(x, 407, 17), [[223], [243], [263], [283], [303], [323]]) +
    all((y) => crate(48, y, 17), [[536], [556], [576], [594]]) +
    all((x) => crate(x, 442, 15), [[221], [239], [257], [273]]) +
    sunk(298, 604) + sunk(312, 604) +
    crate(181, 462, 17) +
    all((x) => crate(x, 844), [[578], [636], [664], [692], [712]].slice(0, 4)) +
    '<rect x="594" y="831" width="26" height="26" fill="none" stroke="#fff" stroke-width="2.5" stroke-dasharray="6 4"/>' +
    crate(607, 772) +
    push(607, 790, 824) +
    knob(514, 672) +
    knob(414, 410) +
    knob(38, 640) +
    raft(382, 216) +
    raft(114, 640) +
    ladder(630, 190) +
    ladder(410, 812) +
    ladder(256, 924) +
    ladder(256, 1052) +
    hop("M640 204V340H458V800H424") +
    hop("M256 940V1040") +
    hop("M380 1076H556") +
    lift(366, 1076) +
    save(498, 312) +
    save(588, 1130) +
    beast(620, 968),
  side: [
    [[192, 215], [192, 94]],
    [[352, 215], [352, 94]],
    [[342, 842], [146, 842]],
    [[514, 728], [597, 728], [597, 526]],
    [[597, 736], [654, 736]],
    [[380, 736], [336, 736]],
    [[380, 604], [280, 604]],
    [[181, 590], [181, 604]],
    [[190, 442], [294, 442]],
    [[256, 1076], [238, 1076]],
  ],
  all: [
    [[540, 324], [540, 242], [492, 215], [75, 215], [75, 92]],
    [[540, 242], [590, 214], [622, 204]],
    [[410, 830], [410, 842], [514, 842], [514, 690]],
    [[514, 842], [756, 842], [756, 632]],
    [[380, 800], [380, 604], [408, 604], [408, 407], [48, 407], [48, 632], [114, 632], [114, 580], [181, 580], [181, 532]],
    [[380, 884], [380, 912], [256, 912]],
    [[256, 1066], [256, 1076], [350, 1076]],
    [[570, 1100], [620, 1100], [620, 1004]],
  ],
  lab: {
    0: [192, 32, "middle", ["Scale Mail"]],
    1: [368, 32, "middle", ["Magicite Shard"]],
    2: [84, 790, "middle", ["Viridian Pot"]],
    3: [597, 450, "middle", ["Lightning", "Scroll I x3"]],
    4: [676, 670, "middle", ["R'lyeh", "Text"]],
    5: [278, 744, "end", ["Tablet Shard"]],
    6: [284, 658, "middle", ["Piercing", "Mace"]],
    7: [184, 672, "middle", ["Tablet", "Shard"]],
    8: [316, 520, "middle", ["Calm Armlet"]],
    9: [170, 1070, "end", ["Tablet", "Shard"]],
  },
  mark: [
    [96, 48, 1, 66, 32, "middle", "1st seal"],
    [778, 584, 7, 746, 552, "middle", "2nd seal"],
    [206, 486, 12, 228, 553, "start", "3rd seal"],
    [658, 940, 14, 620, 906, "middle", "Alluvion"],
  ],
  sub: [
    [560, 316, "Start", "start"],
    [480, 316, "Save", "end"],
    [624, 90, "1st floor (1F)", "start"],
    [654, 232, "Ladder", "start"],
    [654, 256, "down to B1", "start"],
    [420, 900, "B1", "start"],
    [514, 624, "Switch"],
    [424, 376, "North switch", "end"],
    [18, 690, "South switch", "start"],
    [270, 990, "Long ladder", "start"],
    [366, 1130, "Lift"],
    [554, 1142, "Save", "end"],
    [690, 1120, "B2", "start"],
  ],
};
}
