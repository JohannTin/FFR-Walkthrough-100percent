// Chapter 2 maps, one block per area. Same layout as chapter-1-part-1.js: L = items, S = drawing, route and labels.
{
const works = (x, y, w, c, smoke) =>
    (smoke
      ? `<path d="M${x + w / 2 - 22} ${y - 100}q-14-16 2-26t-2-28" fill="none" stroke="#9aa3a6" stroke-width="9" stroke-linecap="round" opacity=".55"/><rect x="${x + w / 2 - 32}" y="${y - 94}" width="18" height="50" fill="#8a4a3a" stroke="#1c2226" stroke-width="2.5"/>`
      : "") +
    `<rect x="${x - w / 2}" y="${y - 40}" width="${w}" height="46" fill="#1a1f22" opacity=".5"/><rect x="${x - w / 2}" y="${y - 40}" width="${w}" height="40" fill="#b9b2a2" stroke="#1c2226" stroke-width="2.5"/><path d="M${x - w / 2 - 4} ${y - 38}V${y - 48}L${x - w / 6} ${y - 70}V${y - 48}L${x + w / 6} ${y - 70}V${y - 48}L${x + w / 2 + 4} ${y - 70}V${y - 38}z" fill="${c}" stroke="#1c2226" stroke-width="2.5" stroke-linejoin="round"/><rect x="${x - 10}" y="${y - 26}" width="20" height="26" fill="#4d3a2c" stroke="#1c2226" stroke-width="2"/>`,
  gear = (x, y, s) =>
    `<g transform="translate(${x} ${y})scale(${s})" fill="none" stroke="#66757b"><circle r="24" stroke-width="12"/><circle r="35" stroke-width="12" stroke-dasharray="13.7 13.8"/></g>`,
  crate = (x, y) =>
    `<rect x="${x - 12}" y="${y - 12}" width="24" height="24" fill="#a5713f" stroke="#2c1508" stroke-width="2.5"/><path d="M${x - 12} ${y - 12}l24 24M${x + 12} ${y - 12}l-24 24" stroke="#2c1508" stroke-width="2"/>`,
  person = (x, y, c) => `<g transform="translate(${x} ${y})scale(1.3)">${man(0, 0, c)}</g>`,
  bed = (x, y) =>
    `<rect x="${x}" y="${y}" width="30" height="50" rx="3" fill="#5f8fb0" stroke="#2a2617" stroke-width="2.5"/><rect x="${x + 4}" y="${y + 4}" width="22" height="12" rx="3" fill="#efe6d0"/>`,
  moogle = (x, y) =>
    `<path d="M${x + 1} ${y - 18}q8-10 12-12" fill="none" stroke="#2a2617" stroke-width="2"/><circle cx="${x + 14}" cy="${y - 31}" r="5" fill="#d8443c" stroke="#2a2617" stroke-width="2"/><circle cx="${x}" cy="${y - 9}" r="11" fill="#f4efe6" stroke="#2a2617" stroke-width="2.5"/><path d="M${x - 9} ${y + 13}q0-14 9-14t9 14z" fill="#f4efe6" stroke="#2a2617" stroke-width="2.5"/><circle cx="${x}" cy="${y - 6}" r="2.5" fill="#d8443c"/>`;
L.dilm = [
  ["Tablet Shard (west yard)", 150, 740, "dilm", "t"],
  ["500 Gil (walkway)", 618, 588, "dilm", "c"],
  ["500 Gil (room with two beds)", 164, 262, "dilm", "c"],
  ["Tablet Shard (behind the crates)", 500, 450, "dilm", "t"],
  ["Insulated Gloves", 622, 220, "dilm", "c"],
];
S.dilm = {
  list: "dilm",
  v: [0, 0, 800, 880],
  z: 1.3,
  bz: 1.1,
  o: [2, 3, 6, 7, 10],
  base: () =>
    '<rect x="-50" y="-50" width="900" height="980" fill="#47535a"/>' +
    '<g fill="none" stroke="#5d6b72" stroke-width="12"><path d="M-10 520H120V640H-10M810 500H700V680H810M-10 60H60V170"/></g>' +
    gear(60, 838, 1.1) +
    gear(690, 800, 1.5) +
    gear(250, 60, 0.9) +
    [
      [330, 780, 140, 120, "c"],
      [356, 110, 88, 700, "c"],
      [116, 694, 260, 82, "c"],
      [430, 700, 130, 62, "c"],
      [30, 350, 340, 68, "c"],
      [430, 350, 350, 68, "c"],
      [436, 196, 222, 48, "p"],
      [440, 410, 100, 76, "c"],
    ]
      .map(flat)
      .join("") +
    '<rect x="96" y="214" width="138" height="132" fill="#8d7a5a" stroke="#1c2226" stroke-width="5"/><rect x="148" y="338" width="34" height="16" fill="#cdbca8"/>' +
    bed(106, 226) +
    bed(194, 226) +
    '<path d="M124 700V772H128M116 696H190" stroke="#2f383d" stroke-width="7"/><g fill="#ffe9a0" stroke="#2a2617" stroke-width="2"><circle cx="146" cy="696" r="6"/><circle cx="178" cy="696" r="6"/></g>' +
    '<path d="M200 616H660" stroke="#20282c" stroke-width="12" opacity=".6"/>' +
    flat([200, 564, 460, 46, "w"]) +
    '<path d="M200 566H660M200 608H660" stroke="#2c1508" stroke-width="4"/>' +
    '<path d="M221 700V590M239 700V590M221 684h18M221 668h18M221 652h18M221 636h18M221 620h18" stroke="#3a2418" stroke-width="4"/>' +
    works(300, 350, 80, "#7a6a8a") +
    works(536, 350, 116, "#3f7fc0") +
    works(716, 350, 116, "#a5503a", 0) +
    works(110, 130, 130, "#6b7780", 1) +
    works(718, 134, 104, "#6b7780", 1) +
    works(90, 560, 110, "#6b7780") +
    '<g stroke="#1c2226" stroke-width="3"><path d="M340 112V44H460V112H430V74H370V112z" fill="#8d989d"/><path d="M370 74H430V112H370z" fill="#39444a"/><path d="M385 74V112M400 74V112M415 74V112" stroke="#8d989d"/><path d="M322 880V806H346V880zM454 880V806H478V880z" fill="#8d989d"/></g>' +
    '<g stroke="#2a2617" stroke-width="2.5"><path d="M308 460V430M340 460V430"/><rect x="300" y="420" width="48" height="28" fill="#a5713f"/><path d="M308 426h14v14h-14zM328 428h14M328 435h14" fill="#efe6d0" stroke-width="2"/></g>' +
    '<path d="M592 352V326H648V352" fill="#a5713f" stroke="#2a2617" stroke-width="2.5"/><path d="M600 332h16v12h-16zM624 332h16v12h-16z" fill="#efe6d0"/>' +
    crate(458, 432) +
    crate(458, 460) +
    crate(484, 480) +
    person(430, 834, "#c98bb0") +
    person(374, 526, "#6d5a94") +
    person(58, 386, "#a5444a") +
    person(620, 368, "#3f7fc0") +
    person(752, 386, "#5f8f4a") +
    moogle(252, 372),
  side: [
    [[400, 734], [182, 734]],
    [[230, 734], [230, 588], [586, 588]],
    [[400, 394], [86, 394]],
    [[164, 394], [164, 292]],
    [[400, 394], [724, 394]],
    [[500, 394], [500, 424]],
    [[400, 220], [590, 220]],
  ],
  all: [
    [[400, 874], [400, 616]],
    [[400, 560], [400, 118]],
  ],
  lab: {
    0: [150, 806, "middle", ["Tablet Shard"]],
    1: [618, 648, "middle", ["500 Gil"]],
    2: [164, 196, "middle", ["500 Gil"]],
    3: [500, 516, "middle", ["Tablet", "Shard"]],
    4: [656, 200, "start", ["Insulated", "Gloves"]],
  },
  mark: [
    [450, 808, 1, 490, 846, "start", "Girl"],
    [352, 504, 4, 332, 534, "end", "Older Man"],
    [40, 362, 5, 16, 452, "start", "Woman"],
    [642, 344, 8, 622, 450, "middle", "Silvia"],
    [774, 362, 9, 744, 450, "middle", "Youth"],
  ],
  sub: [
    [312, 862, "Start", "end"],
    [474, 88, "To the Shipyard", "start"],
    [300, 272, "Inn"],
    [230, 448, "Moogle"],
    [330, 478, "Board", "end"],
    [536, 272, "Items"],
    [712, 272, "Weapons"],
    [252, 646, "Ladder", "start"],
  ],
};
}
{
const girder = (x) =>
    `<rect x="${x - 7}" y="404" width="14" height="84" fill="#8d989d" stroke="#1c2226" stroke-width="2.5"/><path d="M${x - 6} 420l12 16-12 16 12 16" fill="none" stroke="#1c2226" stroke-width="2"/>`,
  crane = (x, y, f) =>
    `<g transform="translate(${x} ${y})scale(${f} 1)" fill="none" stroke="#1c2226" stroke-linejoin="round"><path d="M0 0V-190M34 0V-190M-24-190H190" stroke-width="13"/><path d="M0 0V-190M34 0V-190M-24-190H190" stroke="#b8803a" stroke-width="8"/><path d="M0-10L34-50L0-90L34-130L0-170M34-224L150-190M34-224V-190M34-224L-24-190" stroke="#b8803a" stroke-width="4"/><path d="M150-186V-110" stroke-width="3"/><path d="M130-110h40v34h-40z" fill="#a5713f" stroke-width="3"/></g>`;
L.dyard = [
  ["Tablet Shard (upper west)", 58, 350, "dyard", "t"],
  ["Anti-Magic Gear", 58, 453, "dyard", "c"],
  ["500 Gil", 742, 353, "dyard", "c"],
  ["Tablet Shard (lower east)", 706, 450, "dyard", "t"],
];
S.dyard = {
  list: "dyard",
  v: [0, 0, 800, 830],
  z: 1.25,
  base: () =>
    '<rect x="-50" y="-50" width="900" height="930" fill="#33424b"/><rect x="-50" y="-50" width="900" height="300" fill="#3d6d86"/><path d="M-50 250H850" stroke="#1c2226" stroke-width="8"/>' +
    '<path d="M40 60h60M90 190h50M690 50h60M660 200h50" stroke="#7fb0c4" stroke-width="3" stroke-linecap="round"/>' +
    '<g stroke="#1c2226" stroke-width="3" stroke-linejoin="round"><path d="M180 130L150 90V200L180 170z" fill="#a5444a"/><path d="M170 150Q190 96 300 92H540Q610 100 640 150Q600 214 520 218H280Q190 210 170 150z" fill="#c9c2b2"/><path d="M178 166Q300 184 634 162Q600 214 520 218H280Q200 212 178 166z" fill="#8a4a3a"/><path d="M330 92V62H470L486 92z" fill="#7f97a3"/><path d="M350 90V72H380V90zM394 90V72H424V90zM438 90V72H462L468 90z" fill="#cfe6ee"/></g><g fill="#cfe6ee" stroke="#1c2226" stroke-width="2.5"><circle cx="290" cy="138" r="11"/><circle cx="350" cy="138" r="11"/><circle cx="410" cy="138" r="11"/><circle cx="470" cy="138" r="11"/><circle cx="530" cy="138" r="11"/></g><g stroke="#1c2226" stroke-width="3"><path d="M250 92V54M560 96V54"/><ellipse cx="250" cy="52" rx="46" ry="7" fill="#e0d8c4"/><ellipse cx="560" cy="52" rx="46" ry="7" fill="#e0d8c4"/></g>' +
    crane(60, 800, 1) +
    crane(740, 800, -1) +
    [
      [270, 270, 260, 214, 2],
      [226, 328, 46, 50, "s"],
      [528, 328, 46, 50, "s"],
      [26, 328, 202, 50, 1],
      [572, 328, 202, 50, 1],
      [226, 430, 46, 42, "s"],
      [528, 430, 46, 42, "s"],
      [26, 428, 202, 48, 0],
      [572, 428, 202, 48, 0],
      [368, 482, 64, 120, "s"],
      [250, 600, 300, 44, 1],
      [250, 640, 44, 130, 1],
      [506, 640, 44, 130, 1],
      [250, 726, 300, 44, 1],
      [378, 768, 44, 90, 1],
    ]
      .map(slab)
      .join("") +
    '<rect x="312" y="664" width="176" height="52" fill="#6b7780" stroke="#1c2226" stroke-width="3"/><path d="M312 677h176M312 690h176M312 703h176" stroke="#39444a" stroke-width="3"/>' +
    '<path d="M272 266H528" stroke="#1c2226" stroke-width="5"/><path d="M272 256V276M336 256V276M400 256V276M464 256V276M528 256V276M272 256H528" fill="none" stroke="#8d989d" stroke-width="4"/>' +
    '<path d="M95 432V350M113 432V350M95 420h18M95 406h18M95 392h18" stroke="#2c1508" stroke-width="4"/>' +
    girder(590) +
    girder(630) +
    girder(670) +
    man(400, 304, "#d98a3a") +
    man(492, 304, "#7d9a5a"),
  side: [
    [[400, 353], [84, 353]],
    [[104, 353], [104, 453], [84, 453]],
    [[400, 353], [712, 353]],
    [[400, 453], [680, 453]],
  ],
  all: [[[400, 824], [400, 748], [272, 748], [272, 622], [400, 622], [400, 324]]],
  lab: {
    0: [20, 306, "start", ["Tablet Shard"]],
    1: [20, 518, "start", ["Anti-Magic", "Gear"]],
    2: [780, 306, "end", ["500 Gil"]],
    3: [780, 518, "end", ["Tablet Shard"]],
  },
  mark: [
    [420, 288, 5, 382, 312, "end", "Lid"],
    [512, 288, 6, 540, 306, "start", "Old man"],
  ],
  sub: [
    [436, 812, "Start", "start"],
    [400, 698, "Closed"],
    [450, 560, "Stairs", "start"],
    [124, 410, "Ladder", "start"],
    [400, 244, "Airship"],
  ],
};
}
{
const cave = (x, y, s = 40) =>
    peak(x, y, s) + `<path d="M${x - 13} ${y}v-13q13-17 26 0v13z" fill="#161616" stroke="#2a2617" stroke-width="2.5"/>`,
  plank = (d, w = 20) =>
    `<path d="${d}" stroke="#2a2617" stroke-width="${w + 8}"/><path d="${d}" stroke="#a5713f" stroke-width="${w}"/><path d="${d}" stroke="#5e3a1a" stroke-width="${w}" stroke-dasharray="3 7"/>`,
  sign = (x, y) =>
    `<path d="M${x} ${y + 16}V${y - 14}" stroke="#2a2617" stroke-width="6"/><path d="M${x - 16} ${y - 14}h26l8 7-8 7h-26z" fill="#a5713f" stroke="#2a2617" stroke-width="2.5"/>`;
L.dirn = [
  ["Earth Scroll I x2", 604, 460, "dirn", "s"],
  ["Zidane", 590, 556, "dirn", "v"],
  ["Phoenix Pinion", 74, 494, "dirn", "s"],
  ["Phoenix Down x3", 70, 372, "dirn", "s"],
  ["Noctis", 178, 184, "dirn", "v"],
  ["Mist Ether", 372, 214, "dirn", "s"],
  ["Mist Potion x3", 384, 800, "dirn", "s"],
  ["Laserblade", 764, 742, "dirn", "s"],
  ["Bronze Hammer", 142, 1010, "dirn", "s"],
  ["Onion Knight", 72, 914, "dirn", "v"],
];
S.dirn = {
  list: "dirn",
  v: [0, 0, 800, 1140],
  z: 1.2,
  base: () =>
    '<rect x="-50" y="-50" width="900" height="1240" fill="#3d6d86"/>' +
    '<path d="M440 40L560 30L620 90L610 180L690 240L750 340L770 480L790 620L800 700V1000L740 1090L600 1110L420 1112L320 1060L210 1066L90 1060L24 990L18 880L60 840L190 850L230 780L150 720L60 690L30 590L24 440L20 340L40 200L110 120L250 100L330 150L400 130z" fill="#5f7a3c" stroke="#2f3a1d" stroke-width="5" stroke-linejoin="round"/>' +
    '<path d="M560 270L640 250L720 330L752 470L740 650L640 664L540 700L480 680L470 610L560 610L660 560L650 420L560 340z" fill="#7a6d52"/><path d="M230 800L340 770L350 860L270 890z" fill="#7a6d52"/>' +
    '<path d="M530 770Q560 746 610 774Q720 800 830 790V822Q720 832 616 814Q600 850 552 850Q500 830 530 770z" fill="#3d6d86" stroke="#2f3a1d" stroke-width="4"/>' +
    '<path d="M206 900Q196 960 214 1070" fill="none" stroke="#3d6d86" stroke-width="22"/>' +
    roads(
      [
        "M690 1066H440L400 1010",
        "M400 1010L520 1010L570 936L638 890L650 858",
        "M570 936L532 872",
        "M600 340L604 440",
        "M602 390L520 372L390 440L500 540",
        "M500 540L506 580H300L210 580",
        "M500 540L570 556",
        "M506 580L600 606L690 594",
        "M216 480L300 392",
        "M226 470L150 456L90 488",
        "M300 392L220 330L130 322L78 250L178 214L270 214",
        "M130 322L84 362",
        "M300 392L400 290L500 180V110",
        "M412 278L386 232",
        "M500 180L560 250L500 330L462 420L436 580L424 740L396 786",
        "M424 740L540 752L650 746L748 742",
        "M650 746L606 706",
        "M286 910L150 960L142 990",
        "M150 960L90 930",
      ],
      16,
    ) +
    plank("M500 382L426 422") +
    plank("M412 460L478 520") +
    plank("M480 580H384") +
    plank("M548 752L624 748") +
    plank("M224 934L184 948") +
    plank("M712 1066H784", 24) +
    '<path d="M650 846V828M650 796V774" stroke="#2a2617" stroke-width="30"/><path d="M650 848V828M650 794V772" stroke="#a5713f" stroke-width="22"/><path d="M650 848V828M650 794V772" stroke="#5e3a1a" stroke-width="22" stroke-dasharray="3 7"/>' +
    all(peak, [
      [690, 344, 32],
      [722, 440, 36],
      [724, 520, 28],
    ]) +
    cave(596, 336, 38) +
    cave(700, 604, 36) +
    cave(594, 704, 34) +
    cave(284, 902, 34) +
    cave(602, 880, 34) +
    cave(700, 730, 34) +
    man(686, 866, "#a5444a") +
    sign(530, 598) +
    sign(326, 398) +
    '<g stroke="#2a2617" stroke-width="2.5"><path d="M470 104V60h12V44h36v16h12v44z" fill="#b9d6c4"/><path d="M490 104V84q10-14 20 0v20z" fill="#2a3a30"/></g>' +
    '<g stroke="#2a2617" stroke-width="2.5"><path d="M250 210V166L272 150V166L294 150V166L316 150V210z" fill="#8d989d"/><path d="M262 210V186h24v24z" fill="#39444a"/><path d="M300 152V132h10v14z" fill="#8a4a3a"/></g>' +
    '<g stroke="#2a2617" stroke-width="2.5"><path d="M130 572V520L160 494H214L244 520V572z" fill="#8d8272"/><path d="M196 494V466h18v28z" fill="#5f5140"/><path d="M172 572V540q14-18 30 0v32z" fill="#161616"/></g>' +
    fire(187, 566, 0.7) +
    '<g stroke="#2a2617" stroke-width="2.5"><path d="M336 1000V954L356 938V954L376 938V954L396 938V954L416 938V954H462V1000z" fill="#b9b2a2"/><path d="M426 954V914h12v40zM446 954V926h10v28z" fill="#8a4a3a"/><path d="M388 1000V976h24v24z" fill="#39444a"/></g>' +
    '<path d="M746 1034V990" stroke="#2c1508" stroke-width="5"/><path d="M750 992Q784 1010 750 1030z" fill="#efe6d0" stroke="#2a2617" stroke-width="2.5"/><path d="M712 1034H782L770 1056H724z" fill="#8a4520" stroke="#2c1508" stroke-width="3"/>' +
    all(tree, [
      [146, 172],
      [148, 206],
      [210, 178],
      [90, 170],
      [250, 280],
      [320, 300],
      [360, 520],
      [300, 660],
      [340, 700],
      [220, 700],
      [470, 900],
      [500, 940],
      [590, 1010],
      [650, 1000],
      [760, 940],
      [540, 130],
      [580, 180],
      [270, 1020],
    ]),
  side: [
    [[602, 390], [604, 434]],
    [[500, 540], [562, 555]],
    [[506, 580], [600, 606], [672, 597]],
    [[226, 470], [150, 456], [100, 484]],
    [[130, 322], [92, 354]],
    [[412, 278], [388, 238]],
    [[500, 180], [560, 250], [500, 330], [479, 378]],
    [[464, 416], [454, 470]],
    [[446, 520], [439, 562]],
    [[435, 598], [424, 740], [400, 780]],
    [[424, 740], [540, 752], [650, 746], [738, 742]],
    [[650, 746], [614, 712]],
    [[284, 912], [150, 960], [144, 984]],
    [[150, 960], [98, 932]],
  ],
  all: [
    [[690, 1066], [440, 1066], [400, 1010], [520, 1010], [570, 936], [600, 914], [602, 886]],
    [[600, 344], [602, 390], [520, 372], [390, 440], [500, 540], [506, 580], [214, 580]],
    [[212, 484], [300, 392], [220, 330], [130, 322], [78, 250], [178, 214], [262, 214]],
    [[300, 392], [400, 290], [500, 180], [500, 112]],
  ],
  lab: {
    0: [634, 462, "start", ["Earth", "Scroll x2"]],
    1: [620, 552, "start", ["Zidane"]],
    2: [16, 546, "start", ["Phoenix", "Pinion"]],
    3: [16, 422, "start", ["Phoenix", "Down x3"]],
    4: [170, 140, "middle", ["Noctis"]],
    5: [400, 178, "middle", ["Mist Ether"]],
    6: [364, 800, "end", ["Mist", "Potion x3"]],
    7: [732, 794, "middle", ["Laserblade"]],
    8: [142, 1060, "middle", ["Bronze", "Hammer"]],
    9: [20, 870, "start", ["Onion Knight"]],
  },
  mark: [[722, 698, 11, 704, 670, "middle", "Shoggoth"]],
  sub: [
    [560, 76, "Wind Shrine", "start"],
    [284, 244, "Mobliz Shipyard"],
    [187, 610, "Dwarven Forge"],
    [100, 650, "Medusas"],
    [650, 296, "Far exit", "start"],
    [716, 632, "Ramuh door"],
    [560, 640, "Lake door"],
    [284, 852, "South door"],
    [400, 1032, "Dilmagia"],
    [628, 926, "Entrance", "start"],
    [700, 1100, "Start"],
    [708, 384, "Mt. Thunderclap"],
  ],
};
}
{
const rock = (d) =>
  `<path d="${d}" fill="#0a0c10" transform="translate(0 9)"/><path d="${d}" fill="#4a4d58" stroke="#23252c" stroke-width="4" stroke-linejoin="round"/>`;
const stone = (x, y, s = 1) =>
  `<path transform="translate(${x} ${y})scale(${s})" d="M-20 12L-16-8L-2-18L14-10L20 12z" fill="#8a8d98" stroke="#23252c" stroke-width="2.5" stroke-linejoin="round"/>`;
const pine = (x, y, a = "#2f5138", b = "#5a3a1e") =>
  `<g stroke="#1c1f18" stroke-width="2" stroke-linejoin="round"><rect x="${x - 4}" y="${y - 8}" width="8" height="16" fill="${b}"/><path d="M${x} ${y - 52}l14 20h-7l12 16h-9l10 14h-40l10-14h-9l12-16h-7z" fill="${a}"/></g>`;
const bolt = (x, y, s = 1) =>
  `<path transform="translate(${x} ${y})scale(${s})" d="M4-26L-14 4H-2L-8 26L14-6H2L10-26z" fill="#ffe27a" stroke="#4a3a10" stroke-width="2.5" stroke-linejoin="round"/>`;
const rope = (a, c) => `<path d="${a}" stroke="${c}" stroke-width="7" stroke-dasharray="12 9" fill="none"/>`;
L.clap = [
  ["Cape of the Raiju", 516, 440, "clap", "c"],
  ["Tablet Shard", 634, 440, "clap", "t"],
  ["Tablet Shard", 742, 640, "clap", "t"],
  ["Tablet Shard", 400, 238, "clap", "t"],
  ["800 Gil", 314, 800, "clap", "c"],
  ["Moon Saber", 190, 890, "clap", "c"],
  ["Power Wristbands", 48, 716, "clap", "c"],
];
S.clap = {
  list: "clap",
  v: [0, 0, 780, 1130],
  z: 1.2,
  o: [2, 3, 4, 7, 9, 10, 11],
  base: () =>
    rock("M150 14L400 4L640 8L672 90L664 214L470 226L450 286H262L236 130L150 118z") +
    rock("M20 372L150 330L330 312L772 306V1050L700 1078H452L352 1062V560L330 500L60 496L20 460z") +
    rock("M8 612L130 596L336 610V1066L90 1082L8 1066z") +
    [
      [306, 246, 44, 44, "s"],
      [270, 166, 160, 90, 1],
      [428, 162, 200, 38, 1],
      [588, 46, 40, 120, 1],
      [330, 42, 260, 40, 1],
      [180, 28, 152, 78, 2],
      [396, 14, 88, 34, 1],
      [440, 330, 270, 38, 1],
      [342, 330, 104, 160, 2],
      [310, 382, 36, 38, "s"],
      [176, 352, 136, 106, 2],
      [40, 382, 138, 38, 1],
      [672, 330, 40, 460, 1],
      [708, 612, 62, 58, 1],
      [366, 752, 346, 38, 0],
      [366, 752, 40, 294, 0],
      [404, 1008, 70, 38, 0],
      [470, 956, 226, 92, 2],
      [576, 1046, 44, 44, "s"],
      [540, 556, 44, 40, 1],
      [546, 496, 40, 64, "s"],
      [500, 556, 42, 376, 1],
      [490, 402, 170, 96, 2],
      [240, 700, 40, 384, 1],
      [116, 680, 218, 38, 1],
      [294, 680, 40, 144, 1],
      [116, 716, 40, 150, "s"],
      [28, 864, 188, 52, 0],
      [28, 690, 40, 176, "s"],
      [28, 914, 40, 170, 1],
    ]
      .map(slab)
      .join("") +
    // the rock pillar with Lid's rope ladder
    '<path d="M480 966L488 926H554L562 966z" fill="#7b7e8a" stroke="#23252c" stroke-width="3" stroke-linejoin="round"/>' +
    rope("M492 474H440", RED) +
    rope("M602 402V200", BLUE) +
    ladder(521, 946) +
    ladder(467, 474) +
    ladder(602, 386) +
    ladder(602, 214) +
    pine(652, 430) +
    pine(610, 758, "#eef0ea", "#d8d2c4") +
    pine(430, 900) +
    pine(720, 880) +
    pine(210, 1050) +
    stone(424, 254, 0.8) +
    stone(378, 254, 0.7) +
    stone(600, 860) +
    stone(636, 880, 0.7) +
    stone(452, 640, 0.9) +
    stone(100, 1010, 0.8) +
    '<path d="M232 398q-6-14 8-18 2-18 18-14 10-12 22 0 16-2 14 14 12 6 4 18z" fill="#6fc3e8" stroke="#123a52" stroke-width="3"/><path d="M250 380l8 5M280 380l-8 5" stroke="#fff" stroke-width="4"/>' +
    bolt(300, 434, 0.7) +
    bolt(306, 60, 0.7) +
    '<path d="M218 88V62q0-18 18-18t18 18v26z" fill="#b9bcc6" stroke="#23252c" stroke-width="3"/><path d="M228 66h16M228 76h16" stroke="#5d606c" stroke-width="3"/>' +
    save(660, 1004) +
    save(376, 452) +
    save(440, 40),
  side: [
    [[424, 348], [692, 348], [692, 771], [556, 771]],
    [[486, 771], [386, 771], [386, 1028], [548, 1028]],
    [[692, 640], [718, 640]],
    [[328, 288], [328, 181], [608, 181], [608, 68], [274, 68]],
    [[346, 238], [376, 238]],
    [[260, 1082], [260, 699], [314, 699], [314, 776]],
    [[260, 699], [136, 699], [136, 890], [48, 890], [48, 742]],
    [[136, 890], [166, 890]],
    [[48, 890], [48, 1082]],
  ],
  all: [
    [[598, 1088], [598, 996], [521, 996], [521, 576], [566, 576], [566, 474], [494, 474]],
    [[440, 474], [416, 474], [416, 401], [46, 401]],
  ],
  lab: {
    0: [486, 540, "end", ["Cape of", "the Raiju"]],
    1: [600, 526, "start", ["Tablet", "Shard"]],
    2: [660, 634, "end", ["Tablet", "Shard"]],
    3: [444, 246, "start", ["Tablet", "Shard"]],
    4: [314, 856, "middle", ["800 Gil"]],
    5: [196, 944, "middle", ["Moon", "Saber"]],
    6: [16, 644, "start", ["Power", "Wristbands"]],
  },
  mark: [
    [556, 926, 1, 578, 934, "start", "Pay Lid"],
    [636, 712, 5, 610, 824, "middle", "White tree"],
    [212, 374, 6, 244, 488, "middle", "Liquid Thunder"],
    [204, 50, 8, 166, 76, "end", "Ramuh"],
  ],
  sub: [
    [598, 1118, "Start"],
    [660, 1040, "Save"],
    [376, 484, "Save"],
    [440, 112, "Save"],
    [40, 364, "Exit to forge", "start"],
    [622, 306, "Ladder", "start"],
    [20, 176, "Ramuh's path", "start"],
    [20, 202, "Optional", "start"],
    [120, 542, "The crossing"],
    [250, 640, "West part"],
    [250, 666, "Optional"],
    [328, 318, "Ramuh door"],
    [260, 1112, "Lake door"],
    [58, 1112, "South door"],
  ],
};
}
{
const lift = (x, y) =>
  `<rect x="${x - 19}" y="${y - 15}" width="38" height="30" rx="4" fill="#5d7f94" stroke="#1c2a33" stroke-width="3"/>`;
const gear = (x, y, r, c = "#5c5348") =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${c}" stroke-width="${r * 0.42}" stroke-dasharray="${r * 0.39} ${r * 0.395}"/><circle cx="${x}" cy="${y}" r="${r * 0.72}" fill="none" stroke="${c}" stroke-width="${r * 0.3}"/>`;
const iron = ([x, y, w, h]) =>
  `<rect x="${x}" y="${y + 7}" width="${w}" height="${h}" fill="#0c0c0c"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#76828a"/><path d="M${x} ${y + 3}h${w}M${x} ${y + h - 3}h${w}" stroke="#2c3338" stroke-width="5"/>`;
const wood = ([x, y, w, h]) => slab([x, y, w, h, "w"]);
const bin = (x, y) =>
  `<path d="M${x - 15} ${y - 14}h30l-4 26h-22z" fill="#6c757b" stroke="#1f2427" stroke-width="2.5"/><path d="M${x - 12} ${y - 14}l5-8 7 5 6-7 7 10z" fill="#a9855a" stroke="#1f2427" stroke-width="2"/>`;
const moogle = (x, y) =>
  `<path d="M${x} ${y - 16}v-10" stroke="#26231a" stroke-width="2.5"/><circle cx="${x}" cy="${y - 28}" r="5" fill="#e2475c" stroke="#26231a" stroke-width="2"/><ellipse cx="${x}" cy="${y + 6}" rx="10" ry="9" fill="#f4eee2" stroke="#26231a" stroke-width="2"/><circle cx="${x}" cy="${y - 8}" r="9" fill="#f4eee2" stroke="#26231a" stroke-width="2"/><circle cx="${x}" cy="${y - 5}" r="2.5" fill="#e2475c"/>`;
const stall = (x, y, c) =>
  `<rect x="${x - 17}" y="${y - 6}" width="34" height="16" fill="#8a5a32" stroke="#2a2617" stroke-width="2.5"/><path d="M${x - 21} ${y - 6}l5-15h32l5 15z" fill="${c}" stroke="#2a2617" stroke-width="2.5"/>`;
L.forge = [
  ["Phoenix Down x3", 716, 700, "forge", "c"],
  ["Sledgehammer", 330, 94, "forge", "c"],
  ["Tablet Shard", 50, 524, "forge", "t"],
  ["Tablet Shard", 72, 890, "forge", "t"],
  ["Headband", 442, 762, "forge", "c"],
];
S.forge = {
  list: "forge",
  v: [0, 0, 780, 1070],
  z: 1.2,
  o: [1, 3, 4, 5, 6],
  base: () =>
    gear(672, 104, 58, "#38332c") +
    gear(590, 58, 34, "#38332c") +
    gear(420, 1010, 40, "#38332c") +
    gear(660, 470, 30, "#38332c") +
    // the big furnace, only for looks
    '<g transform="translate(24 -26)"><path d="M384 596V486l22-20v-34h40v34l22 20v110z" fill="#5a4a40" stroke="#2a211b" stroke-width="3"/><path d="M404 596v-44q22-32 44 0v44z" fill="#f0652a" stroke="#2a211b" stroke-width="3"/><path d="M414 596v-30q12-18 24 0v30z" fill="#ffd45e"/><path d="M386 512h80M386 536h80" stroke="#2a211b" stroke-width="2"/></g>' +
    '<path d="M250 326L320 206" stroke="#0c0c0c" stroke-width="42" transform="translate(0 8)"/><path d="M250 326L320 206" stroke="#b7a473" stroke-width="42"/><path d="M250 326L320 206" stroke="#6e6345" stroke-width="42" stroke-dasharray="4 8"/>' +
    [
      [172, 56, 40, 220, 1],
      [128, 128, 122, 72, 1],
      [306, 142, 220, 96, 2],
      [486, 74, 40, 72, "s"],
      [300, 74, 226, 40, 0],
      [270, 310, 350, 44, 1],
      [168, 262, 112, 250, 2],
      [22, 352, 56, 200, 1],
      [570, 262, 40, 260, 1],
      [606, 272, 166, 106, 2],
      [226, 510, 40, 214, "s"],
      [40, 720, 340, 200, 0],
      [288, 650, 104, 74, 0],
      [558, 494, 64, 60, 1],
      [558, 596, 180, 50, 1],
      [696, 644, 40, 90, "s"],
      [558, 800, 64, 52, 1],
      [490, 806, 70, 40, 1],
      [490, 844, 40, 90, 1],
      [490, 932, 220, 40, 1],
      [670, 970, 40, 66, "s"],
    ]
      .map(slab)
      .join("") +
    iron([76, 420, 94, 44]) +
    wood([378, 868, 84, 38]) +
    wood([422, 736, 40, 134]) +
    // counter, fire and anvil in the forge room
    '<rect x="352" y="160" width="94" height="20" fill="#7a4a28" stroke="#2a2617" stroke-width="2.5"/>' +
    fire(464, 172, 0.9) +
    '<path d="M396 160v-7h-12v-8h36q6 0 10-3v8q-8 4-12 4v6z" fill="#8d979d" stroke="#1f2427" stroke-width="2"/>' +
    man(334, 176, "#b3682f") +
    // statue
    '<rect x="180" y="384" width="34" height="12" fill="#8d8272" stroke="#2a2617" stroke-width="2.5"/>' +
    man(197, 372, "#b5ab97") +
    man(150, 164, "#7a4a28") +
    man(230, 164, "#9a9fa5") +
    man(122, 423, "#3f7fc0") +
    // hot metal and scrap bins on the lower floor
    '<path d="M160 842h60q12 0 12 11t-12 11h-60q-12 0-12-11t12-11z" fill="#f0652a" stroke="#5c1a0a" stroke-width="3"/><path d="M164 853h50" stroke="#ffd45e" stroke-width="6" stroke-linecap="round"/>' +
    bin(74, 748) +
    bin(110, 748) +
    bin(316, 842) +
    bin(352, 842) +
    // Mom Bomb
    `<g transform="translate(340 676)"><path d="M-25 2Q-38-18-24-34Q-19-22-9-27Q-7-42 5-48Q6-32 15-28Q23-32 26-40Q36-20 25 2z" fill="#f0a02a" stroke="#5c1a0a" stroke-width="2.5"/><circle r="26" fill="#d6452a" stroke="#3a0f08" stroke-width="3"/><path d="M-14-8l9 5M14-8l-9 5" stroke="#ffe27a" stroke-width="5"/><path d="M-13 8q13 12 26 0z" fill="#3a0f08"/></g>` +
    `<path d="M590 526V604" stroke="${RED}" stroke-width="7" stroke-dasharray="12 9"/><path d="M590 640V808" stroke="${RED}" stroke-width="7" stroke-dasharray="12 9"/>` +
    lift(590, 524) +
    lift(590, 620) +
    lift(590, 826) +
    stall(636, 304, "#a5444a") +
    stall(684, 304, "#3c78b4") +
    moogle(734, 310) +
    save(744, 356),
  side: [
    [[246, 332], [320, 212], [506, 212], [506, 94], [358, 94]],
    [[246, 448], [50, 448], [50, 496]],
    [[246, 780], [72, 780], [72, 862]],
    [[98, 888], [442, 888], [442, 790]],
    [[614, 620], [716, 620], [716, 674]],
    [[590, 344], [716, 344]],
  ],
  all: [
    [[690, 1034], [690, 952], [510, 952], [510, 826], [570, 826]],
    [[590, 508], [590, 332], [246, 332], [246, 780], [340, 780], [340, 708]],
    [[246, 332], [192, 332], [192, 60]],
  ],
  lab: {
    0: [716, 772, "middle", ["Phoenix", "Down x3"]],
    1: [330, 48, "middle", ["Sledgehammer"]],
    2: [50, 594, "middle", ["Tablet", "Shard"]],
    3: [20, 962, "start", ["Tablet", "Shard"]],
    4: [454, 712, "middle", ["Headband"]],
  },
  mark: [
    [350, 146, 2, 346, 270, "start", "Borin"],
    [378, 664, 7, 340, 612, "middle", "Mom Bomb"],
    [150, 134, 8, 118, 160, "end", "Verun"],
    [250, 140, 9, 256, 186, "start", "Roy"],
    [146, 398, 10, 112, 382, "middle", "Silvia"],
  ],
  sub: [
    [690, 1062, "South door"],
    [162, 84, "North door", "end"],
    [690, 256, "Shops, Moogle"],
    [690, 408, "Inn, Save"],
    [420, 392, "Main floor"],
    [200, 952, "Lower floor"],
    [634, 584, "Side room", "start"],
    [634, 830, "Lift", "start"],
  ],
};
}
{
const metal = { u: "#93a0a5", m: "#a9b3b3", g: "#7f8c92", l: "#5f6b71", s: "#8b979b" };
const plate = ([x, y, w, h, k]) =>
  `<rect x="${x}" y="${y + 9}" width="${w}" height="${h}" fill="#0c0c0c"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${metal[k]}"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#${k == "s" ? "step" : "tile"})"/>`;
const lift = (x, y) =>
  `<rect x="${x - 17}" y="${y - 13}" width="34" height="26" rx="4" fill="#d9a441" stroke="#1c2a33" stroke-width="3"/><path d="M${x - 9} ${y + 4}l9-9 9 9" fill="none" stroke="#1c2a33" stroke-width="3"/>`;
const crate = (x, y, c, w = 30) =>
  `<rect x="${x - w / 2}" y="${y - 14}" width="${w}" height="28" fill="${c}" stroke="#1c1a17" stroke-width="2.5"/><path d="M${x - w / 2 + 8} ${y - 14}v28M${x + w / 2 - 8} ${y - 14}v28" stroke="#1c1a17" stroke-width="2"/>`;
const fence = (d) =>
  `<path d="${d}" fill="none" stroke="#1c1a17" stroke-width="7"/><path d="${d}" fill="none" stroke="#e8d27a" stroke-width="3" stroke-dasharray="7 4"/>`;
const lever = (x, y) =>
  `<rect x="${x - 10}" y="${y}" width="20" height="13" fill="#39434a" stroke="#1c1a17" stroke-width="2.5"/><path d="M${x} ${y + 2}l7-19" stroke="#1c1a17" stroke-width="5"/><circle cx="${x + 7}" cy="${y - 18}" r="5.5" fill="#e23b2e" stroke="#1c1a17" stroke-width="2"/>`;
const mech = (x, y, s = 1) =>
  `<g transform="translate(${x} ${y})scale(${s})" stroke="#1c1a17" stroke-width="2.5"><path d="M-20 18l6-16M20 18L14 2M-26 18h12M14 18h12" stroke-width="6"/><rect x="-18" y="-18" width="36" height="24" rx="5" fill="#8a3f3a"/><rect x="-28" y="-14" width="10" height="16" fill="#5d6a70"/><rect x="18" y="-14" width="10" height="16" fill="#5d6a70"/><circle cy="-6" r="6" fill="#ffd45e"/></g>`;
const eye = (x, y) =>
  `<circle cx="${x}" cy="${y}" r="11" fill="#5d6a70" stroke="#1c1a17" stroke-width="2.5"/><circle cx="${x}" cy="${y}" r="5" fill="#ff6a5a" stroke="#1c1a17" stroke-width="1.5"/>`;
const hop = (d, c, w) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-dasharray="12 9"/>`;
L.mobliz = [
  ["Tablet Shard", 196, 1048, "mobliz", "t"],
  ["Citrine Pot", 150, 258, "mobliz", "g"],
  ["Chocobo Down Charm", 66, 176, "mobliz", "c"],
  ["Protective Overcoat", 300, 360, "mobliz", "c"],
  ["Tablet Shard", 148, 544, "mobliz", "t"],
  ["Tablet Shard", 584, 342, "mobliz", "t"],
  ["Lightning Scroll I x2", 750, 446, "mobliz", "c"],
  ["Eye Drops x3", 398, 300, "mobliz", "c"],
];
S.mobliz = {
  list: "mobliz",
  v: [0, 0, 800, 1165],
  z: 1.25,
  o: [1, 2, 3, 5, 6, 7, 9, 10],
  base: () =>
    [
      // entrance hall
      [690, 1070, 50, 86, "g"],
      [166, 996, 614, 78, "g"],
      [330, 840, 44, 160, "s"],
      // ground floor
      [180, 786, 480, 56, "g"],
      [56, 744, 126, 98, "g"],
      [324, 746, 56, 44, "g"],
      // train
      [484, 892, 296, 54, "l"],
      // upper floor, west
      [110, 520, 210, 46, "l"],
      [278, 334, 42, 190, "l"],
      [40, 146, 54, 80, "u"],
      [40, 222, 162, 72, "u"],
      [40, 290, 46, 350, "u"],
      [84, 372, 176, 104, "u"],
      [40, 594, 126, 60, "u"],
      // middle level
      [474, 470, 146, 44, "s"],
      [434, 336, 42, 178, "m"],
      [376, 264, 166, 74, "m"],
      // upper floor, east
      [324, 594, 456, 54, "u"],
      [618, 312, 46, 290, "u"],
      [562, 312, 218, 48, "u"],
      [676, 196, 104, 118, "u"],
      [690, 646, 90, 72, "u"],
      [672, 418, 110, 54, "l"],
      // roof
      [374, 44, 166, 90, "m"],
    ]
      .map(plate)
      .join("") +
    fence("M112 398V376H256V472H112V446") +
    fence("M664 308H724M750 308H776V200H680V304") +
    fence("M694 662H712M748 662H776V714H694V662") +
    '<g fill="#39434a" stroke="#1c1a17" stroke-width="2.5"><rect x="126" y="384" width="40" height="22" rx="5"/><path d="M133 395h26" stroke="#6fe08a" stroke-width="4"/></g>' +
    '<path d="M388 60h30M388 72h30" stroke="#1c1a17" stroke-opacity=".5" stroke-width="4"/>' +
    '<g fill="#1c1a17"><circle cx="500" cy="948" r="9"/><circle cx="540" cy="948" r="9"/><circle cx="610" cy="948" r="9"/><circle cx="650" cy="948" r="9"/><circle cx="720" cy="948" r="9"/><circle cx="756" cy="948" r="9"/></g><path d="M450 960H800" stroke="#6f695f" stroke-width="5"/>' +
    crate(232, 1024, "#a3673f") +
    crate(184, 1012, "#a3673f", 24) +
    crate(618, 320, "#a5444a", 28) +
    crate(424, 282, "#5fa86a", 26) +
    '<g stroke="#1c1a17" stroke-width="2.5"><rect x="446" y="966" width="28" height="38" fill="#cbb988"/><rect x="486" y="958" width="36" height="48" fill="#cbb988"/><rect x="534" y="966" width="28" height="38" fill="#cbb988"/></g>' +
    man(460, 986, "#7a6a8a") + man(504, 982, "#a5444a") + man(548, 986, "#5f8fb0") +
    eye(620, 1058) + eye(648, 1058) +
    ladder(240, 500) +
    lever(190, 428) +
    lever(752, 236) +
    all(lever, [[712, 694], [734, 694], [758, 694]]) +
    hop("M106 745V640", RED, 7) +
    hop("M352 748V640", RED, 7) +
    hop("M456 262V132", RED, 7) +
    hop("M632 826V894", RED, 7) +
    hop("M698 268V432", BLUE, 6) +
    lift(106, 768) + lift(106, 624) +
    lift(352, 768) + lift(352, 622) +
    lift(632, 814) + lift(632, 912) +
    lift(456, 272) + lift(456, 122) +
    lift(698, 260) + lift(698, 446) +
    save(746, 1030) +
    save(512, 310) +
    mech(440, 796, 0.85) +
    mech(722, 912, 1.05),
  side: [
    [[352, 1048], [222, 1048]],
    [[63, 424], [63, 258], [128, 258]],
    [[63, 258], [63, 200]],
    [[190, 456], [240, 456], [240, 544], [300, 544], [300, 386]],
    [[240, 544], [174, 544]],
    [[641, 492], [641, 347], [608, 347]],
    [[641, 347], [738, 347], [738, 262], [718, 262]],
    [[718, 446], [734, 446]],
  ],
  all: [
    [[715, 1150], [715, 1048], [352, 1048], [352, 814], [106, 814], [106, 784]],
    [[106, 624], [63, 624], [63, 424], [160, 424]],
    [[352, 814], [352, 784]],
    [[352, 622], [641, 622], [641, 492], [456, 492], [456, 288]],
    [[641, 622], [730, 622], [730, 672]],
    [[352, 814], [612, 814]],
    [[652, 916], [692, 916]],
  ],
  lab: {
    0: [150, 1034, "end", ["Tablet", "Shard"]],
    1: [212, 238, "start", ["Citrine", "Pot"]],
    2: [40, 100, "start", ["Chocobo", "Down Charm"]],
    3: [308, 294, "middle", ["Protective", "Overcoat"]],
    4: [186, 594, "start", ["Tablet", "Shard"]],
    5: [588, 274, "middle", ["Tablet", "Shard"]],
    6: [788, 504, "end", ["Lightning", "Scroll x2"]],
    7: [424, 368, "end", ["Eye", "Drops x3"]],
  },
  mark: [
    [216, 432, 4, 120, 358, "start", "Switch"],
    [778, 212, 8, 728, 180, "middle", "Switch"],
    [490, 72, 11, 552, 98, "start", "Roof"],
    [772, 676, 12, 680, 700, "end", "Lever 16"],
    [474, 778, 13, 470, 876, "middle", "Epimetheus"],
    [762, 894, 14, 700, 874, "middle", "Adrastea"],
  ],
  sub: [
    [676, 1140, "Start", "end"],
    [746, 984, "Save"],
    [634, 1106, "Fight"],
    [504, 1106, "Cid portraits"],
    [212, 1130, "Entrance hall"],
    [192, 770, "Ground floor", "start"],
    [122, 700, "West lift", "start"],
    [368, 700, "Middle lift", "start"],
    [494, 252, "Save", "start"],
    [384, 930, "Guardian", "start"],
    [186, 658, "Upper floor", "start"],
    [574, 674, "Upper floor", "end"],
    [408, 560, "Middle level"],
  ],
};
}
{
const lift = (x, y) =>
  `<circle cx="${x}" cy="${y}" r="19" fill="#2f6b57" stroke="#12251e" stroke-width="3"/><path d="M${x} ${y - 13}l8 11-8 13-8-13z" fill="#8ff0c0" stroke="#12251e" stroke-width="2"/>`;
const crystal = (x, y, s = 1) =>
  `<g transform="translate(${x} ${y})scale(${s})"><path d="M0-20l8 12-3 18H-5l-3-18z" fill="#5fd39a" stroke="#12382a" stroke-width="2.5" stroke-linejoin="round"/><path d="M0-20l2 13-2 17-5-1-3-17z" fill="#c8ffe2"/></g>`;
const ring = (x, y, r, hole) =>
  `<circle cx="${x}" cy="${y + 9}" r="${r}" fill="#0c0c0c"/><circle cx="${x}" cy="${y}" r="${r}" fill="#cbb988"/><circle cx="${x}" cy="${y}" r="${r}" fill="url(#tile)"/><circle cx="${x}" cy="${y}" r="${hole}" fill="#1d2a26" stroke="#6e6345" stroke-width="5"/>`;
const pillar = (x, y) =>
  `<rect x="${x - 8}" y="${y - 24}" width="16" height="40" fill="#e0d8c4" stroke="#2a2617" stroke-width="2.5"/><path d="M${x - 12} ${y - 24}h24M${x - 12} ${y + 16}h24" stroke="#2a2617" stroke-width="6"/>`;
const fallen = (x, y, r) =>
  `<g transform="translate(${x} ${y})rotate(${r})" stroke="#2a2617" stroke-width="2.5"><rect x="-34" y="-8" width="68" height="16" fill="#e0d8c4"/><rect x="-42" y="-12" width="11" height="24" fill="#e0d8c4"/></g>`;
const raft = (x, y) =>
  `<rect x="${x - 19}" y="${y - 13}" width="38" height="26" rx="4" fill="#7fd6b0" stroke="#12382a" stroke-width="3"/><path d="M${x - 9} ${y}h18" stroke="#12382a" stroke-width="3"/>`;
const gust = (x, y, s = 1) =>
  `<path transform="translate(${x} ${y})scale(${s})" d="M-40 0H14q14 0 14-11t-11-10-9 11M-28 13H34q13 0 13 11t-11 9M-44 26H0" fill="none" stroke="#5d8f7c" stroke-opacity=".6" stroke-width="4" stroke-linecap="round"/>`;
const hop = (d, c, w) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-dasharray="12 9"/>`;
L.wind = [
  ["Tablet Shard", 180, 872, "wind", "t"],
  ["Mist Hi-Potion", 214, 444, "wind", "c"],
  ["Magicite Shard", 424, 788, "wind", "c"],
  ["Tablet Shard", 744, 640, "wind", "t"],
  ["Tsukiyo no Tachi", 602, 432, "wind", "c"],
  ["Armor of Gales", 560, 1116, "wind", "c"],
  ["Tablet Shard", 296, 986, "wind", "t"],
  ["Viridian Pot", 690, 292, "wind", "g"],
];
S.wind = {
  list: "wind",
  v: [0, 0, 800, 1165],
  z: 1.25,
  base: () =>
    gust(560, 80) + gust(60, 330, 0.8) + gust(500, 250, 0) + gust(250, 1120, 0) +
    [
      // entrance hall
      [105, 985, 50, 80, "s"],
      [50, 1056, 160, 96, 2],
      // first floor: landing, then the central shaft and the walkway to lift B
      [90, 740, 80, 60, 1],
      [212, 560, 42, 60, 1],
      [70, 556, 184, 44, 1],
      [70, 420, 176, 50, 2],
      // lowest stop
      [420, 520, 60, 60, 0],
      [430, 578, 40, 120, 0],
      [430, 668, 110, 44, 0],
      [396, 768, 146, 42, 0],
      // east wing
      [600, 668, 184, 50, 1],
      [660, 560, 46, 110, "s"],
      [642, 510, 82, 52, 1],
      [566, 410, 158, 46, 2],
      [700, 716, 44, 260, 1],
      [612, 970, 160, 66, 1],
      [530, 1096, 236, 42, 0],
      // top floor
      [320, 268, 440, 48, 2],
      [644, 246, 116, 88, 2],
      [444, 130, 44, 142, 2],
      [250, 130, 238, 46, 2],
      [180, 114, 116, 72, 2],
    ]
      .map(slab)
      .join("") +
    ring(130, 930, 70, 32) +
    ring(232, 652, 48, 20) +
    ring(345, 1010, 58, 24) +
    '<ellipse cx="238" cy="59" rx="72" ry="42" fill="#0c0c0c"/><ellipse cx="238" cy="50" rx="72" ry="42" fill="#cbb988"/><ellipse cx="238" cy="50" rx="60" ry="33" fill="none" stroke="#5d8f7c" stroke-width="4"/>' +
    all(crystal, [
      [80, 886, 0.8],
      [82, 982, 0.8],
      [176, 982, 0.8],
      [198, 934, 0.8],
      [636, 966, 0.8],
      [730, 262, 0.8],
    ]) +
    pillar(160, 886) +
    pillar(316, 966) +
    pillar(728, 1052) +
    fallen(478, 712, 0) +
    '<path d="M710 668V600" stroke="#2a2617" stroke-width="6"/>' +
    ladder(524, 740) +
    hop("M130 905V785", RED, 7) +
    hop("M166 756L200 690", RED, 7) +
    hop("M100 562V508H450V530", RED, 7) +
    hop("M100 508V460", BLUE, 6) +
    hop("M540 690H604", RED, 7) +
    hop("M683 520V446", BLUE, 6) +
    hop("M612 1010H404", RED, 7) +
    '<path d="M345 524V494" stroke="#121212" stroke-width="24"/>' +
    hop("M345 986V310", RED, 7) +
    hop("M238 128V88", RED, 7) +
    all(lift, [[130, 930], [130, 770], [100, 578], [100, 445], [450, 548], [683, 534], [683, 433], [345, 1010], [345, 292], [238, 150]]) +
    raft(183, 724) +
    raft(572, 690) +
    raft(500, 1010) +
    man(72, 1084, "#7a8a5a") + man(94, 1100, "#7a8a5a") +
    save(184, 1106) +
    save(204, 160) +
    beast(238, 46),
  side: [
    [[147, 913], [166, 894]],
    [[120, 445], [190, 445]],
    [[524, 690], [524, 788], [450, 788]],
    [[683, 690], [683, 556]],
    [[683, 640], [722, 640]],
    [[664, 433], [628, 433]],
    [[722, 1010], [750, 1010], [750, 1116], [588, 1116]],
    [[327, 1002], [314, 996]],
    [[466, 292], [664, 292]],
  ],
  all: [
    [[130, 1150], [130, 948]],
    [[204, 684], [200, 640], [232, 600], [232, 578], [122, 578]],
    [[450, 568], [450, 690], [540, 690]],
    [[604, 690], [722, 690], [722, 1010], [612, 1010]],
    [[402, 1010], [367, 1010]],
    [[366, 292], [466, 292], [466, 153], [260, 153]],
  ],
  lab: {
    0: [214, 878, "start", ["Tablet", "Shard"]],
    1: [246, 408, "end", ["Mist Hi-Potion"]],
    2: [440, 838, "middle", ["Magicite", "Shard"]],
    3: [792, 578, "end", ["Tablet", "Shard"]],
    4: [646, 388, "middle", ["Tsukiyo no Tachi"]],
    5: [516, 1112, "end", ["Armor", "of Gales"]],
    6: [262, 1000, "end", ["Tablet", "Shard"]],
    7: [770, 226, "end", ["Viridian Pot"]],
  },
  mark: [[290, 26, 9, 326, 52, "start", "Aether"]],
  sub: [
    [220, 1146, "Start", "start"],
    [220, 1112, "Save", "start"],
    [170, 166, "Save", "end"],
    [122, 540, "Lift, 3 stops", "start"],
    [254, 452, "Top stop", "start"],
    [488, 554, "Lowest stop", "start"],
    [146, 832, "Lift", "start"],
    [210, 742, "Platform", "start"],
    [572, 658, "Platform"],
    [500, 1048, "Platform"],
    [360, 880, "Lift", "start"],
    [688, 752, "East wing", "end"],
    [560, 346, "Top floor"],
  ],
};
}
