// Chapter 1 maps, Grandshelt to Siren's Tower. Same layout as chapter-1-part-1.js: L = items, S = drawing, route and labels. No warp here.
{
L.gran = [
  ["Tablet Shard", 90, 508, "gran", "t"],
  ["300 Gil", 512, 140, "gran", "c"],
  ["Ether", 440, 506, "gran", "g"],
  ["300 Gil", 718, 506, "gran", "c"],
  ["Potion x3", 668, 212, "gran", "g"],
  ["Healing Spring", 734, 150, "gran", "c"],
];
S.gran = {
  list: "gran",
  v: [0, 0, 800, 790],
  z: 1.3,
  bz: 1.1,
  base: () =>
    '<rect x="-50" y="-50" width="900" height="900" fill="#5b564b"/>' +
    [
      [180, 36, 130, 60, "c"],
      [212, 90, 46, 400, "s"],
      [274, 190, 32, 300, "c"],
      [274, 190, 158, 32, "c"],
      [376, 124, 176, 38, "c"],
      [36, 478, 734, 104, "c"],
      [66, 390, 48, 92, "s"],
      [590, 240, 46, 250, "s"],
      [572, 122, 200, 126, "c"],
      [62, 575, 56, 60, "c"],
      [30, 624, 250, 100, "c"],
      [62, 716, 56, 100, "c"],
    ]
      .map((a) => flat(a) + (a[4] == "s" ? `<rect x="${a[0]}" y="${a[1]}" width="${a[2]}" height="${a[3]}" fill="url(#step)"/>` : ""))
      .join("") +
    ladder(410, 176) +
    house(90, 392, 104, "#9a5a3a") +
    house(420, 326, 130, "#7a6a8a") +
    house(352, 480, 80, "#8b4a3a") +
    house(440, 480, 80, "#9a5a3a") +
    house(528, 480, 80, "#3f7fc0") +
    house(718, 480, 100, "#9a5a3a") +
    `<g transform="translate(196 674)scale(1.3)">${man(0, 0, "#5f8fb0")}</g>` +
    all(tree, [
      [40, 70],
      [84, 100],
      [130, 60],
      [150, 230],
      [40, 250],
      [340, 640],
      [470, 730],
      [560, 670],
      [660, 740],
      [740, 660],
    ]),
  side: [
    [
      [290, 556],
      [290, 206],
      [410, 206],
      [410, 142],
      [480, 142],
    ],
    [
      [235, 556],
      [613, 556],
      [613, 214],
      [636, 214],
    ],
    [
      [440, 556],
      [440, 538],
    ],
    [
      [613, 508],
      [686, 508],
    ],
    [
      [613, 214],
      [613, 150],
      [702, 150],
    ],
  ],
  all: [
    [
      [235, 66],
      [235, 556],
      [90, 556],
      [90, 768],
    ],
  ],
  lab: {
    0: [128, 502, "start", ["Tablet", "Shard"]],
    1: [506, 96, "middle", ["300 Gil"]],
    2: [479, 516, "start", ["Ether"]],
    3: [718, 566, "middle", ["300 Gil"]],
    4: [706, 280, "middle", ["Potion x3"]],
    5: [690, 96, "middle", ["Healing Spring"]],
  },
  mark: [
    [217, 658, 7, 246, 672, "start", "Soldier"],
    [128, 764, 8, 154, 772, "start", "Fina joins"],
  ],
  sub: [
    [320, 72, "Start", "start"],
    [90, 312, "Inn"],
    [352, 400, "Shops"],
    [528, 400, "Shops"],
    [246, 700, "sub quest", "start"],
  ],
};
}
{
L.desert = [
  ["Antidote Herb x2", 512, 390, "desert", "s"],
  ["Warrior of Light", 292, 500, "desert", "v"],
  ["Floral Arc", 664, 730, "desert", "s"],
  ["Ether x2", 78, 906, "desert", "s"],
  ["Potion x3", 276, 906, "desert", "s"],
  ["Tablet Shard", 338, 158, "desert", "t"],
  ["Cloud", 82, 206, "desert", "v"],
  ["Water Scroll I x2", 96, 88, "desert", "s"],
  ["Mist Ether", 530, 120, "desert", "s"],
];
const cave = (x, y) =>
    peak(x, y, 40) + `<path d="M${x - 14} ${y}v-14q14-18 28 0v14z" fill="#161616" stroke="#2a2617" stroke-width="2.5"/>`,
  plank = (d, w = 20) =>
    `<path d="${d}" stroke="#2a2617" stroke-width="${w + 8}"/><path d="${d}" stroke="#a5713f" stroke-width="${w}"/><path d="${d}" stroke="#5e3a1a" stroke-width="${w}" stroke-dasharray="3 7"/>`,
  shrub = (x, y) =>
    `<path d="M${x} ${y}v-24M${x} ${y - 8}h-9v-9M${x} ${y - 5}h9v-10" fill="none" stroke="#2c3d1c" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`;
S.desert = {
  list: "desert",
  v: [0, 0, 760, 980],
  z: 1.25,
  base: () =>
    '<rect x="-50" y="-50" width="860" height="1080" fill="#3d6d86"/>' +
    '<g fill="#a58f5c" stroke="#6f5f38" stroke-width="5" stroke-linejoin="round"><path d="M40 60L150 30L330 46L560 40L590 130L540 200L470 250L440 350L230 398L40 396L26 210z"/><path d="M30 440L240 424L440 340L570 350L584 560L640 640L730 690L720 790L620 800L610 900L560 946L470 940L330 950L200 964L40 950L24 820L56 690L24 600z"/></g>' +
    '<path d="M650 350L800 330V600L690 590L640 520z" fill="#4a5a31" stroke="#2f3a1d" stroke-width="5"/>' +
    '<path d="M590 564L480 556L372 572L480 584L598 590z" fill="#3a3020" stroke="#2a2617" stroke-width="3"/>' +
    roads(
      [
        "M690 456H430V650",
        "M512 456V400",
        "M430 456L300 500",
        "M430 650V740L330 716L190 660L116 612",
        "M430 740L664 736",
        "M430 740L500 860L560 916",
        "M250 684L262 800L276 900",
        "M276 906H90",
        "M116 612L130 500L176 440V330L330 330",
        "M176 330L110 350",
        "M176 330L210 230L330 180",
        "M210 230L92 208",
        "M210 230L176 140L100 94",
        "M330 180L440 160L526 124",
      ],
      18,
    ) +
    plank("M656 456H572") +
    plank("M430 550V598") +
    plank("M176 436V368") +
    plank("M232 906H122") +
    '<path d="M548 904L606 960" stroke="#2a2617" stroke-width="32"/><path d="M548 904L606 960" stroke="#b5ada0" stroke-width="24"/><path d="M548 904L606 960" stroke="#6f695f" stroke-width="24" stroke-dasharray="3 12"/>' +
    all(peak, [
      [270, 300, 26],
      [350, 420, 34],
      [130, 740, 30],
    ]) +
    all(shrub, [
      [470, 510],
      [200, 590],
      [560, 830],
      [440, 900],
      [470, 80],
      [60, 480],
    ]) +
    cave(290, 142) +
    cave(362, 344) +
    '<path d="M62 356V304l-7-6v-16h10v8h9v-8h12v8h9v-8h10v16l-7 6v52z" fill="#b9c3cc" stroke="#2a2617" stroke-width="2.5"/><path d="M73 356v-14q7-9 14 0v14z" fill="#3a3020"/>' +
    '<g stroke="#2a2617" stroke-width="2.5"><path d="M670 470V420h14v10h12v-10h14v10h12v-10h14v50z" fill="#cdbca8"/><path d="M694 470v-20q9-12 18 0v20z" fill="#4a2a1a"/></g>' +
    house(430, 668, 74, "#a3673f") +
    house(74, 610, 66, "#3f7fc0") +
    '<g transform="translate(20 -10)"><circle cx="352" cy="826" r="34" fill="#8a7444" stroke="#5e4d2a" stroke-width="3"/><path d="M352 826q8-10 14 2t-12 16-24-14 20-26 32 14" fill="none" stroke="#5e4d2a" stroke-width="4"/></g>' +
    '<path d="M126 832V796h12l22-26 22 26h12v36z" fill="#6d5a94" stroke="#2a2617" stroke-width="2.5"/><path d="M151 832v-16q9-12 18 0v16z" fill="#2a2617"/>' +
    '<path d="M560 652v-22" stroke="#33481f" stroke-width="6"/><g fill="#a5444a" stroke="#2a0810" stroke-width="2"><circle cx="548" cy="622" r="9"/><circle cx="572" cy="622" r="9"/><circle cx="560" cy="610" r="9"/></g><circle cx="560" cy="622" r="7" fill="#ffd45e"/>',
  side: [
    [[512, 456], [512, 416]],
    [[430, 456], [320, 492]],
    [[430, 740], [634, 736]],
    [[250, 684], [262, 800], [272, 876]],
    [[250, 906], [106, 906]],
    [[118, 606], [130, 500], [176, 440], [176, 330], [210, 230], [312, 188]],
    [[176, 330], [300, 330]],
    [[176, 330], [112, 349]],
    [[210, 230], [110, 211]],
    [[210, 230], [176, 140], [120, 104]],
    [[364, 174], [440, 160], [502, 134]],
  ],
  all: [
    [[668, 456], [430, 456], [430, 604]],
    [[430, 680], [430, 740], [330, 716], [190, 660], [122, 616]],
    [[430, 740], [500, 860], [560, 916], [604, 958]],
  ],
  lab: {
    0: [544, 370, "start", ["Antidote", "Herb x2"]],
    1: [292, 554, "middle", ["Warrior", "of Light"]],
    2: [664, 782, "middle", ["Floral Arc"]],
    3: [78, 956, "middle", ["Ether x2"]],
    4: [276, 956, "middle", ["Potion x3"]],
    5: [372, 116, "start", ["Tablet", "Shard"]],
    6: [82, 258, "middle", ["Cloud"]],
    7: [130, 66, "start", ["Water", "Scroll x2"]],
    8: [530, 172, "middle", ["Mist Ether"]],
  },
  mark: [
    [392, 306, 10, 412, 334, "start", "Marauder"],
    [400, 790, 11, 372, 874, "middle", "Antlion"],
  ],
  sub: [
    [700, 500, "Grandshelt"],
    [610, 436, "Rope bridge"],
    [384, 662, "Kol", "end"],
    [560, 676, "Poison Flora"],
    [68, 636, "Grandport"],
    [84, 380, "Siren's Tower"],
    [160, 856, "Oblivion Palace"],
    [312, 226, "Cavern of Swords", "start"],
    [545, 954, "To Felicitas", "end"],
  ],
};
}
{
const bird = (x, y) =>
  `<path d="M${x - 5} ${y + 8}v12M${x + 5} ${y + 8}v12" stroke="#8a4b14" stroke-width="3"/><path d="M${x - 20} ${y - 6}q10 6 16 0l6-16q3-8 11-6 7 2 5 9l-4 16q-2 14-14 14-16 0-20-17z" fill="#f3cb62" stroke="#2a2617" stroke-width="2.5" stroke-linejoin="round"/><path d="M${x + 18} ${y - 24}l10 5-11 3z" fill="#d9772b" stroke="#2a2617" stroke-width="1.5"/><circle cx="${x + 12}" cy="${y - 22}" r="2" fill="#161616"/>`;
const person = (x, y, c) => `<g transform="translate(${x} ${y})scale(1.3)">${man(0, 0, c)}</g>`;
L.kol = [
  ["Tent", 432, 524, "kol", "c"],
  ["Antidote Herb x3", 120, 272, "kol", "c"],
  ["Tablet Shard", 120, 652, "kol", "t"],
];
S.kol = {
  list: "kol",
  v: [0, 0, 760, 720],
  z: 1.3,
  bz: 1.1,
  o: [2, 3, 4],
  base: () =>
    '<rect x="-50" y="-50" width="900" height="900" fill="#7d6c45"/>' +
    [
      [84, 290, 720, 56, "p"],
      [84, 290, 72, 300, "p"],
      [84, 502, 586, 88, "p"],
      [314, 320, 56, 240, "p"],
      [92, 570, 56, 70, "p"],
    ]
      .map(flat)
      .join("") +
    '<path d="M100 640Q150 604 240 612T362 650Q372 700 270 706T120 700Q84 676 100 640z" fill="#3d6d86" stroke="#2a2617" stroke-width="3"/><path d="M250 632h40M296 690h36" stroke="#7fb0c4" stroke-width="3" stroke-linecap="round"/>' +
    '<path d="M62 690l6-24 18-8 14 16 2 20z" fill="#8d8272" stroke="#2a2617" stroke-width="2.5"/><path d="M54 650l8-18 16 2 8 18z" fill="#8d8272" stroke="#2a2617" stroke-width="2.5"/>' +
    house(400, 280, 130, "#3f7fc0") +
    house(120, 246, 110, "#9a5a3a") +
    house(432, 496, 96, "#9a5a3a") +
    house(576, 496, 150, "#a3673f") +
    '<path d="M560 496v-34h32v34z" fill="#4a2a1a" stroke="#2a2617" stroke-width="2.5"/>' +
    bird(690, 440) +
    bird(704, 494) +
    all(tree, [
      [250, 90],
      [300, 60],
      [40, 100],
      [620, 90],
      [690, 130],
      [640, 230],
      [250, 230],
      [230, 420],
      [40, 440],
      [470, 680],
      [720, 670],
    ]) +
    person(200, 534, "#8a5f8f") +
    person(612, 562, "#c98a3a"),
  side: [
    [
      [342, 318],
      [342, 528],
      [398, 528],
    ],
    [
      [120, 318],
      [120, 300],
    ],
    [
      [120, 566],
      [120, 618],
    ],
  ],
  all: [
    [
      [742, 318],
      [120, 318],
      [120, 566],
      [586, 566],
    ],
  ],
  lab: {
    0: [472, 536, "start", ["Tent"]],
    1: [120, 132, "middle", ["Antidote", "Herb x3"]],
    2: [162, 666, "start", ["Tablet Shard"]],
  },
  mark: [
    [482, 252, 1, 506, 261, "start", "Inn"],
    [220, 514, 5, 244, 536, "start", "Scott"],
    [634, 542, 6, 612, 624, "middle", "Stablehand"],
  ],
  sub: [
    [742, 280, "Start", "end"],
    [576, 412, "Chocobo stable"],
    [506, 286, "sleep here first", "start"],
  ],
};
}
{
L.port = [
  ["Tablet Shard (big tree)", 282, 236, "port", "t"],
  ["Smoke Bomb x2", 262, 84, "port", "c"],
  ["Lightning Scroll I x2", 530, 478, "port", "c"],
  ["Tablet Shard (south pier)", 318, 640, "port", "t"],
];
S.port = {
  list: "port",
  v: [0, 0, 800, 760],
  z: 1.3,
  bz: 1.1,
  base: () =>
    '<rect x="-50" y="-50" width="900" height="900" fill="#4a5a31"/><path d="M-50 574Q200 560 420 572T850 566V850H-50z" fill="#3d6d86"/><rect x="566" y="-50" width="66" height="640" fill="#3d6d86"/><path d="M584 60h30M584 200h30M584 410h30M60 610h70M120 700h60M700 610h50" stroke="#7fb0c4" stroke-width="3" stroke-linecap="round"/>' +
    slab([412, 218, 40, 104, "s"]) +
    [
      [620, 316, 230, 40, "p"],
      [700, 230, 40, 100, "p"],
      [40, 316, 520, 40, "p"],
      [548, 318, 102, 36, "w"],
      [396, 186, 150, 36, "p"],
      [262, 246, 40, 80, "p"],
      [122, 70, 38, 260, "p"],
      [122, 70, 160, 34, "p"],
      [122, 174, 140, 34, "p"],
      [56, 340, 38, 90, "p"],
      [432, 340, 40, 250, "p"],
      [460, 462, 90, 34, "p"],
      [280, 624, 330, 46, "w"],
      [432, 566, 40, 80, "w"],
    ]
      .map(flat)
      .join("") +
    '<rect x="337" y="262" width="8" height="26" fill="#5a3a1e"/><circle cx="341" cy="240" r="30" fill="#33481f"/><circle cx="334" cy="232" r="19" fill="#4a6a2c"/>' +
    all(tree, [
      [40, 60],
      [180, 420],
      [250, 500],
      [90, 520],
      [350, 440],
      [690, 100],
      [760, 160],
      [690, 440],
      [770, 520],
    ]) +
    house(222, 184, 88, "#9a5a3a") +
    house(498, 192, 100, "#3f7fc0") +
    [
      [362, 634],
      [384, 634],
      [373, 654],
    ]
      .map(
        ([x, y]) =>
          `<rect x="${x - 9}" y="${y - 12}" width="18" height="24" rx="5" fill="#8a4520" stroke="#2c1508" stroke-width="2.5"/><path d="M${x - 9} ${y - 4}h18M${x - 9} ${y + 4}h18" stroke="#2c1508" stroke-width="2"/>`,
      )
      .join("") +
    '<path d="M624 652H780L758 706H650z" fill="#8a4520" stroke="#2c1508" stroke-width="3"/><path d="M702 652V560" stroke="#2c1508" stroke-width="6"/><path d="M708 566Q764 600 708 640z" fill="#efe6d0" stroke="#2a2617" stroke-width="2.5"/>' +
    man(141, 160, "#5f8fb0") +
    man(75, 410, "#6d5a94") +
    man(720, 250, "#c98b3a") +
    man(592, 642, "#a5444a"),
  side: [
    [
      [452, 336],
      [282, 336],
      [282, 270],
    ],
    [
      [282, 336],
      [141, 336],
      [141, 182],
    ],
    [
      [141, 140],
      [141, 87],
      [230, 87],
    ],
    [
      [141, 336],
      [75, 336],
      [75, 388],
    ],
    [
      [452, 479],
      [498, 479],
    ],
    [
      [452, 647],
      [402, 647],
    ],
    [
      [720, 336],
      [720, 272],
    ],
  ],
  all: [
    [
      [796, 336],
      [452, 336],
      [452, 647],
      [570, 647],
    ],
  ],
  lab: {
    0: [248, 236, "end", ["Tablet", "Shard"]],
    1: [304, 88, "start", ["Smoke", "Bomb x2"]],
    2: [570, 478, "start", ["Lightning", "Scroll x2"]],
    3: [310, 706, "middle", ["Tablet Shard"]],
  },
  mark: [
    [159, 142, 5, 118, 168, "end", "Soldier"],
    [94, 390, 6, 112, 420, "start", "Zile"],
    [738, 230, 7, 720, 200, "middle", "Coachman"],
    [610, 622, 8, 560, 706, "middle", "Captain"],
  ],
  sub: [
    [498, 106, "Shops"],
    [788, 386, "Entrance", "end"],
    [702, 740, "Ship"],
  ],
};
}
{
L.island = [
  ["Ice Scroll I x2", 660, 116, "island", "s"],
  ["Tent", 214, 446, "island", "s"],
  ["Knife of Poison x2", 100, 290, "island", "s"],
  ["Terra", 92, 740, "island", "v"],
  ["Ether", 664, 726, "island", "s"],
];
const glint = (x, y) =>
    `<path d="M${x} ${y - 13}l3 10 10 3-10 3-3 10-3-10-10-3 10-3z" fill="#7fe0c8" stroke="#12384f" stroke-width="2"/>`,
  crystal = (x, y, s) =>
    `<path d="M${x - s} ${y}L${x - s * 0.7} ${y - s * 0.9}L${x - s * 0.3} ${y - s * 0.5}L${x} ${y - s * 1.5}L${x + s * 0.4} ${y - s * 0.6}L${x + s * 0.7} ${y - s}L${x + s} ${y}z" fill="#8fb7c9" stroke="#24434f" stroke-width="2.5" stroke-linejoin="round"/><path d="M${x} ${y - s * 1.5}L${x + s * 0.4} ${y - s * 0.6}L${x + s * 0.3} ${y}H${x}z" fill="#5c8597"/>`;
S.island = {
  list: "island",
  v: [0, 0, 760, 860],
  z: 1.25,
  base: () =>
    '<rect x="-50" y="-50" width="860" height="960" fill="#3d6d86"/>' +
    '<path d="M130 130L280 70L470 90L610 50L720 80L730 200L690 330L736 480L730 650L716 780L560 812L380 790L230 816L50 810L30 660L60 500L30 330L50 220z" fill="#cbb988" stroke="#6f5f38" stroke-width="5" stroke-linejoin="round"/>' +
    '<path d="M150 156L290 100L470 120L590 110L640 190L650 330L696 480L690 640L620 690L420 690L240 690L130 700L80 640L100 500L70 340L90 240z" fill="#4a5a31"/>' +
    roads(
      [
        "M80 70L190 160L330 220L400 320V440H300V660L330 740H520V600H650",
        "M350 236L500 190L650 122",
        "M300 440H220",
        "M214 446L140 380L104 300",
        "M300 660L190 700L100 740",
        "M520 740L650 728",
      ],
      18,
    ) +
    '<path d="M40 36L136 116" stroke="#2a2617" stroke-width="32"/><path d="M40 36L136 116" stroke="#b5ada0" stroke-width="24"/><path d="M40 36L136 116" stroke="#6f695f" stroke-width="24" stroke-dasharray="3 12"/>' +
    '<path d="M350 400V486" stroke="#3d6d86" stroke-width="24"/><ellipse cx="350" cy="496" rx="34" ry="18" fill="#3d6d86"/><path d="M350 404v22M343 456v26M357 456v26" stroke="#d5e8f0" stroke-width="3"/>' +
    '<path d="M330 440H372" stroke="#2a2617" stroke-width="30"/><path d="M330 440H372" stroke="#b5ada0" stroke-width="22"/>' +
    all(peak, [
      [246, 398, 34],
      [214, 560, 38],
      [160, 230, 32],
    ]) +
    all(crystal, [
      [468, 660, 30],
      [578, 690, 28],
      [446, 590, 26],
      [600, 470, 26],
    ]) +
    all(tree, [
      [270, 160],
      [420, 160],
      [610, 320],
      [520, 380],
      [640, 400],
      [120, 440],
      [120, 600],
      [600, 790],
      [610, 706],
      [704, 700],
      [560, 420],
    ]) +
    house(400, 330, 66, "#9a5a3a") +
    house(450, 344, 60, "#3f7fc0") +
    '<g stroke="#2a2617" stroke-width="2.5"><path d="M644 612V566h16v-14h44v14h16v46z" fill="#8d8272"/><path d="M670 612v-24q12-14 24 0v24z" fill="#161616"/></g>' +
    '<path d="M280 676v-26M268 650h24v-11h-24z" fill="#a5713f" stroke="#2a2617" stroke-width="3"/>' +
    man(320, 200, "#5d8a3a") + man(344, 206, "#5d8a3a") + man(368, 214, "#5d8a3a") +
    glint(580, 226) + glint(190, 620) + glint(580, 560),
  side: [
    [[350, 236], [500, 190], [634, 128]],
    [[300, 440], [242, 440]],
    [[196, 430], [140, 380], [112, 318]],
    [[300, 660], [190, 700], [120, 730]],
    [[520, 740], [634, 728]],
  ],
  all: [
    [[80, 70], [190, 160], [330, 220], [360, 263]],
    [[400, 352], [400, 440], [300, 440], [300, 660], [330, 740], [520, 740], [520, 600], [640, 600]],
  ],
  lab: {
    0: [650, 74, "middle", ["Ice Scroll x2"]],
    1: [214, 494, "middle", ["Tent"]],
    2: [130, 288, "start", ["Knife of", "Poison x2"]],
    3: [92, 794, "middle", ["Terra"]],
    4: [664, 776, "middle", ["Ether"]],
  },
  mark: [[718, 556, 6, 654, 640, "middle", "Kolobos Ruins"]],
  sub: [
    [150, 70, "To the desert", "start"],
    [340, 180, "3 Goblins", "start"],
    [422, 372, "Felicitas", "start"],
    [580, 260, "sample"],
    [190, 654, "sample"],
    [580, 536, "sample"],
  ],
};
}
{
L.feli = [
  ["Tablet Shard (item shop)", 522, 296, "feli", "t"],
  ["Smoke Bomb x2", 152, 412, "feli", "c"],
  ["Tablet Shard (north-west)", 62, 150, "feli", "t"],
  ["Tent", 306, 150, "feli", "c"],
  ["Ice Scroll I x2", 748, 604, "feli", "c"],
  ["Unicorn Horn x2", 728, 512, "feli", "c"],
];
S.feli = {
  list: "feli",
  v: [0, 30, 800, 770],
  z: 1.3,
  bz: 1.1,
  o: [2, 3, 4, 5, 6, 7],
  base: () =>
    '<rect x="-50" y="-50" width="900" height="950" fill="#4a5a31"/><path d="M-50 262H330Q366 262 366 226V-50" fill="none" stroke="#3d6d86" stroke-width="44"/><path d="M40 262h50M150 270h40M366 90v40" stroke="#7fb0c4" stroke-width="3" stroke-linecap="round"/>' +
    '<rect x="-50" y="172" width="378" height="46" fill="#8b7a5e"/><path d="M-50 172H328V218" fill="none" stroke="#2a2617" stroke-width="3"/>' +
    '<rect x="586" y="542" width="264" height="42" fill="#8b7a5e"/><path d="M850 542H586V584" fill="none" stroke="#2a2617" stroke-width="3"/>' +
    [
      [30, 134, 298, 36, "p"],
      [210, 216, 34, 100, "w"],
      [130, 396, 214, 34, "p"],
      [210, 306, 34, 100, "p"],
      [310, 396, 34, 130, "p"],
      [56, 490, 270, 36, "p"],
      [310, 420, 220, 150, "p"],
      [400, 560, 40, 260, "p"],
      [330, 280, 226, 38, "p"],
      [400, 316, 40, 108, "w"],
      [400, 700, 300, 36, "p"],
      [630, 588, 36, 140, "p"],
      [630, 588, 146, 34, "p"],
      [600, 508, 180, 32, "p"],
    ]
      .map(flat)
      .join("") +
    all(tree, [
      [40, 330],
      [420, 110],
      [560, 130],
      [690, 190],
      [620, 260],
      [740, 310],
      [600, 400],
      [180, 620],
      [80, 640],
      [290, 720],
      [130, 740],
      [480, 660],
    ]) +
    `<g transform="translate(227 195)scale(1.7 1.25)">${ladder(0, 0)}</g><g transform="translate(648 564)scale(1.7 1.2)">${ladder(0, 0)}</g>` +
    house(420, 286, 116, "#3f7fc0") +
    house(226, 494, 104, "#9a5a3a") +
    house(62, 488, 88, "#8b4a3a") +
    house(560, 704, 104, "#9a5a3a") +
    house(728, 514, 104, "#a3673f") +
    man(350, 296, "#c98bb0"),
  side: [
    [
      [420, 300],
      [492, 300],
    ],
    [
      [420, 508],
      [327, 508],
      [327, 413],
      [184, 413],
    ],
    [
      [227, 413],
      [227, 152],
      [92, 152],
    ],
    [
      [227, 152],
      [276, 152],
    ],
    [
      [420, 718],
      [648, 718],
      [648, 605],
      [718, 605],
    ],
    [
      [648, 605],
      [648, 524],
      [698, 524],
    ],
    [
      [327, 508],
      [62, 508],
    ],
  ],
  all: [
    [
      [420, 796],
      [420, 300],
      [374, 300],
    ],
  ],
  lab: {
    0: [562, 300, "start", ["Tablet", "Shard"]],
    1: [146, 342, "middle", ["Smoke", "Bomb x2"]],
    2: [14, 92, "start", ["Tablet Shard"]],
    3: [272, 92, "middle", ["Tent"]],
    4: [726, 662, "middle", ["Ice Scroll", "x2"]],
    5: [694, 402, "middle", ["Unicorn", "Horn x2"]],
  },
  mark: [
    [364, 276, 1, 324, 308, "end", "Chloe"],
    [100, 428, 8, 62, 556, "middle", "Rolan"],
  ],
  sub: [
    [420, 204, "Items"],
    [226, 556, "Inn, Save"],
    [560, 768, "Weapons"],
    [382, 780, "Exit", "end"],
    [256, 202, "Ladder", "start"],
    [676, 571, "Ladder", "start"],
  ],
};
}
{
const tank = (x, y) =>
  `<rect x="${x - 11}" y="${y - 20}" width="22" height="36" rx="6" fill="#5fa86a" stroke="#1d3a22" stroke-width="2.5"/><path d="M${x - 5} ${y - 12}v20" stroke="#c4ecc0" stroke-width="3"/>`;
const column = (x, y, r) =>
  `<g transform="translate(${x} ${y})rotate(${r})" stroke="#2a2617" stroke-width="2.5"><rect x="-38" y="-9" width="76" height="18" fill="#e0d8c4"/><rect x="-46" y="-13" width="12" height="26" fill="#e0d8c4"/><path d="M-22-3H30M-22 3H30" stroke-width="1.5"/></g>`;
L.kolobos = [
  ["Knife of Poison x2", 48, 630, "kolobos", "c"],
  ["Tablet Shard", 428, 568, "kolobos", "t"],
  ["Prickly Straitjacket", 250, 896, "kolobos", "c"],
  ["Tablet Shard", 612, 512, "kolobos", "t"],
  ["Antidote Herb x3", 682, 668, "kolobos", "c"],
  ["Ether x2", 756, 208, "kolobos", "c"],
];
S.kolobos = {
  list: "kolobos",
  v: [0, 0, 800, 1060],
  z: 1.25,
  base: () =>
    [
      [160, 600, 180, 110, 2],
      [90, 612, 72, 34, "s"],
      [16, 600, 74, 62, 0],
      [175, 498, 40, 104, "s"],
      [155, 430, 80, 70, 1],
      [234, 440, 48, 50, "s"],
      [280, 350, 55, 140, 1],
      [80, 350, 202, 40, 1],
      [80, 218, 40, 134, "s"],
      [60, 110, 190, 110, 2],
      [248, 170, 157, 40, 1],
      [365, 208, 40, 294, "s"],
      [345, 500, 112, 94, 1],
      [560, 485, 86, 106, 1],
      [644, 550, 26, 38, "s"],
      [668, 170, 40, 420, 1],
      [614, 589, 34, 54, "s"],
      [600, 640, 112, 54, 0],
      [706, 182, 84, 52, 1],
      [598, 187, 72, 40, "s"],
      [450, 170, 150, 74, 2],
      [508, 134, 34, 38, 2],
      [440, 24, 170, 112, 2],
      [200, 850, 410, 170, 0],
    ]
      .map(slab)
      .join("") +
    '<g fill="#8f9498" stroke="#2a2617" stroke-width="2.5"><path d="M455 520h34l8 10-10 8 8 12h-40z"/><path d="M562 520h-30l-8 9 9 9-9 12h38z"/></g>' +
    `<path d="M508 552V905" stroke="${RED}" stroke-width="7" stroke-dasharray="12 9"/><path d="M582 850V600" stroke="${RED}" stroke-width="7" stroke-dasharray="12 9"/>` +
    ladder(582, 846) +
    ladder(582, 598) +
    column(172, 142, -12) +
    column(610, 543, 0) +
    tank(364, 572) +
    tank(392, 572) +
    save(306, 662) +
    save(476, 212) +
    beast(500, 76),
  side: [
    [[195, 628], [76, 628]],
    [[385, 536], [428, 536], [428, 546]],
    [[508, 935], [250, 935], [250, 918]],
    [[631, 572], [631, 668], [658, 668]],
    [[688, 208], [732, 208]],
  ],
  all: [
    [[240, 712], [240, 660], [195, 660], [195, 465], [308, 465], [308, 370], [100, 370], [100, 190], [385, 190], [385, 535], [478, 535]],
    [[508, 900], [508, 935], [582, 935], [582, 866]],
    [[582, 582], [582, 570], [688, 570], [688, 208], [525, 208], [525, 110]],
  ],
  lab: {
    0: [16, 702, "start", ["Knife of", "Poison x2"]],
    1: [400, 632, "middle", ["Tablet Shard"]],
    2: [186, 892, "end", ["Prickly", "Straitjacket"]],
    3: [608, 436, "middle", ["Tablet", "Shard"]],
    4: [660, 732, "middle", ["Antidote", "Herb x3"]],
    5: [790, 156, "end", ["Ether x2"]],
  },
  mark: [[546, 62, 7, 626, 74, "start", "The Hunger"]],
  sub: [
    [240, 742, "Start"],
    [350, 669, "Save", "start"],
    [350, 698, "Fight", "start"],
    [320, 160, "Fight"],
    [476, 274, "Save"],
    [486, 480, "Bridge breaks"],
    [408, 990, "Fight"],
    [410, 838, "Basement"],
    [596, 800, "Ladder", "start"],
  ],
};
}
{
const curve = (d) =>
  `<path d="${d}" fill="none" stroke="#0c0c0c" stroke-width="46" transform="translate(0 7)"/><path d="${d}" fill="none" stroke="#b7a473" stroke-width="42"/><path d="${d}" fill="none" stroke="#6e6345" stroke-width="42" stroke-dasharray="4 8"/>`;
const lift = (x, y) =>
  `<rect x="${x - 17}" y="${y - 13}" width="34" height="26" rx="4" fill="#5d7f94" stroke="#1c2a33" stroke-width="3"/>`;
const pillar = (x, y) =>
  `<rect x="${x - 7}" y="${y - 18}" width="14" height="36" fill="#e0d8c4" stroke="#2a2617" stroke-width="2.5"/>` + fire(x, y - 20, 0.5);
L.siren = [
  ["Ether", 400, 884, "siren", "c"],
  ["Tablet Shard", 556, 884, "siren", "t"],
  ["Echo Herb x2", 124, 740, "siren", "c"],
  ["Citrine Pot", 48, 740, "siren", "g", 1],
  ["Ether x2", 562, 510, "siren", "c"],
  ["Monk's Prayer Beads", 758, 724, "siren", "c"],
  ["Tablet Shard", 764, 556, "siren", "t"],
  ["Tablet Shard", 330, 306, "siren", "t"],
  ["Magicite Shard", 54, 226, "siren", "c"],
  ["Sakura-Fubuki", 672, 138, "siren", "c"],
];
S.siren = {
  list: "siren",
  v: [0, 0, 800, 1165],
  z: 1.25,
  o: [1, 2, 3, 4, 5, 6, 7, 9, 10, 11],
  base: () =>
    curve("M338 992Q276 960 276 890") +
    curve("M462 992Q524 960 524 890") +
    [
      [380, 1040, 40, 40, 2],
      [335, 1076, 130, 70, 2],
      [240, 860, 350, 50, 1],
      [256, 768, 40, 94, "s"],
      [250, 700, 98, 70, 1],
      [214, 714, 38, 44, "s"],
      [14, 690, 202, 86, 1],
      [130, 500, 110, 76, 1],
      [238, 530, 294, 38, 1],
      [530, 480, 110, 100, 2],
      [592, 578, 36, 114, "s"],
      [584, 690, 206, 66, 1],
      [672, 588, 36, 104, "s"],
      [668, 520, 44, 70, 1],
      [710, 538, 82, 40, 1],
      [670, 368, 40, 154, 1],
      [610, 290, 172, 80, 2],
      [736, 244, 40, 48, "s"],
      [90, 205, 692, 41, 1],
      [18, 196, 74, 60, 0],
      [310, 244, 40, 32, "s"],
      [284, 274, 92, 58, 0],
      [140, 143, 40, 64, "s"],
      [130, 92, 430, 54, 2],
      [330, 12, 140, 82, 2],
      [612, 112, 104, 52, 0],
    ]
      .map(slab)
      .join("") +
    '<circle cx="400" cy="985" r="80" fill="#0c0c0c"/><circle cx="400" cy="976" r="80" fill="#cbb988"/><circle cx="400" cy="976" r="80" fill="url(#tile)"/><circle cx="400" cy="970" r="27" fill="#4d8fb0" stroke="#6e6345" stroke-width="7"/><circle cx="400" cy="970" r="8" fill="#d9eef7"/>' +
    '<rect x="306" y="706" width="34" height="30" fill="#8d8272" stroke="#2a2617" stroke-width="2.5"/>' +
    '<path d="M40 196v-20q14-16 28 0v20z" fill="#9fc6dc" stroke="#2a2617" stroke-width="3"/>' +
    '<path d="M378 80V16h44v64q-22 12-44 0z" fill="#7fe08a" fill-opacity=".75"/><path d="M392 82V16h16v66z" fill="#e6ffe4" fill-opacity=".8"/>' +
    `<path d="M185 690V566" stroke="${RED}" stroke-width="7" stroke-dasharray="12 9"/><path d="M550 130L642 140" stroke="${BLUE}" stroke-width="6" stroke-dasharray="10 8"/>` +
    lift(185, 704) +
    lift(185, 550) +
    lift(532, 128) +
    pillar(630, 322) +
    pillar(716, 322) +
    man(673, 312, "#a5444a") +
    fire(508, 874, 0.7) +
    save(357, 1112) +
    save(206, 107),
  side: [
    [[276, 885], [374, 885]],
    [[426, 885], [530, 885]],
    [[185, 740], [150, 740]],
    [[98, 740], [70, 740]],
    [[690, 724], [732, 724]],
    [[690, 556], [742, 556]],
    [[330, 226], [330, 280]],
    [[160, 226], [82, 226]],
    [[400, 131], [512, 131]],
  ],
  all: [
    [[400, 1146], [400, 1040], [345, 1000], [292, 952], [276, 900], [276, 740], [185, 740], [185, 718]],
    [[185, 550], [610, 550], [610, 724], [690, 724], [690, 346], [756, 346], [756, 226], [160, 226], [160, 131], [400, 131], [400, 84]],
  ],
  lab: {
    0: [400, 838, "middle", ["Ether"]],
    1: [600, 880, "start", ["Tablet", "Shard"]],
    2: [166, 812, "middle", ["Echo", "Herb x2"]],
    3: [54, 812, "middle", ["Citrine", "Pot !"]],
    4: [562, 462, "middle", ["Ether x2"]],
    5: [742, 792, "middle", ["Monk's", "Beads"]],
    6: [754, 612, "middle", ["Tablet", "Shard"]],
    7: [274, 298, "end", ["Tablet", "Shard"]],
    8: [16, 290, "start", ["Magicite", "Shard"]],
    9: [664, 86, "middle", ["Sakura-Fubuki"]],
  },
  mark: [
    [694, 306, 8, 598, 330, "end", "Gilgamesh"],
    [440, 40, 12, 484, 44, "start", "Siren"],
  ],
  sub: [
    [478, 1134, "Start", "start"],
    [326, 1120, "Save", "end"],
    [598, 358, "Genji Gloves", "end"],
    [206, 74, "Save"],
    [532, 176, "Lift"],
    [202, 640, "Lift", "start"],
    [380, 514, "3rd floor"],
    [362, 742, "2nd floor", "start"],
  ],
};
}
