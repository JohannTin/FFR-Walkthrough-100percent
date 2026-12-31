// Chapter 5 maps, in guide order. L holds the pickups and S holds the drawings.

{
L.airship = [
  ["Camille", 640, 1062, "airship", "v"],
  ["Wilhelm", 592, 985, "airship", "v"],
  ["Rose Circlet", 652, 915, "airship", "g"],
  ["Phoenix Pinion x2", 712, 1114, "airship", "s"],
  ["Mist X-Potion", 560, 1112, "airship", "s"],
  ["Ancient Accessory", 420, 1080, "airship", "c"],
  ["Nichol's Duty: Enchanted Ring and Leviathan", 332, 842, "airship", "g"],
  ["Mist Turbo Ether", 446, 888, "airship", "s"],
  ["Ring of Retaliation", 474, 798, "airship", "s"],
  ["Fuma Shuriken x3", 470, 718, "airship", "s"],
  ["Barrier Bane", 322, 656, "airship", "s"],
  ["Zephyr Cloak", 430, 566, "airship", "s"],
  ["Knife of Paralysis x5", 420, 368, "airship", "s"],
  ["Power Stone", 640, 500, "airship", "s"],
  ["Clive", 716, 512, "airship", "v"],
  ["Mist Hi-Potion x2", 736, 382, "airship", "s"],
  ["Aileen", 690, 162, "airship", "v"],
  ["Chocobo Nitro", 590, 162, "airship", "g"],
  ["Magicite Shard", 470, 172, "airship", "s"],
  ["Ancient Bow", 312, 92, "airship", "g"],
  ["Anti-Magic Studs", 80, 664, "airship", "s"],
];
const land = (d, c) => `<path d="${d}" fill="${c}" stroke="#2f3a1d" stroke-width="5" stroke-linejoin="round"/>`,
  cave = (x, y, s = 34) =>
    peak(x, y, s) + `<path d="M${x - 11} ${y}v-11q11-15 22 0v11z" fill="#161616" stroke="#2a2617" stroke-width="2.5"/>`,
  city = (x, y, c) =>
    `<g stroke="#2a2617" stroke-width="2.5"><path d="M${x - 30} ${y}v-34h10v8h9v-22h22v22h9v-8h10v34z" fill="${c}"/><path d="M${x - 8} ${y}v-13q8-10 16 0v13z" fill="#3a2a1a"/></g>`,
  swirl = (x, y, a, b) =>
    `<ellipse cx="${x}" cy="${y}" rx="34" ry="21" fill="${a}"/><path d="M${x - 24} ${y}q4-15 24-15t24 13-22 13-14-12 14-6" fill="none" stroke="${b}" stroke-width="4" stroke-linecap="round"/>`,
  ship = (x, y) =>
    `<g transform="translate(${x} ${y})" stroke="#1c2226" stroke-width="2.5" stroke-linejoin="round"><path d="M-20-12V-30M18-12V-30"/><ellipse cx="-20" cy="-31" rx="17" ry="4" fill="#e0d8c4"/><ellipse cx="18" cy="-31" rx="17" ry="4" fill="#e0d8c4"/><path d="M-42-12H34L46-18Q42 10 14 12H-22Q-38 10-42-12z" fill="#c9c2b2"/><path d="M-39-2H42Q34 11 14 12H-22Q-35 11-39-2z" fill="#8a4a3a"/></g>`;
S.airship = {
  list: "airship",
  v: [0, 0, 800, 1200],
  z: 1.1,
  o: [1, 2, 3, 5, 6, 7, 8, 9, 10, 11, 12, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23],
  base: () =>
    '<rect x="-50" y="-50" width="900" height="1300" fill="#3d6d86"/>' +
    '<path d="M250 230h46M30 250h40M620 262h50M240 470h40M590 660h50M150 780h50M40 860h46M170 960h50M30 1130h40M330 1000h36M640 640h40" stroke="#7fb0c4" stroke-width="3" stroke-linecap="round"/>' +
    // Gronoa behind its rock walls
    land("M24 40L90 18L180 26L236 60L228 140L180 186L90 190L26 150z", "#6d6656") +
    all(peak, [[56, 90, 28], [104, 74, 30], [156, 76, 30], [204, 96, 28]]) +
    // Dirnado
    land("M426 160L440 60L520 26L640 20L760 50L786 130L760 206L660 226L560 212L500 206L436 200z", "#5f7a3c") +
    all(peak, [[716, 86, 26], [750, 98, 22]]) +
    // Grandshelt with the desert in the west
    land("M340 400L380 330L450 318L540 334L620 310L740 322L786 400L782 540L730 596L600 592L540 560L470 592L396 590L352 520z", "#5f7a3c") +
    '<path d="M346 402L384 336L450 324L530 340L524 440L540 552L470 586L400 584L358 518z" fill="#a58f5c"/><path d="M400 584L470 586L500 572L480 562L404 564z" fill="#d8c48f"/>' +
    land("M486 640L516 612L580 612L604 646L572 676L506 672z", "#5f7a3c") +
    // Pharm
    land("M22 380L70 316L150 322L190 390L186 500L130 556L60 540L20 470z", "#5a6f45") +
    land("M46 676L70 646L108 652L118 684L80 698z", "#5a6f45") +
    // Olderion
    land("M246 760L300 700L400 706L480 690L520 740L524 830L496 900L430 926L330 912L262 870z", "#4a5a31") +
    '<ellipse cx="390" cy="752" rx="44" ry="20" fill="#3d6d86" stroke="#2f3a1d" stroke-width="4"/>' +
    '<ellipse cx="376" cy="844" rx="46" ry="24" fill="#3d6d86" stroke="#2f3a1d" stroke-width="3"/>' +
    land("M290 668L312 640L346 644L354 672L322 682z", "#4a5a31") +
    land("M404 664L420 640L454 640L464 664L434 676z", "#4a5a31") +
    '<g stroke="#2a2617" stroke-width="2.5"><path d="M352 856v-22h10v-12h28v12h12v22q-24 12-50 0z" fill="#e4e2d6"/><path d="M362 822q14-22 28 0z" fill="#3f8fc0"/></g>' +
    // Zoldaad
    land("M660 790L716 752L780 790L790 900L786 1050L756 1130L660 1138L560 1138L500 1090L484 1010L506 940L590 890L650 860z", "#76684a") +
    '<path d="M520 1106L560 1132L660 1132L752 1124L766 1094L680 1106L580 1100z" fill="#cbb988"/>' +
    // Quarry Cave island, Chamber of Arms island, Mysidia
    land("M380 1096L396 1062L444 1060L462 1094L424 1110z", "#8b7a5e") +
    land("M262 118L280 60L336 56L360 110L318 126z", "#5f7a3c") +
    land("M110 1120L150 1076L230 1066L300 1090L314 1136L250 1176L150 1172z", "#7d9460") +
    all(peak, [[292, 104, 24], [396, 1088, 18], [492, 758, 22], [450, 790, 20], [640, 870, 20], [150, 1160, 22]]) +
    all(tree, [[540, 80], [500, 100], [680, 60], [760, 480], [770, 440], [670, 380], [490, 850], [290, 800], [300, 880], [512, 800], [60, 420], [150, 500], [140, 370], [200, 1160], [290, 1140]]) +
    swirl(480, 294, "#28505f", "#bfe0ee") +
    swirl(730, 884, "#7a2412", "#ffb04a") +
    city(550, 376, "#cdbca8") +
    city(532, 1010, "#b9a7a0") +
    city(100, 448, "#d9c9a6") +
    house(492, 520, 56, "#a3673f") +
    house(560, 660, 46, "#a5573a") +
    house(728, 830, 54, "#6b7780") +
    '<g stroke="#2a2617" stroke-width="2.5"><path d="M612 208v-26l14-10v10l14-10v10l14-10v36z" fill="#b9b2a2"/><path d="M626 208v-12h14v12z" fill="#39444a"/></g>' +
    cave(654, 578) +
    cave(434, 668, 20) +
    // smoking volcano
    '<path d="M744 966q-12-14 2-24t0-22" fill="none" stroke="#b7b0a6" stroke-width="7" stroke-linecap="round" opacity=".6"/>' +
    peak(746, 1010, 36) +
    fire(744, 972, 0.7) +
    '<g stroke="#12384f" stroke-width="2.5" stroke-linejoin="round"><path d="M250 520l12 24v52h-24v-52z" fill="#8fd6ff"/><path d="M250 520l4 24v52h8v-52z" fill="#e6f7ff"/><path d="M228 596l6-26 10 26zM256 596l10-22 8 22z" fill="#8fd6ff"/></g>' +
    ship(446, 1012),
  side: [
    [[556, 1004], [622, 1052]],
    [[556, 986], [572, 986]],
    [[602, 966], [634, 932]],
    [[668, 930], [718, 972]],
    [[738, 1026], [718, 1092]],
    [[690, 1114], [582, 1112]],
    [[540, 1106], [446, 1084]],
    [[404, 1058], [340, 868]],
    [[354, 852], [424, 884]],
    [[452, 868], [468, 822]],
    [[472, 776], [470, 740]],
    [[448, 712], [344, 662]],
    [[334, 636], [420, 612], [498, 628]],
    [[504, 618], [452, 578]],
    [[428, 544], [420, 392]],
    [[440, 376], [620, 490]],
    [[660, 504], [696, 510]],
    [[720, 488], [734, 406]],
    [[732, 358], [696, 188]],
    [[670, 162], [612, 162]],
    [[570, 164], [492, 170]],
    [[450, 164], [336, 102]],
    [[300, 116], [216, 330], [212, 560], [100, 652]],
  ],
  all: [[[404, 1010], [330, 1036], [262, 1104]]],
  lab: {
    0: [668, 1070, "start", ["Camille"]],
    1: [620, 994, "start", ["Wilhelm"]],
    2: [624, 906, "end", ["Rose", "Circlet"]],
    3: [712, 1166, "middle", ["Phoenix", "Pinion x2"]],
    4: [560, 1164, "middle", ["Mist", "X-Potion"]],
    5: [420, 1132, "middle", ["Ancient", "Accessory"]],
    6: [306, 836, "end", ["Nichol's", "Duty"]],
    7: [452, 940, "middle", ["Mist Turbo", "Ether"]],
    8: [504, 796, "start", ["Ring of", "Retaliation"]],
    9: [500, 712, "start", ["Fuma", "Shuriken x3"]],
    10: [286, 652, "end", ["Barrier", "Bane"]],
    11: [400, 562, "end", ["Zephyr", "Cloak"]],
    12: [404, 420, "middle", ["Knife of", "Paralysis x5"]],
    13: [612, 506, "end", ["Power", "Stone"]],
    14: [716, 564, "middle", ["Clive"]],
    15: [708, 412, "end", ["Mist", "Hi-Potion x2"]],
    16: [690, 134, "middle", ["Aileen"]],
    17: [590, 108, "middle", ["Chocobo", "Nitro"]],
    18: [470, 116, "middle", ["Magicite", "Shard"]],
    19: [312, 148, "middle", ["Ancient", "Bow"]],
    20: [80, 716, "middle", ["Anti-Magic", "Studs"]],
  },
  mark: [
    [766, 1008, 4, 784, 1048, "end", "Ifrit"],
    [514, 636, 13, 606, 652, "start", "Chloe"],
    [250, 1120, 24, 226, 1128, "end", "Mysidia"],
  ],
  sub: [
    [130, 128, "Gronoa"],
    [130, 156, "(Chapter 6)"],
    [610, 52, "Dirnado"],
    [676, 220, "Dilmagia", "start"],
    [480, 262, "Whirlpool Hollow"],
    [550, 402, "Grandshelt"],
    [492, 544, "Kol"],
    [552, 686, "Felicitas"],
    [654, 604, "Lost Cave"],
    [110, 352, "Pharm"],
    [100, 474, "Sian"],
    [250, 620, "Crystal Tower"],
    [390, 758, "Lake Dorr"],
    [380, 802, "Olderion"],
    [434, 638, "Malboro"],
    [728, 856, "Mozul"],
    [532, 1036, "Capital"],
    [446, 1046, "Start"],
  ],
};
}

{
L.sian = [
  ["Phoenix Pinion x3", 474, 548, "sian", "c"],
  ["Tablet Shard", 520, 654, "sian", "t"],
  ["Mist Hi-Potion x2", 88, 160, "sian", "c"],
  ["Mist Turbo Ether (outside the house)", 520, 290, "sian", "c"],
  ["Mist Turbo Ether (woman in the house)", 636, 268, "sian", "g"],
  ["Fuma Shuriken x2", 742, 128, "sian", "c"],
  ["Mist Turbo Ether (striped cat)", 716, 596, "sian", "g"],
];
// houses with a wide curved roof
const hall = (x, y, w, c, h = 46) =>
    `<g stroke="#2a2617" stroke-width="2.5" stroke-linejoin="round"><rect x="${x - w / 2 + 8}" y="${y - h}" width="${w - 16}" height="${h}" fill="#e6d3a6"/><path d="M${x - w / 2 + 22} ${y - h}v${h}M${x + w / 2 - 22} ${y - h}v${h}" stroke="#7a3b2a" stroke-width="5"/><path d="M${x - w / 2 - 12} ${y - h + 4}Q${x - w / 2 + 8} ${y - h - 6} ${x - w / 4} ${y - h - 36}H${x + w / 4}Q${x + w / 2 - 8} ${y - h - 6} ${x + w / 2 + 12} ${y - h + 4}z" fill="${c}"/><path d="M${x - w / 4 - 8} ${y - h - 36}h${w / 2 + 16}" stroke-width="6"/><rect x="${x - 10}" y="${y - 28}" width="20" height="28" fill="#6b4122"/></g>`,
  way = (a, w) =>
    `<g fill="none" stroke-linejoin="round" stroke-linecap="round">${[["#2f3a1d", w + 8], ["#cdbca8", w]].map(([c, s]) => a.map((d) => `<path d="${d}" stroke="${c}" stroke-width="${s}"/>`).join("")).join("")}</g>`,
  cat = (x, y) =>
    `<g transform="translate(${x} ${y})" stroke="#2a2617" stroke-width="2" stroke-linejoin="round"><path d="M12 10q14-2 10-18" fill="none" stroke-width="5"/><path d="M-11 13q-3-17 11-17t12 17z" fill="#d98a3a"/><path d="M-10-6l-1-13 7 5h8l7-5-1 13q-10 9-20 0z" fill="#d98a3a"/><path d="M-3 0v9M3 0v9" stroke="#6b3a14"/></g>`,
  lamp = (x, y) =>
    `<path d="M${x} ${y}v-30" stroke="#2a2617" stroke-width="4"/><rect x="${x - 7}" y="${y - 42}" width="14" height="16" rx="4" fill="#ffd45e" stroke="#2a2617" stroke-width="2"/>`,
  petals = (x, y) =>
    `<path d="M${x - 5} ${y + 34}q2-20-6-34M${x + 5} ${y + 34}q-1-20 8-32" fill="none" stroke="#5a3a1e" stroke-width="9"/><g fill="#e58fb4" stroke="#7a3558" stroke-width="2"><circle cx="${x - 24}" cy="${y - 4}" r="19"/><circle cx="${x + 24}" cy="${y - 2}" r="19"/><circle cx="${x}" cy="${y - 20}" r="24"/></g><g fill="#f7c3d8"><circle cx="${x - 28}" cy="${y - 9}" r="8"/><circle cx="${x + 18}" cy="${y - 8}" r="8"/><circle cx="${x - 6}" cy="${y - 27}" r="10"/></g><g fill="#f0a8c6"><circle cx="${x - 40}" cy="${y + 34}" r="3"/><circle cx="${x + 34}" cy="${y + 30}" r="3"/><circle cx="${x - 22}" cy="${y + 40}" r="3"/></g>`;
S.sian = {
  list: "sian",
  v: [0, 0, 800, 900],
  z: 1.25,
  bz: 1.1,
  base: () =>
    '<rect x="-50" y="-50" width="900" height="1000" fill="#6f8a4a"/>' +
    '<path d="M600 960V500Q600 390 700 380H860" fill="none" stroke="#2f3a1d" stroke-width="84"/><path d="M600 960V500Q600 390 700 380H860" fill="none" stroke="#3d6d86" stroke-width="74"/><path d="M588 860v-40M612 780v-44M590 480v-30M720 370h40M664 392h26" stroke="#7fb0c4" stroke-width="3" stroke-linecap="round"/>' +
    way(["M300 960V330", "M150 590H500", "M300 690H730", "M88 340H640", "M520 340V310", "M576 340V150H742", "M640 340V292", "M56 340V170H88", "M716 690V620"], 40) +
    '<path d="M556 690H644" stroke="#2a2617" stroke-width="58"/><path d="M556 690H644" stroke="#a5444a" stroke-width="50"/><path d="M556 690H644" stroke="#cf8a6a" stroke-width="38"/><path d="M556 690H644" stroke="#6b2a24" stroke-width="38" stroke-dasharray="3 10"/>' +
    '<path d="M654 630H790M654 630V610M688 630V610M744 630V610M780 630V610" stroke="#7a3b2a" stroke-width="5" fill="none"/>' +
    hall(140, 300, 120, "#4f6f8a") +
    hall(300, 292, 120, "#8a4a3a") +
    hall(640, 292, 120, "#4f6f8a") +
    hall(180, 562, 116, "#6d5a94") +
    hall(386, 562, 116, "#3f7f6c") +
    hall(714, 580, 150, "#8a4a3a", 70) +
    petals(520, 610) +
    cat(716, 600) +
    lamp(262, 760) +
    lamp(338, 760) +
    lamp(262, 460) +
    lamp(338, 460) +
    man(362, 318, "#5f8fb0") +
    all(tree, [[60, 700], [120, 760], [180, 700], [90, 850], [200, 840], [400, 780], [460, 840], [500, 780], [440, 440], [500, 430], [40, 480], [90, 450], [200, 120], [280, 160], [380, 130], [460, 170], [560, 110], [690, 800], [750, 850], [760, 760], [760, 280]]),
  side: [
    [[300, 590], [444, 590], [468, 572]],
    [[300, 340], [56, 340], [56, 184]],
    [[520, 340], [520, 314]],
    [[640, 340], [640, 300]],
    [[576, 340], [576, 150], [712, 150]],
    [[540, 690], [716, 690], [716, 630]],
  ],
  all: [
    [[300, 894], [300, 690], [496, 690]],
    [[300, 690], [300, 340], [620, 340]],
  ],
  lab: {
    0: [474, 475, "middle", ["Phoenix", "Pinion x3"]],
    1: [462, 740, "middle", ["Tablet Shard"]],
    2: [120, 128, "start", ["Mist", "Hi-Potion x2"]],
    3: [500, 220, "middle", ["Mist Turbo", "Ether"]],
    4: [690, 262, "start", ["Woman"]],
    5: [713, 184, "middle", ["Fuma", "Shuriken x2"]],
    6: [716, 750, "middle", ["Striped cat"]],
  },
  mark: [],
  sub: [
    [324, 880, "Start", "start"],
    [300, 210, "Inn"],
    [386, 476, "Items"],
    [180, 480, "Weapons"],
    [600, 740, "Bridge"],
  ],
};
}

{
L.mysidia = [
  ["Tablet Shard (Entrance Plaza)", 628, 968, "mysidia", "t"],
  ["Knife of Silence x3", 50, 800, "mysidia", "c"],
  ["Tablet Shard (Storefront)", 742, 706, "mysidia", "t"],
  ["Seraphim Bow", 675, 516, "mysidia", "c"],
  ["Tablet Shard (pool)", 478, 296, "mysidia", "t"],
  ["Healing Spring x2", 322, 136, "mysidia", "c"],
  ["Knight's Sword", 594, 398, "mysidia", "c"],
  ["Mog Tag: Mist X-Potion, Magicite, Magicite Cryst", 592, 706, "mysidia", "g"],
  ["Thunder God's Earrings", 214, 520, "mysidia", "c"],
];
const STONE = "#c2bfcb",
  SIDE = "#22303f",
  block = (x, y, w, h) =>
    `<rect x="${x}" y="${y + 11}" width="${w}" height="${h}" rx="8" fill="${SIDE}"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="#8b8a9c"/><rect x="${x + 7}" y="${y + 7}" width="${w - 14}" height="${h - 14}" rx="5" fill="${STONE}"/>`,
  round = (x, y, r) =>
    `<circle cx="${x}" cy="${y + 11}" r="${r}" fill="${SIDE}"/><circle cx="${x}" cy="${y}" r="${r}" fill="#8b8a9c"/><circle cx="${x}" cy="${y}" r="${r - 8}" fill="${STONE}"/><circle cx="${x}" cy="${y}" r="${r - 16}" fill="none" stroke="#a09db0" stroke-width="3" stroke-dasharray="14 8"/>`,
  bridge = (d, w = 40) =>
    `<g fill="none"><path d="${d}" stroke="#26231f" stroke-width="${w + 8}"/><path d="${d}" stroke="#aaa6b5" stroke-width="${w}"/><path d="${d}" stroke="#77748a" stroke-width="${w}" stroke-dasharray="3 12"/></g>`,
  path = (d, w = 38) =>
    `<g fill="none" stroke-linejoin="round" stroke-linecap="round"><path d="${d}" stroke="#8b8a9c" stroke-width="${w + 8}"/><path d="${d}" stroke="${STONE}" stroke-width="${w}"/></g>`,
  snow = (x, y, r) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.4}" fill="#8fa6b8"/><ellipse cx="${x - r * 0.15}" cy="${y - r * 0.12}" rx="${r * 0.7}" ry="${r * 0.24}" fill="#b9cbd8"/>`,
  // teleport crystal
  gem = (x, y) =>
    `<ellipse cx="${x}" cy="${y + 12}" rx="17" ry="7" fill="#5f5d73" stroke="#26231f" stroke-width="2.5"/><path d="M${x} ${y - 28}l11 16-11 22-11-22z" fill="#58c7e8" stroke="#12384f" stroke-width="2.5" stroke-linejoin="round"/><path d="M${x} ${y - 28}l4 16-4 22-4-22z" fill="#d8f4ff"/>`,
  // blue portal on the floor
  portal = (x, y) =>
    `<ellipse cx="${x}" cy="${y}" rx="24" ry="15" fill="#1f5f9a" stroke="#0f2c48" stroke-width="3"/><ellipse cx="${x}" cy="${y}" rx="14" ry="8" fill="none" stroke="#9fe0ff" stroke-width="3"/>`,
  pillar = (x, y) => `<rect x="${x - 7}" y="${y - 32}" width="14" height="36" fill="#e6e2ee" stroke="#2a2617" stroke-width="2.5"/><path d="M${x - 11} ${y - 32}h22M${x - 11} ${y + 4}h22" stroke="#2a2617" stroke-width="5"/>`,
  // where to stand for the moogles
  spot = (x, y, t) =>
    `<circle cx="${x}" cy="${y}" r="15" fill="#7a3f9e" stroke="#1d0f28" stroke-width="3"/><text x="${x}" y="${y + 7.5}" text-anchor="middle" style="font:bold 21px Arial,Helvetica,sans-serif;fill:#fff">${t}</text>`,
  hop = (d) => `<path d="${d}" fill="none" stroke="${BLUE}" stroke-width="6" stroke-dasharray="12 9"/>`,
  V = "#5b4a94",
  T = "#3f7f9c";
S.mysidia = {
  list: "mysidia",
  v: [0, 0, 800, 1080],
  z: 1.2,
  bz: 1.1,
  o: [1, 2, 3, 4, 5, 6, 7, 8, 10],
  base: () =>
    '<rect x="-50" y="-50" width="900" height="1180" fill="#41566b"/>' +
    [[60, 300, 60], [250, 470, 44], [230, 800, 60], [470, 830, 70], [560, 1040, 50], [120, 1030, 74], [650, 270, 50], [40, 60, 50], [740, 60, 60], [700, 880, 60]]
      .map((a) => snow(...a))
      .join("") +
    // Entrance Plaza and the crystal below it
    bridge("M340 1000V1090", 50) +
    bridge("M340 880V720", 46) +
    path("M50 560V940H250", 30) +
    block(230, 880, 220, 116) +
    bridge("M446 938H606", 34) +
    block(590, 922, 196, 86) +
    gem(748, 966) +
    man(688, 968, "#8a5a3a") +
    man(262, 916, "#c98b3a") +
    man(284, 906, "#5f8fb0") +
    block(16, 762, 70, 76) +
    // center, west bridge, Sakura's house
    bridge("M260 640H190", 46) +
    bridge("M420 640H530", 46) +
    round(340, 640, 90) +
    block(96, 600, 110, 80) +
    bridge("M150 604V540", 42) +
    block(16, 442, 236, 106) +
    house(126, 526, 118, V) +
    // Storefront
    block(520, 484, 270, 254) +
    house(615, 646, 80, T) +
    house(736, 646, 80, V) +
    portal(550, 590) +
    `<g fill="#a5713f" stroke="#2c1508" stroke-width="2.5"><rect x="690" y="708" width="20" height="20"/><rect x="762" y="708" width="20" height="20"/></g>` +
    // pool and Potion Factory
    round(400, 306, 90) +
    '<ellipse cx="400" cy="306" rx="42" ry="29" fill="#4f97bd" stroke="#77748a" stroke-width="6"/><path d="M382 302h20M396 314h22" stroke="#d5eef8" stroke-width="3" stroke-linecap="round"/>' +
    pillar(336, 282) + pillar(464, 270) + pillar(490, 316) + pillar(322, 340) +
    path("M250 192H90", 30) +
    bridge("M256 192H180", 34) +
    path("M560 192H716", 30) +
    block(246, 160, 320, 66) +
    '<g stroke="#2a2617" stroke-width="3"><rect x="284" y="84" width="236" height="82" fill="#6d6a80"/><path d="M270 90L306 38H498L534 90z" fill="#4a7a58"/><path d="M448 38V8h26v30z" fill="#8a7f94"/><path d="M384 166v-40q16-18 32 0v40z" fill="#c2bfcb"/></g><path d="M290 72H514M300 56H504" stroke="#000" stroke-opacity=".2" stroke-width="3"/><path d="M461 2q-12-14 4-22" stroke="#cfe0c8" stroke-width="6" fill="none"/>' +
    '<g stroke="#2a2617" stroke-width="2.5"><path d="M452 156v-22h-8v-8h36v8h-8v22z" fill="#6fbf9a"/><path d="M490 156v-14h20v14z" fill="#b98a4e"/></g><rect x="300" y="152" width="116" height="10" fill="#c2bfcb"/>' +
    portal(80, 192) +
    portal(738, 192) +
    '<path d="M618 178v-20q12-16 24 0v20z" fill="#9a9aa4" stroke="#2a2617" stroke-width="2.5"/><path d="M630 156v14M624 161h12" stroke="#2a2617" stroke-width="2.5"/>' +
    gem(536, 200) +
    // lower path along the outer wall
    '<rect x="556" y="352" width="230" height="26" fill="#6d6a80"/>' +
    block(556, 374, 230, 50) +
    hop("M738 212V396") +
    hop("M550 570V446H400V400") +
    spot(276, 676, "A") +
    spot(216, 614, "B") +
    spot(462, 612, "C") +
    spot(340, 572, "D") +
    spot(436, 366, "E") +
    spot(676, 192, "F") +
    spot(506, 668, "G") +
    spot(466, 196, "H") +
    spot(216, 192, "I"),
  side: [
    [[340, 938], [596, 938], [612, 952]],
    [[340, 960], [50, 960], [50, 828]].map(([x, y]) => [x, y == 960 ? 940 : y]),
    [[340, 640], [550, 640], [550, 674], [716, 674], [728, 688]],
    [[675, 674], [675, 542]],
    [[550, 640], [550, 612]],
    [[400, 384], [452, 340], [466, 318]],
    [[400, 170], [400, 144], [350, 144]],
    [[480, 214], [570, 192], [712, 192]],
    [[738, 398], [622, 398]],
  ],
  all: [
    [[340, 1070], [340, 640], [150, 640], [150, 540]],
    [[400, 390], [344, 346], [344, 262], [400, 212], [400, 170]],
    [[344, 262], [300, 210], [250, 192], [110, 192]],
  ],
  lab: {
    0: [628, 1050, "middle", ["Tablet Shard"]],
    1: [94, 792, "start", ["Knife of", "Silence x3"]],
    2: [742, 782, "middle", ["Tablet", "Shard"]],
    3: [664, 466, "middle", ["Seraphim Bow"]],
    4: [512, 280, "start", ["Tablet", "Shard"]],
    5: [262, 112, "end", ["Healing", "Spring x2"]],
    6: [690, 322, "end", ["Knight's", "Sword"]],
    7: [584, 782, "middle", ["Mog Tag"]],
    8: [130, 396, "start", ["Thunder God's", "Earrings"]],
  },
  mark: [[62, 504, 9, 16, 432, "start", "Sakura"]],
  sub: [
    [390, 1066, "Start", "start"],
    [400, 868, "Entrance", "start"],
    [650, 832, "Storefront"],
    [560, 60, "Potion Factory", "start"],
    [80, 242, "To the library"],
  ],
};
}

{
L.snow = [
  ["Fuma Shuriken x2", 420, 262, "snow", "s"],
  ["Bartz", 420, 92, "snow", "v"],
  ["Flame Scroll II x2", 306, 394, "snow", "s"],
  ["Vaan", 118, 152, "snow", "v"],
  ["Tent x2", 356, 566, "snow", "s"],
  ["Lightning", 566, 640, "snow", "v"],
  ["Mist Hi-Potion x2", 548, 400, "snow", "s"],
  ["Luminous Grimoire", 748, 262, "snow", "s"],
  ["Phoenix Pinion x3", 716, 478, "snow", "s"],
  ["Catastrophe", 442, 930, "snow", "s"],
  ["Scar Orb", 62, 944, "snow", "s"],
  ["Mirage Jacket", 48, 420, "snow", "s"],
];
const snowpeak = (x, y, s) =>
    peak(x, y, s) +
    `<path d="M${x - s * 0.2} ${y - s * 1.2}L${x + s * 0.1} ${y - s * 0.9}L${x + s * 0.3} ${y - s * 1.05}L${x + s * 0.54} ${y - s * 0.7}L${x + s * 0.3} ${y - s * 0.62}L${x + s * 0.1} ${y - s * 0.7}L${x - s * 0.2} ${y - s * 0.6}L${x - s * 0.52} ${y - s * 0.72}z" fill="#eef4f7" stroke="#2a2617" stroke-width="2"/>`,
  cave = (x, y, s = 40, c = "#161616") =>
    snowpeak(x, y, s) + `<path d="M${x - 14} ${y}v-14q14-18 28 0v14z" fill="${c}" stroke="#2a2617" stroke-width="2.5"/>`,
  fir = (x, y) =>
    `<rect x="${x - 3}" y="${y - 4}" width="6" height="11" fill="#4a3420"/><path d="M${x} ${y - 38}l14 18h-6l10 16h-36l10-16h-6z" fill="#3f5f58" stroke="#22332f" stroke-width="2" stroke-linejoin="round"/><path d="M${x} ${y - 38}l9 12q-9 5-18 0z" fill="#eef4f7"/>`,
  temple = (x, y) =>
    `<path d="M${x - 24} ${y}v-28h48v28z" fill="#d5d2dc" stroke="#2a2617" stroke-width="2.5"/><path d="M${x - 30} ${y - 27}L${x} ${y - 48}L${x + 30} ${y - 27}z" fill="#6a5a94" stroke="#2a2617" stroke-width="2.5"/><path d="M${x - 7} ${y}v-14q7-8 14 0v14z" fill="#22202c"/>`,
  ship = (x, y) =>
    `<g transform="translate(${x} ${y})" stroke="#1c1208" stroke-width="2.5" stroke-linejoin="round"><path d="M-24 2h48l-8 14h-30z" fill="#a5713f"/><path d="M-22-12q22-16 44 0-22 14-44 0z" fill="#d9d2c0"/><path d="M-12-5v7M12-5v7"/></g>`,
  hop = (d) => `<path d="${d}" fill="none" stroke="#161616" stroke-width="9" stroke-dasharray="12 10"/><path d="${d}" fill="none" stroke="${BLUE}" stroke-width="5" stroke-dasharray="12 10"/>`,
  drift = (x, y, r) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.36}" fill="#a9bcc6"/>`;
S.snow = {
  list: "snow",
  v: [0, 0, 800, 1090],
  z: 1.2,
  o: [1, 2, 3, 5, 6, 7, 8, 9, 11, 12, 15, 16],
  base: () =>
    '<rect x="-50" y="-50" width="900" height="1190" fill="#3d6d86"/><path d="M590 800h50M680 880h44M560 960h40M700 1010h50M30 700h44M130 790h40M230 30h44M590 40h40" stroke="#7fb0c4" stroke-width="3" stroke-linecap="round"/>' +
    '<path d="M20 330L50 180L150 70L300 90L400 36L520 66L590 130L700 170L780 220L790 380L770 560L680 640L620 720L480 750L420 790L300 740L250 620L150 560L40 500z" fill="#8399a4" stroke="#5b6d78" stroke-width="5" stroke-linejoin="round"/>' +
    '<path d="M24 900L110 870L260 880L400 866L490 900L484 980L380 1020L240 1000L130 1030L40 1000z" fill="#8399a4" stroke="#5b6d78" stroke-width="5" stroke-linejoin="round"/>' +
    '<path d="M700 40L770 30L800 70L780 118L710 112L684 80z" fill="#8399a4" stroke="#5b6d78" stroke-width="5" stroke-linejoin="round"/>' +
    all(drift, [[200, 480, 60], [330, 160, 60], [480, 480, 54], [620, 220, 50], [420, 720, 50], [190, 950, 60], [390, 980, 44], [90, 300, 40], [640, 580, 40]]) +
    roads(
      [
        "M420 424V470L424 560L420 660",
        "M420 470L520 440L600 380L664 370",
        "M420 470L340 450L270 380L200 330",
        "M270 380L250 260L230 220L150 190",
        "M420 262L420 130",
        "M350 456V330L420 280",
        "M424 540L500 600L550 630",
        "M664 380L700 300L734 280",
        "M640 380L640 540L680 580",
        "M80 958L200 960L320 966L420 946",
      ],
      16,
    ) +
    all(snowpeak, [[500, 330, 40], [590, 320, 46], [180, 440, 40], [100, 260, 34], [520, 160, 44], [310, 690, 36], [560, 740 - 10, 32], [470, 200, 26]]) +
    all(fir, [[330, 230], [300, 210], [460, 140], [260, 540], [290, 560], [490, 540], [600, 480], [130, 480], [370, 180], [620, 260], [150, 990], [250, 910], [470, 690], [650, 230], [210, 570]]) +
    // Mysidia: a walled town of towers
    '<g stroke="#2a2617" stroke-width="2.5"><path d="M364 424v-44h16v-34h18v-26h44v26h18v34h16v44z" fill="#d5d2dc"/><path d="M394 322l26-34 26 34zM374 348l15-22 15 22zM436 348l15-22 15 22z" fill="#5b4a94"/><path d="M408 424v-20q12-14 24 0v20z" fill="#22202c"/></g>' +
    // Tower of Mysidia with crystals
    '<g stroke="#2a2617" stroke-width="2.5"><path d="M184 326V246h32v80z" fill="#b9b4c8"/><path d="M180 248l20-40 20 40z" fill="#4a7f9c"/><path d="M158 328l8-26 8 26zM226 328l8-26 8 26z" fill="#9fe0f4"/></g>' +
    temple(262, 226) +
    // Sunioo
    house(660, 366, 58, "#9a5a3a") +
    house(704, 372, 54, "#3f7fc0") +
    // plateau and Salome Cave
    '<path d="M646 580V512L664 494H770L786 512V580z" fill="#8b7a5e" stroke="#2a2617" stroke-width="2.5"/><path d="M646 514L664 460H768L786 514z" fill="#dfe9ee" stroke="#2a2617" stroke-width="2.5"/><path d="M690 580v-22q18-20 36 0v22z" fill="#161616" stroke="#2a2617" stroke-width="2.5"/>' +
    // Nameless Ruins
    '<g stroke="#2a2617" stroke-width="2.5" fill="#a39a88"><path d="M376 700V640h12v10h12v-10h12v26h20v-34h12v12h14v56z"/><path d="M408 700v-20q12-14 24 0v20z" fill="#161616"/></g>' +
    // island: Jotunn Cave and the ice storm
    cave(320, 960, 44) +
    '<g fill="none" stroke-linecap="round" stroke="#12384f"><path d="M154 906h72M162 920h56M170 934h40M178 948h24" stroke-width="13"/><path d="M154 906h72M162 920h56M170 934h40M178 948h24" stroke="#c9f0ff" stroke-width="8"/></g>' +
    cave(744, 90, 28) +
    hop("M404 440L300 800L330 905") +
    hop("M340 460L200 520L70 430") +
    hop("M440 440L560 540L700 490") +
    ship(306, 786),
  side: [
    [[350, 456], [350, 330], [396, 290]],
    [[420, 262], [420, 122]],
    [[340, 450], [326, 424]],
    [[242, 260], [230, 220], [146, 176]],
    [[424, 550], [382, 562]],
    [[424, 540], [500, 600], [542, 626]],
    [[664, 380], [700, 300], [724, 282]],
    [[640, 380], [640, 540], [690, 590]],
    [[330, 966], [414, 946]],
    [[330, 966], [200, 960], [90, 954]],
  ],
  all: [
    [[420, 424], [420, 470], [520, 440], [600, 380], [640, 376]],
    [[420, 470], [424, 560], [420, 640]],
    [[420, 470], [340, 450], [270, 380], [214, 336]],
  ],
  lab: {
    0: [450, 252, "start", ["Fuma", "Shuriken x2"]],
    1: [450, 96, "start", ["Bartz"]],
    2: [300, 336, "middle", ["Flame", "Scroll x2"]],
    3: [118, 120, "middle", ["Vaan"]],
    4: [330, 572, "end", ["Tent x2"]],
    5: [566, 692, "middle", ["Lightning"]],
    6: [548, 458, "middle", ["Mist Hi-", "Potion x2"]],
    7: [790, 190, "end", ["Luminous", "Grimoire"]],
    8: [790, 408, "end", ["Phoenix", "Pinion x3"]],
    9: [450, 850, "middle", ["Catastrophe"]],
    10: [62, 1000, "middle", ["Scar Orb"]],
    11: [20, 470, "start", ["Mirage", "Jacket"]],
  },
  mark: [
    [292, 196, 4, 250, 150, "middle", "Shrine"],
    [734, 556, 10, 700, 612, "middle", "Salome Cave"],
    [350, 930, 13, 320, 1000, "middle", "Jotunn"],
    [228, 892, 14, 190, 860, "middle", "Shiva"],
  ],
  sub: [
    [482, 372, "Mysidia", "start"],
    [680, 320, "Sunioo"],
    [400, 728, "Nameless Ruins"],
    [190, 372, "Tower"],
    [336, 780, "Airship", "start"],
    [690, 146, "Tartarosaurus Cave"],
  ],
};
}

{
L.library = [
  ["Tablet Shard (ground floor)", 92, 1040, "library", "t"],
  ["Mist Potion x3", 600, 850, "library", "c"],
  ["Mist Ether x3", 648, 712, "library", "c"],
  ["Azure Pot", 396, 470, "library", "g"],
  ["Knife of Blind x2", 72, 730, "library", "c"],
  ["Genmato", 72, 306, "library", "c"],
  ["Tablet Shard (Forbidden Text Wing)", 292, 78, "library", "t"],
  ["Book of Strength", 744, 78, "library", "c"],
];
const hop = (d, c = RED, w = 7) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-dasharray="12 9"/>`,
  lift = (x, y) =>
    `<rect x="${x - 23}" y="${y - 19}" width="46" height="38" rx="5" fill="#1f3f52" stroke="#d9b75a" stroke-width="4"/>`,
  shelf = (x, y, w = 60, h = 54) => {
    const C = ["#7a3340", "#3f5f7f", "#6a7a3f", "#8a6a34", "#54407a"];
    let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#4a2f1a" stroke="#1c1208" stroke-width="3"/>`;
    for (let r = 0; r < 2; r++)
      for (let i = 0; i < Math.floor((w - 10) / 9); i++)
        s += `<rect x="${x + 6 + i * 9}" y="${y + 6 + (r * h) / 2 + ((i * 3 + r) % 4)}" width="7" height="${h / 2 - 11 - ((i * 3 + r) % 4)}" fill="${C[(i * 2 + r * 3) % 5]}"/>`;
    return s;
  },
  tome = (x, y) =>
    `<g transform="translate(${x} ${y})" stroke="#1c0a24" stroke-width="2.5" stroke-linejoin="round"><path d="M-20-12Q-10-18 0-10 10-18 20-12V12Q10 6 0 13-10 6-20 12z" fill="#e9dfc4"/><path d="M0-10V13"/><path d="M-13-5h7M-13 2h7M6-5h7M6 2h7" stroke="#7a3f9e"/></g>`,
  desk = (x, y, w) => `<rect x="${x}" y="${y}" width="${w}" height="13" fill="#7a4a24" stroke="#2c1508" stroke-width="2.5"/>`,
  portal = (x, y) =>
    `<ellipse cx="${x}" cy="${y}" rx="24" ry="15" fill="#1f5f9a" stroke="#0f2c48" stroke-width="3"/><ellipse cx="${x}" cy="${y}" rx="14" ry="8" fill="none" stroke="#9fe0ff" stroke-width="3"/>`;
S.library = {
  list: "library",
  v: [0, 0, 800, 1160],
  z: 1.15,
  o: [1, 2, 3, 4, 5, 6, 12, 13],
  base: () =>
    [
      // ground floor
      [40, 1000, 400, 120, 2],
      [436, 1000, 64, 40, "s"],
      // lift floor, side passage of lift II
      [496, 930, 284, 66, 1],
      [560, 830, 220, 50, 0],
      // room of lift III, rooms of lifts IV and V
      [604, 690, 176, 52, 0],
      [296, 710, 160, 52, 0],
      [40, 710, 216, 52, 0],
      // lower landing on the left, stairs, small landing on the right
      [120, 580, 340, 54, 1],
      [408, 504, 46, 78, "s"],
      [690, 504, 46, 60, "s"],
      [676, 560, 104, 54, 1],
      // top hall
      [366, 446, 414, 60, 2],
      // lift VI above, stairs, high walkway
      [112, 384, 96, 54, 1],
      [206, 340, 44, 72, "s"],
      [40, 284, 740, 56, 1],
      // Forbidden Text Wing
      [340, 130, 440, 84, 2],
      [264, 56, 516, 40, 1],
    ]
      .map(slab)
      .join("") +
    shelf(500, 390, 100) +
    shelf(612, 390, 72) +
    shelf(420, 228, 120) +
    shelf(556, 228, 90) +
    shelf(306, 944, 100) +
    shelf(196, 944, 100) +
    shelf(520, 100, 56, 44) +
    desk(112, 1056, 110) + desk(112, 1092, 110) + desk(238, 1056, 70) + desk(238, 1092, 70) +
    hop("M542 910V508") +
    hop("M734 910V862", BLUE, 6) +
    hop("M728 610V720", BLUE, 6) +
    hop("M336 630V716", BLUE, 6) +
    hop("M230 630V716", BLUE, 6) +
    hop("M150 586V430") +
    hop("M744 300V186") +
    lift(542, 960) + lift(542, 478) +
    lift(734, 960) + lift(734, 856) +
    lift(728, 588) + lift(728, 716) +
    lift(336, 607) + lift(336, 736) +
    lift(230, 607) + lift(230, 736) +
    lift(150, 607) + lift(150, 410) +
    portal(388, 1066) +
    portal(744, 312) +
    portal(744, 184) +
    save(340, 1026) +
    save(374, 172) +
    ladder(690, 116) +
    tome(462, 456) +
    tome(768, 700) +
    tome(420, 736) +
    tome(148, 736) +
    tome(330, 306) +
    tome(548, 164),
  side: [
    [[388, 1040], [240, 1040], [120, 1040]],
    [[508, 1008], [524, 984], [734, 984]],
    [[702, 856], [630, 856]],
    [[568, 476], [712, 476], [712, 560]],
    [[431, 476], [416, 476]],
    [[702, 716], [676, 716]],
    [[204, 736], [176, 736]],
    [[122, 736], [100, 736]],
    [[362, 736], [394, 736]],
    [[228, 312], [100, 312]],
    [[690, 184], [690, 76], [320, 76]],
    [[690, 76], [716, 76]],
  ],
  all: [
    [[388, 1066], [388, 1020], [500, 1020], [520, 966]],
    [[516, 476], [431, 476], [431, 607], [176, 607]],
    [[176, 410], [228, 400], [228, 312], [716, 312]],
    [[716, 184], [580, 184]],
  ],
  lab: {
    0: [40, 992, "start", ["Tablet Shard"]],
    1: [590, 812, "middle", ["Mist Potion x3"]],
    2: [572, 660, "start", ["Mist Ether x3"]],
    3: [356, 460, "end", ["Azure Pot"]],
    4: [40, 796, "start", ["Knife of Blind x2"]],
    5: [40, 262, "start", ["Genmato"]],
    6: [252, 66, "end", ["Tablet", "Shard"]],
    7: [790, 34, "end", ["Book of Strength"]],
  },
  mark: [
    [480, 436, 7, 470, 400, "middle", "1st"],
    [784, 680, 8, 790, 668, "end", "2nd"],
    [440, 716, 9, 400, 796, "middle", "3rd tome"],
    [168, 716, 10, 150, 696, "middle", "4th"],
    [350, 286, 11, 330, 262, "middle", "5th tome"],
    [576, 144, 14, 480, 160, "middle", "Byblos"],
  ],
  sub: [
    [542, 967, "I"],
    [542, 485, "I"],
    [734, 967, "II"],
    [734, 863, "II"],
    [728, 595, "III"],
    [728, 723, "III"],
    [336, 614, "IV"],
    [336, 743, "IV"],
    [230, 614, "V"],
    [230, 743, "V"],
    [150, 614, "VI"],
    [150, 417, "VI"],
    [396, 1108, "Start"],
    [40, 170, "Forbidden Text Wing", "start"],
    [780, 1030, "Lift floor", "end"],
    [780, 540, "Top hall", "end"],
  ],
};
}

{
L.sunioo = [
  ["Tablet Shard (entrance)", 262, 380, "sunioo", "t"],
  ["Fuma Shuriken x2", 366, 770, "sunioo", "c"],
  ["Water Scroll II x2", 566, 912, "sunioo", "c"],
  ["Arcane Coat", 490, 236, "sunioo", "c"],
  ["Phoenix Pinion x2", 744, 736, "sunioo", "c"],
  ["Tablet Shard (snowman)", 622, 172, "sunioo", "t"],
  ["Resonate Staff", 728, 150, "sunioo", "c"],
];
const pine = (x, y, s = 1) =>
    `<g transform="translate(${x} ${y})scale(${s})"><rect x="-3" y="0" width="6" height="9" fill="#4a3018"/><path d="M-17 2L0-22 17 2zM-13-13L0-34 13-13z" fill="#2f5242" stroke="#1d3329" stroke-width="2" stroke-linejoin="round"/><path d="M-7-24L0-34 7-24Q0-28-7-24z" fill="#f4f8fa"/></g>`,
  mount = (x, y, s) =>
    `<path d="M${x - s} ${y}L${x} ${y - s * 1.2}L${x + s} ${y}z" fill="#7c8893" stroke="#2a3038" stroke-width="2.5" stroke-linejoin="round"/><path d="M${x} ${y - s * 1.2}L${x + s} ${y}H${x + s * 0.25}z" fill="#59646f"/><path d="M${x} ${y - s * 1.2}L${x - s * 0.36} ${y - s * 0.77}L${x - s * 0.1} ${y - s * 0.84}L${x + s * 0.08} ${y - s * 0.7}L${x + s * 0.36} ${y - s * 0.77}z" fill="#f4f8fa"/>`,
  path = (a, w) =>
    `<g fill="none" stroke-linejoin="round" stroke-linecap="round">${[
      ["#7d919d", w + 7],
      ["#eef4f7", w],
    ]
      .map(([c, s]) => a.map((d) => `<path d="${d}" stroke="${c}" stroke-width="${s}"/>`).join(""))
      .join("")}</g>`,
  room = (x, y, w, h) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#8a6440" stroke="#d6d2bc" stroke-width="3" stroke-dasharray="8 6"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#step)" opacity=".5"/>`,
  hearth = (x, y) =>
    `<rect x="${x - 20}" y="${y - 30}" width="40" height="40" fill="#8d8272" stroke="#2a2617" stroke-width="2.5"/><rect x="${x - 12}" y="${y - 16}" width="24" height="26" fill="#241a14"/>${fire(x, y + 1, 0.55)}`,
  cap = (x, y, w) =>
    `<path d="M${x - w / 2 + 12} ${y - 66}L${x - w / 2 + 18} ${y - 76}H${x + w / 2 - 18}L${x + w / 2 - 12} ${y - 66}Q${x + w / 4} ${y - 58} ${x} ${y - 65}T${x - w / 2 + 12} ${y - 66}z" fill="#f4f8fa" stroke="#2a2617" stroke-width="2"/>`,
  home = (x, y, w, c) => house(x, y, w, c) + cap(x, y, w);
S.sunioo = {
  list: "sunioo",
  v: [0, 0, 800, 1040],
  z: 1.25,
  bz: 1.1,
  o: [2, 3, 4, 5, 6, 7, 8],
  base: () =>
    '<rect x="-50" y="-50" width="900" height="1140" fill="#93a7b3"/>' +
    // village ground
    '<path d="M190 330Q300 290 408 318L420 60Q560 10 720 24L820 60V1060H170L120 960V540L180 520z" fill="#c3d2da" stroke="#7d919d" stroke-width="4" stroke-linejoin="round"/>' +
    // ice
    '<path d="M168 560L300 548L350 600L400 700L408 800L390 850L230 870L150 780L140 640z" fill="#8fc7e0" stroke="#5f98b4" stroke-width="4" stroke-linejoin="round"/><path d="M180 610l44 44M190 730l50 50M320 610l30 34M250 800l30 30M300 760l24 24" stroke="#e2f4fb" stroke-width="5" stroke-linecap="round"/>' +
    path(["M30 104H290Q350 110 340 170T230 240Q90 250 90 330V430Q90 470 130 470H196"], 30) +
    path(["M190 470H740", "M250 470V552", "M490 470V260", "M640 470V214", "M640 240H728V206", "M560 470V826H470", "M600 470V640H690"], 32) +
    all(mount, [[60, 70, 40], [150, 72, 46], [236, 66, 38], [330, 62, 42], [396, 130, 34], [60, 200, 50], [150, 206, 50], [380, 260, 40], [40, 320, 32], [36, 470, 34], [170, 340, 34], [50, 600, 52], [70, 720, 56], [48, 850, 50], [80, 980, 58]]) +
    // gate to Mysidia and village gate
    '<g fill="#a5713f" stroke="#2c1508" stroke-width="2.5"><rect x="188" y="420" width="10" height="38"/><rect x="188" y="482" width="10" height="36"/><path d="M182 414h22v10h-22z"/></g>' +
    // bench, pot, shop
    '<path d="M208 388h34M212 388v12M238 388v12M208 378h34" stroke="#6b3a1c" stroke-width="5" fill="none"/>' +
    '<path d="M294 378q-10 22 4 28h12q14-6 4-28z" fill="#a5573a" stroke="#2a2617" stroke-width="2.5"/>' +
    home(368, 428, 90, "#a5444a") +
    // sign and the line of trees with a gap
    '<path d="M452 452v-26" stroke="#4a2a1a" stroke-width="5"/><rect x="434" y="410" width="36" height="20" rx="2" fill="#a5713f" stroke="#2c1508" stroke-width="2.5"/>' +
    all(pine, [[432, 396], [458, 384], [522, 388], [548, 398], [574, 390], [600, 400], [440, 330], [540, 330], [568, 344], [596, 330], [448, 280], [538, 280], [566, 290], [440, 230], [544, 226]]) +
    home(700, 612, 124, "#5a7a4a") +
    '<path d="M618 604v-22M650 604v-22" stroke="#4a2a1a" stroke-width="4"/><rect x="614" y="568" width="40" height="24" fill="#a5713f" stroke="#2c1508" stroke-width="2.5"/><path d="M620 575h10v11h-10zM636 574h11v9h-11z" fill="#f4eedd"/>' +
    room(636, 676, 152, 88) +
    hearth(700, 724) +
    '<path d="M768 684v26h16v-26zM768 697h16" fill="#6b4122" stroke="#2a2617" stroke-width="2"/>' +
    home(470, 800, 130, "#3f7fc0") +
    room(400, 858, 200, 88) +
    hearth(500, 900) +
    '<rect x="412" y="870" width="44" height="26" rx="4" fill="#e6d3a6" stroke="#2a2617" stroke-width="2.5"/><rect x="412" y="870" width="13" height="26" rx="4" fill="#f4f8fa" stroke="#2a2617" stroke-width="2"/>' +
    // snowman and igloo
    '<g fill="#f7fafb" stroke="#53636e" stroke-width="2.5"><circle cx="572" cy="176" r="24"/><circle cx="572" cy="142" r="16"/></g><path d="M566 140h1M577 140h1" stroke="#1c1a17" stroke-width="5" stroke-linecap="round"/><path d="M572 146l16 4-16 2z" fill="#f0862a"/><path d="M558 154q14 8 28 0" stroke="#c4281c" stroke-width="6" fill="none"/><path d="M548 170l-18-12M596 170l14-8" stroke="#5a3a1e" stroke-width="4"/>' +
    '<path d="M662 188Q662 92 728 92T794 188z" fill="#eaf4f9" stroke="#53636e" stroke-width="3"/><path d="M672 150H784M684 122H772M704 92V122M750 92V122M690 122V150M766 122V150" stroke="#9db4c1" stroke-width="2.5"/><path d="M694 188V146Q700 118 728 118T762 146V188z" fill="#33505f" stroke="#53636e" stroke-width="3"/>' +
    man(748, 462, "#8a6a3a") +
    man(424, 494, "#7d5a8a") +
    all(pine, [[770, 340], [700, 360], [744, 384], [690, 270], [770, 262], [772, 540], [656, 850], [700, 900], [756, 870], [740, 960], [660, 970], [180, 920], [240, 950], [320, 930], [210, 1010], [300, 1010]]) +
    // Slagworm
    '<g stroke="#2a0f14" stroke-width="3" stroke-linejoin="round"><ellipse cx="90" cy="414" rx="36" ry="11" fill="#5a6a75"/><path d="M66 414V372Q66 340 92 340T118 372V414Q92 424 66 414z" fill="#b0705a"/><path d="M66 392q26 10 52 0M66 404q26 10 52 0" fill="none"/><circle cx="92" cy="364" r="18" fill="#4a0f18"/><path d="M80 352l5 9 7-10 7 10 6-9M80 376l5-9 7 10 7-10 6 9" fill="#f4eedd" stroke-width="1.5"/></g>',
  side: [
    [[262, 470], [262, 410]],
    [[250, 470], [250, 570], [346, 744]],
    [[560, 470], [560, 826], [470, 826], [470, 912], [536, 912]],
    [[490, 470], [490, 268]],
    [[600, 470], [600, 640], [666, 640], [666, 740], [714, 740]],
    [[640, 470], [640, 206]],
    [[640, 240], [728, 240], [728, 180]],
  ],
  all: [[[30, 104], [290, 104], [340, 124], [338, 180], [290, 222], [200, 240], [120, 270], [92, 326]], [[92, 430], [110, 466], [140, 470], [726, 470]]],
  lab: {
    0: [250, 326, "middle", ["Tablet Shard"]],
    1: [334, 800, "end", ["Fuma", "Shuriken x2"]],
    2: [500, 980, "middle", ["Water Scroll II x2"]],
    3: [490, 176, "middle", ["Arcane", "Coat"]],
    4: [788, 800, "end", ["Phoenix Pinion x2"]],
    5: [600, 100, "middle", ["Tablet", "Shard"]],
    6: [788, 66, "end", ["Resonate Staff"]],
  },
  mark: [
    [118, 344, 1, 12, 446, "start", "Slagworm"],
    [766, 440, 9, 788, 512, "end", "Old man"],
  ],
  sub: [
    [20, 148, "From Mysidia", "start"],
    [384, 342, "Weapons"],
    [470, 712, "Inn"],
    [150, 700, "Slippery ice", "start"],
  ],
};
}

{
L.ruins = [
  ["Tablet Shard (fallen pillar)", 338, 1056, "ruins", "t"],
  ["Tyr's Armor", 690, 1046, "ruins", "c"],
  ["Magi-Blaster", 192, 1078, "ruins", "c"],
  ["Healing Spring x3", 60, 672, "ruins", "c"],
  ["Tablet Shard (chandelier)", 456, 586, "ruins", "t"],
  ["Magicite", 206, 522, "ruins", "c"],
  ["Impact Wand (after Tellus)", 405, 62, "ruins", "c"],
];
const debris = (x, y, s = 1) =>
    `<g transform="translate(${x} ${y})scale(${s})" fill="#8d8272" stroke="#2a2617" stroke-width="2.5" stroke-linejoin="round"><path d="M-26 14l4-20 14-8 12 8 2 20z"/><path d="M4 14l2-14 12-6 12 8 0 12z" fill="#a39a88"/></g>`,
  base = (x, y) => `<rect x="${x - 19}" y="${y + 8}" width="38" height="16" fill="#8d8272" stroke="#2a2617" stroke-width="2.5"/>`,
  column = (x, y) =>
    `<rect x="${x - 10}" y="${y - 40}" width="20" height="46" fill="#b5ada0" stroke="#2a2617" stroke-width="2.5"/><path d="M${x - 3} ${y - 36}v38M${x + 4} ${y - 36}v38" stroke="#857c6c" stroke-width="2"/><path d="M${x - 15} ${y - 46}h30v8h-30zM${x - 15} ${y + 4}h30v8h-30z" fill="#cfc7b8" stroke="#2a2617" stroke-width="2.5"/>`,
  gem = (x, y, s = 1) =>
    `<g transform="translate(${x} ${y})scale(${s})" stroke="#5a4a1a" stroke-width="2.5" stroke-linejoin="round"><path d="M-14 0L-18-40-4-68 12-44 14 0z" fill="#fff3bd"/><path d="M-4-68L-2 0H14L12-44z" fill="#e0c46a"/></g>`,
  arch = (x, y) => `<path d="M${x - 24} ${y + 20}v-30q24-22 48 0v30" fill="none" stroke="#e0d8c4" stroke-width="8"/>`;
S.ruins = {
  list: "ruins",
  v: [0, 0, 800, 1190],
  z: 1.25,
  bz: 1.1,
  o: [1, 2, 4, 5, 7, 8, 13],
  base: () =>
    [
      [522, 802, 46, 130, "s"],
      [60, 802, 46, 130, "s"],
      // ground floor
      [20, 926, 214, 190, 0],
      [300, 926, 480, 190, 2],
      [500, 1112, 90, 76, 2],
      // second floor
      [120, 706, 42, 46, 1],
      [634, 706, 42, 46, 1],
      [382, 636, 46, 116, "s"],
      [20, 748, 760, 60, 1],
      [20, 600, 250, 110, 0],
      [530, 600, 250, 110, 0],
      // upper floor
      [318, 476, 174, 164, "s"],
      [176, 498, 146, 46, 1],
      [250, 376, 310, 104, 2],
      // Crystal Chamber
      [382, 300, 46, 80, 1],
      [170, 20, 470, 286, 2],
    ]
      .map(slab)
      .join("") +
    '<rect x="360" y="24" width="90" height="280" fill="#8a3038"/><path d="M368 24v280M442 24v280" stroke="#e0b95a" stroke-width="3"/>' +
    all(column, [[210, 90], [210, 190], [210, 292], [600, 190], [600, 292]]) +
    gem(290, 150, 1) + gem(550, 170, 1) + gem(296, 276, 0.7) + gem(264, 280, 0.5) + gem(512, 276, 0.7) + gem(548, 280, 0.5) +
    // broken edges on both sides of the gap
    '<path d="M234 926l-14 24 12 30-16 34 14 30-12 36 16 36v9h14V926zM300 926l14 26-12 32 16 30-14 34 12 32-16 36v9h-10V926z" fill="#161616"/>' +
    debris(268, 990, 0.9) + debris(262, 1060, 0.8) +
    // fallen pillar
    '<g transform="translate(400 984)rotate(16)" stroke="#2a2617" stroke-width="2.5"><rect x="-62" y="-15" width="124" height="30" fill="#b5ada0"/><path d="M-58-5H58M-58 5H58" stroke="#857c6c" stroke-width="2"/><rect x="-74" y="-20" width="14" height="40" fill="#cfc7b8"/></g>' +
    column(470, 970) + column(624, 970) +
    // chain on the locked chest
    '<ellipse cx="690" cy="1066" rx="28" ry="9" fill="#a5222e" opacity=".8"/><ellipse cx="690" cy="1066" rx="16" ry="5" fill="#1c1a17"/>' +
    // Statue of Darkness Sealed
    base(744, 1000) + '<path d="M728 1008q-4-44 16-48 20 4 16 48z" fill="#3a3340" stroke="#1c1a17" stroke-width="2.5"/><path d="M728 984l32 12M760 984l-32 12" stroke="#b5ada0" stroke-width="4"/><path d="M738 972h3M747 972h3" stroke="#ff5a5a" stroke-width="4"/>' +
    // Statue of a Withered Horse
    base(176, 980) + '<path d="M158 988v-20l-6-8 8-4 4-18 8-8 4 6 10 14-4 6-10-4 4 16h16v20h-6v-12h-14v12z" fill="#cfc7b8" stroke="#2a2617" stroke-width="2.5" stroke-linejoin="round"/>' +
    // Statue of a Broken Sword
    base(300, 430) + '<path d="M294 438v-26l12 8v18z" fill="#dfe4e6" stroke="#2a2617" stroke-width="2.5"/><path d="M316 440l14-20 6 5-12 19z" fill="#dfe4e6" stroke="#2a2617" stroke-width="2.5"/>' +
    // chandelier
    '<g transform="translate(358 590)rotate(-12)" fill="none" stroke="#2a2617" stroke-width="9"><ellipse rx="30" ry="18"/><path d="M-30 0H30M0-18V18"/><g stroke="#d9a83a" stroke-width="5"><ellipse rx="30" ry="18"/><path d="M-30 0H30M0-18V18"/></g></g>' +
    arch(405, 762) + arch(405, 390) +
    fire(170, 640, 1.7) +
    // Iron Giant
    '<g transform="translate(655 640)" stroke="#1c2023" stroke-width="2.5" stroke-linejoin="round"><path d="M34 22V-34" stroke="#1c2023" stroke-width="10"/><path d="M34 22V-34" stroke="#aeb6ba" stroke-width="6"/><path d="M-10 14v12M10 14v12" stroke-width="9"/><path d="M-22-8h44l-6 26h-32z" fill="#5a656c"/><circle cx="-24" cy="-4" r="9" fill="#7c868c"/><circle cx="24" cy="-4" r="9" fill="#7c868c"/><path d="M-10-10v-14q10-10 20 0v14z" fill="#7c868c"/><path d="M-5-18h10" stroke="#ffb03b" stroke-width="4"/></g>' +
    // Tellus
    '<g transform="translate(405 170)scale(1.6)" stroke="#1c1a17" stroke-width="2" stroke-linejoin="round"><path d="M-17 18q-4-26 17-28 21 2 17 28z" fill="#8a6a34"/><path d="M-19-4q0-9 9-8M19-4q0-9-9-8" stroke-width="4" fill="none"/><circle cy="-14" r="8" fill="#eed6b0"/><path d="M-8-16q8-12 16 0" fill="#c9a24a"/></g>' +
    save(616, 1096) +
    save(516, 448),
  side: [
    [[545, 1066], [368, 1066]],
    [[545, 1056], [660, 1056]],
    [[140, 779], [83, 779], [83, 1072], [162, 1072]],
    [[83, 1000], [148, 1000]],
    [[140, 688], [92, 688]],
    [[405, 596], [432, 588]],
    [[405, 521], [236, 521]],
    [[405, 424], [342, 424]],
    [[405, 134], [405, 92]],
  ],
  all: [
    [[545, 1180], [545, 779], [655, 779], [655, 672]],
    [[545, 779], [140, 779], [140, 666]],
    [[405, 779], [405, 206]],
  ],
  lab: {
    0: [338, 1106, "middle", ["Tablet", "Shard"]],
    1: [712, 1102, "middle", ["Tyr's Armor"]],
    2: [124, 1150, "middle", ["Magi-Blaster"]],
    3: [16, 562, "start", ["Healing", "Spring x3"]],
    4: [502, 548, "start", ["Tablet Shard"]],
    5: [166, 520, "end", ["Magicite"]],
    6: [440, 56, "start", ["Impact Wand", "after Tellus"]],
  },
  mark: [
    [688, 612, 3, 655, 590, "middle", "Iron Giant"],
    [200, 616, 6, 220, 590, "middle", "Liquid Flame"],
    [280, 404, 9, 238, 424, "end", "Broken Sword"],
    [206, 958, 10, 116, 908, "start", "Withered Horse"],
    [768, 966, 11, 690, 908, "middle", "Darkness Sealed"],
    [438, 146, 12, 460, 206, "start", "Tellus"],
  ],
  sub: [
    [604, 1180, "Start", "start"],
    [616, 1144, "Save"],
    [400, 1172, "Ground floor"],
    [404, 838, "Second floor"],
    [496, 456, "Save", "end"],
    [572, 436, "Upper floor", "start"],
    [650, 296, "Crystal", "start"],
    [650, 320, "Chamber", "start"],
  ],
};
}

{
L.psyche = [
  ["Tablet Shard (big gate)", 324, 352, "psyche", "t", 1],
  ["Tablet Shard (left tent)", 76, 392, "psyche", "t", 1],
  ["Mist Hi-Potion x2", 174, 392, "psyche", "c", 1],
  ["Tablet Shard (end of the west path)", 420, 846, "psyche", "t", 1],
  ["Lunar Whip", 612, 744, "psyche", "c", 1],
  ["Barrel Blazer", 604, 152, "psyche", "c", 1],
  ["Tablet Shard (Umbra's camp)", 762, 300, "psyche", "t", 1],
];
const tent = (x, y, c, w = 40) =>
    `<path d="M${x - w} ${y}L${x} ${y - w * 1.35}L${x + w} ${y}z" fill="${c}" stroke="#2a2617" stroke-width="2.5" stroke-linejoin="round"/><path d="M${x - w * 0.36} ${y}L${x} ${y - w * 0.8}L${x + w * 0.36} ${y}z" fill="#2a2320"/><path d="M${x} ${y - w * 1.35}v-10" stroke="#2a2617" stroke-width="3"/>`,
  crate = (x, y, s = 20) =>
    `<rect x="${x - s / 2}" y="${y - s / 2}" width="${s}" height="${s}" fill="#b98a4e" stroke="#2a1a0c" stroke-width="2.5"/><path d="M${x - s / 2} ${y - s / 2}l${s} ${s}M${x + s / 2} ${y - s / 2}l${-s} ${s}" stroke="#2a1a0c" stroke-width="2"/>`,
  ground = (d) => `<path d="${d}" fill="#8a7a4e" stroke="#2f3a1d" stroke-width="5" stroke-linejoin="round"/>`,
  lock = (x, y) =>
    `<path d="M${x - 7} ${y - 4}v-6q7-10 14 0v6" fill="none" stroke="#2a2617" stroke-width="4"/><rect x="${x - 11}" y="${y - 5}" width="22" height="18" rx="3" fill="#e0b64a" stroke="#2a2617" stroke-width="2.5"/><path d="M${x} ${y + 1}v6" stroke="#2a2617" stroke-width="4"/>`,
  weed = (x, y) =>
    `<g transform="translate(${x} ${y})" stroke="#1f2a12" stroke-width="2.5" stroke-linejoin="round"><path d="M-26 14q-12-18 4-24 4-18 22-16 20 0 22 18 14 6 4 22z" fill="#6f8f3a"/><path d="M-13 0q13-10 26 0-4 12-13 12T-13 0z" fill="#7c1f33"/><path d="M-9 0l4 6 4-7 4 7 4-6" fill="none" stroke="#efe6d0"/></g>`;
S.psyche = {
  list: "psyche",
  v: [0, 0, 800, 1010],
  z: 1.2,
  bz: 1.05,
  o: [1, 2, 3, 5, 7, 9, 10],
  base: () =>
    '<rect x="-50" y="-50" width="900" height="1110" fill="#3b4a28"/>' +
    '<path d="M506-50L496 90L512 210L500 330L510 470L498 600L514 740L502 880L512 1060H558L566 880L554 740L568 600L556 470L564 330L552 210L562 90L552-50z" fill="#0f0f10" stroke="#6b5d46" stroke-width="6" stroke-linejoin="round"/>' +
    ground("M50 330L290 326L296 506L52 510z") +
    ground("M306 326H490V560H306z") +
    ground("M340 800L440 782L486 830L470 890L380 902L330 860z") +
    ground("M578 92L786 86L790 340L580 344z") +
    ground("M640 840L786 834L790 950L636 954z") +
    roads(
      [
        "M400 470H60L36 560L44 680L110 760L210 740L280 800L400 846",
        "M400 470H660",
        "M660 470V320",
        "M660 470L752 500V866",
        "M752 744H612",
      ],
      24,
    ) +
    '<path d="M492 470H574" stroke="#2a2617" stroke-width="44"/><path d="M492 470H574" stroke="#a5713f" stroke-width="36"/><path d="M492 470H574" stroke="#5e3a1a" stroke-width="36" stroke-dasharray="3 8"/>' +
    // the gate with its chain and two locks
    '<g stroke="#2a2617" stroke-width="3"><rect x="336" y="206" width="26" height="124" fill="#b5ada0"/><rect x="438" y="206" width="26" height="124" fill="#b5ada0"/><path d="M326 210Q400 130 474 210z" fill="#cfc7b8"/><rect x="362" y="210" width="76" height="120" fill="#5d5470"/><path d="M400 210V330"/></g>' +
    '<path d="M362 236L438 304M438 236L362 304" stroke="#1c1a17" stroke-width="8"/><path d="M362 236L438 304M438 236L362 304" stroke="#a7adb3" stroke-width="5" stroke-dasharray="8 4"/>' +
    lock(400, 246) +
    lock(400, 294) +
    tent(76, 388, "#8a4a42", 38) +
    tent(174, 388, "#8a4a42", 38) +
    tent(256, 388, "#8a4a42", 30) +
    crate(106, 400, 18) +
    tent(686, 222, "#4f7294", 46) +
    crate(730, 318, 20) +
    crate(752, 330, 20) +
    crate(776, 326, 20) +
    // broken guns in the Hessian base
    '<g stroke="#1c2023" stroke-width="2.5"><path d="M660 928l34-16 6 12-34 16zM752 930l24-22 10 9-24 22z" fill="#6b737a"/></g>' +
    fire(678, 878, 0.8) +
    // open book in the air
    '<ellipse cx="448" cy="536" rx="24" ry="7" fill="#2f3a1d"/><path d="M448 520q-14-12-28-6v-24q14-6 28 6 14-12 28-6v24q-14-6-28 6z" fill="#efe6d0" stroke="#2a2617" stroke-width="2.5" stroke-linejoin="round"/><path d="M448 496v24" stroke="#2a2617" stroke-width="2.5"/>' +
    all(tree, [
      [30, 780], [100, 640], [150, 620], [210, 650], [260, 620], [330, 640], [390, 620], [450, 660], [130, 860], [60, 880], [210, 860], [270, 900], [120, 960], [300, 730], [470, 760], [30, 960],
      [610, 410], [784, 440], [790, 590], [600, 540], [780, 700], [600, 800], [780, 800], [600, 900], [600, 980], [220, 962], [390, 980], [460, 960],
    ]) +
    weed(704, 566) +
    man(150, 726, "#d9d3c2") +
    man(182, 720, "#7a5a86") +
    save(352, 520),
  side: [
    [[324, 470], [324, 378]],
    [[84, 470], [78, 414]],
    [[174, 470], [174, 414]],
    [[110, 760], [210, 740], [280, 800], [392, 838]],
    [[752, 744], [640, 744]],
    [[660, 330], [604, 330], [604, 178]],
    [[660, 330], [736, 300]],
  ],
  all: [
    [[420, 470], [60, 470], [36, 560], [44, 680], [110, 760], [140, 754]],
    [[420, 470], [660, 470], [752, 500], [752, 872]],
    [[660, 470], [660, 330], [686, 236]],
    [[400, 470], [400, 334]],
  ],
  lab: {
    0: [318, 262, "end", ["Tablet", "Shard !"]],
    1: [66, 288, "middle", ["Tablet", "Shard !"]],
    2: [186, 288, "middle", ["Mist", "Hi-Potion !"]],
    3: [380, 918, "middle", ["Tablet Shard !"]],
    4: [576, 676, "start", ["Lunar", "Whip !"]],
    5: [636, 122, "start", ["Barrel", "Blazer !"]],
    6: [790, 370, "end", ["Tablet Shard !"]],
  },
  mark: [
    [206, 700, 4, 146, 800, "middle", "The wounded"],
    [678, 538, 6, 668, 622, "middle", "Malboro"],
    [776, 852, 8, 714, 990, "middle", "Hessian base"],
    [722, 196, 11, 712, 250, "start", "Umbra"],
    [400, 190, 12, 400, 130, "middle", "Battlefield"],
  ],
  sub: [
    [24, 40, "FIRST VISIT", "start"],
    [24, 68, "West side, no fights", "start"],
    [576, 40, "SECOND VISIT", "start"],
    [576, 68, "East side", "start"],
    [170, 536, "Camp"],
    [352, 564, "Save"],
    [452, 566, "Start"],
    [534, 440, "Chasm"],
  ],
};
}

{
L.mtower = [
  ["Tablet Shard (behind the crystal)", 330, 904, "mtower", "t"],
  ["Smelling Salts x3", 66, 1016, "mtower", "c"],
  ["Tablet Shard (spiral stairs)", 440, 806, "mtower", "t"],
  ["Magicite", 750, 560, "mtower", "c"],
  ["Bullseye Mace", 50, 560, "mtower", "c"],
  ["Tablet Shard (foot of the balcony stairs)", 440, 556, "mtower", "t"],
  ["Azure Pot", 344, 412, "mtower", "g"],
  ["Tablet Shard (snow by the lift)", 628, 318, "mtower", "t"],
  ["Guarding Gown", 190, 62, "mtower", "c"],
];
const snow = (x, y, w, h) =>
    `<rect x="${x}" y="${y + 9}" width="${w}" height="${h}" fill="#0c0c0c"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#a9b7c0"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#tile)"/><path d="M${x} ${y + 8}q${w / 8}-12 ${w / 4} 0t${w / 4} 0 ${w / 4} 0 ${w / 4} 0v-8h${-w}z" fill="#e4edf2"/>`,
  // one flight of the spiral stairs
  flight = (x1, y1, x2, y2, back) =>
    `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="#0c0c0c" stroke-width="42" transform="translate(0 8)"/><path d="M${x1} ${y1}L${x2} ${y2}" stroke="${back ? "#8a7a54" : "#b7a473"}" stroke-width="40"/><path d="M${x1} ${y1}L${x2} ${y2}" stroke="#5e5238" stroke-opacity=".6" stroke-width="40" stroke-dasharray="3 9"/>`,
  gem = (x, y, s, c = "#8fd6ff") =>
    `<g transform="translate(${x} ${y})scale(${s})" stroke="#12384f" stroke-width="2.5" stroke-linejoin="round"><path d="M0-52L20-22 14 26 0 34-14 26-20-22z" fill="${c}"/><path d="M0-52L6-20 0 34-14 26-20-22z" fill="#e6f7ff" fill-opacity=".6" stroke="none"/></g>`,
  column = (x, y) =>
    `<g stroke="#2a2617" stroke-width="2.5"><rect x="${x - 9}" y="${y - 56}" width="18" height="56" fill="#d9d3c2"/><rect x="${x - 14}" y="${y - 62}" width="28" height="9" fill="#b5ada0"/><rect x="${x - 14}" y="${y - 4}" width="28" height="9" fill="#b5ada0"/></g>`,
  lift = (x, y) =>
    `<rect x="${x - 17}" y="${y - 13}" width="34" height="26" rx="4" fill="#5d7f94" stroke="#1c2a33" stroke-width="3"/>`,
  flakes = (a) => a.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="#cfdbe2"/>`).join("");
S.mtower = {
  list: "mtower",
  v: [0, 0, 800, 1170],
  z: 1.2,
  base: () =>
    // the tower wall behind the floors
    '<path d="M470 640H770V960H470z" fill="#2b2a2e" stroke="#4b4740" stroke-width="5"/><path d="M470 720H770M470 800H770M470 880H770" stroke="#3a383a" stroke-width="3"/>' +
    gem(30, 760, 1, "#5fa9c6") +
    gem(74, 790, 0.7, "#5fa9c6") +
    gem(780, 1110, 0.8, "#5fa9c6") +
    gem(26, 440, 0.8, "#5fa9c6") +
    flakes([[60, 480], [130, 500], [210, 470], [260, 500], [520, 480], [600, 460], [690, 490], [760, 470], [460, 250], [520, 270], [740, 260], [700, 240], [150, 440], [110, 380], [470, 470], [770, 400], [660, 420]]) +
    [
      // entrance hall
      [218, 944, 224, 150, 2],
      [306, 926, 48, 34, "s"],
      [268, 880, 124, 48, 1],
      [30, 992, 190, 48, 1],
      [440, 1000, 190, 48, 1],
      // stairs up from the balcony
      [376, 446, 48, 74, "s"],
      [310, 390, 190, 58, 1],
      [452, 340, 48, 52, "s"],
      // summit
      [150, 46, 330, 50, 1],
      [290, 94, 60, 42, "s"],
      [150, 134, 500, 86, 2],
    ]
      .map(slab)
      .join("") +
    flight(560, 1000, 520, 936, 1) +
    flight(520, 930, 716, 872) +
    flight(716, 866, 524, 808, 1) +
    flight(524, 802, 716, 744) +
    flight(716, 738, 560, 676, 1) +
    flight(560, 676, 560, 590) +
    slab([410, 780, 130, 50, 0]) +
    snow(14, 520, 772, 78) +
    snow(452, 294, 300, 50) +
    // railing of the balcony
    '<path d="M14 602H376M424 602H530M590 602H786" stroke="#6f7f8a" stroke-width="5"/>' +
    gem(330, 992, 1.15) +
    column(234, 100) +
    column(390, 100) +
    column(446, 100) +
    `<path d="M716 306V160H606" fill="none" stroke="${RED}" stroke-width="7.5" stroke-dasharray="12 9"/>` +
    lift(716, 318) +
    lift(600, 160) +
    // open book in the air
    '<ellipse cx="320" cy="206" rx="24" ry="6" fill="#5e5238"/><path d="M320 196q-14-12-28-6v-24q14-6 28 6 14-12 28-6v24q-14-6-28 6z" fill="#efe6d0" stroke="#2a2617" stroke-width="2.5" stroke-linejoin="round"/><path d="M320 172v24" stroke="#2a2617" stroke-width="2.5"/>' +
    save(252, 1076) +
    save(500, 204),
  side: [
    [[330, 1044], [244, 1044], [244, 966], [330, 966], [330, 926]],
    [[244, 1016], [92, 1016]],
    [[524, 806], [466, 806]],
    [[560, 562], [724, 562]],
    [[400, 562], [76, 562]],
    [[320, 160], [320, 72], [218, 72]],
  ],
  all: [
    [[330, 1130], [330, 1044], [416, 1044], [416, 1024], [556, 1024], [520, 936], [716, 872], [524, 806], [716, 744], [560, 676], [560, 562], [400, 562], [400, 418], [476, 418], [476, 318], [700, 318]],
    [[582, 160], [356, 160]],
  ],
  lab: {
    0: [402, 900, "start", ["Tablet", "Shard"]],
    1: [66, 1082, "middle", ["Smelling", "Salts x3"]],
    2: [402, 800, "end", ["Tablet", "Shard"]],
    3: [784, 636, "end", ["Magicite"]],
    4: [16, 636, "start", ["Bullseye Mace"]],
    5: [340, 636, "start", ["Tablet Shard"]],
    6: [296, 406, "end", ["Azure", "Pot"]],
    7: [628, 270, "middle", ["Tablet Shard"]],
    8: [136, 60, "end", ["Guarding", "Gown"]],
  },
  mark: [[352, 140, 10, 320, 256, "middle", "Fina's Psyche"]],
  sub: [
    [330, 1158, "Start"],
    [208, 1088, "Save", "end"],
    [452, 1078, "Entrance hall", "start"],
    [440, 700, "Spiral stairs", "end"],
    [16, 504, "Snowy balcony", "start"],
    [500, 238, "Save"],
    [728, 230, "Lift", "start"],
    [664, 134, "Summit", "start"],
  ],
};
}

{
L.battle = [];
const bloom = (x, y) =>
    `<circle cx="${x}" cy="${y - 8}" r="30" fill="#ff4a4a" opacity=".22"/><circle cx="${x}" cy="${y - 8}" r="19" fill="#ff6a5a" opacity=".3"/><path d="M${x} ${y + 14}V${y - 4}" stroke="#2f5a2a" stroke-width="4"/><g fill="#ff3b46" stroke="#5c0a14" stroke-width="2">${[0, 72, 144, 216, 288].map((a) => `<ellipse cx="${x}" cy="${y - 17}" rx="6" ry="9" transform="rotate(${a} ${x} ${y - 8})"/>`).join("")}</g><circle cx="${x}" cy="${y - 8}" r="4" fill="#ffd45e"/>`,
  bud = (x, y) => `<path d="M${x} ${y + 7}v-9" stroke="#3a4a2a" stroke-width="2.5"/><circle cx="${x}" cy="${y - 4}" r="4.5" fill="#b8323c"/>`,
  sword = (x, y, a = 0) =>
    `<g transform="translate(${x} ${y})rotate(${a})"><path d="M0 4V-32" stroke="#1c1a17" stroke-width="9"/><path d="M0 4V-32" stroke="#aeb6ba" stroke-width="5"/><path d="M-11-30H11M0-30V-44" stroke="#1c1a17" stroke-width="8"/><path d="M-10-30H10M0-30V-43" stroke="#8a5a34" stroke-width="4"/><ellipse cy="5" rx="11" ry="4" fill="#33251f"/></g>`,
  wreck = (x, y) =>
    `<g transform="translate(${x} ${y})rotate(-14)" stroke="#1c2023" stroke-width="2.5"><path d="M-14 12l-6 14M14 12l10 12M-22-6l-18 10" fill="none" stroke-width="6"/><rect x="-24" y="-18" width="48" height="32" rx="5" fill="#66706f"/><circle cx="4" cy="-3" r="7" fill="#2a2e30"/><path d="M-18-12l12 8M14 6l6-12" stroke-width="2"/></g>`,
  pit = (x, y, r) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.42}" fill="#33251f"/><ellipse cx="${x}" cy="${y + 4}" rx="${r * 0.72}" ry="${r * 0.26}" fill="#241a17"/>`,
  gem = (x, y, s = 1) =>
    `<g transform="translate(${x} ${y})scale(${s})" stroke="#12384f" stroke-width="2.5" stroke-linejoin="round"><path d="M-14 0L-18-44-4-76 12-48 14 0z" fill="#8fd6ff"/><path d="M-4-76L-2 0H14L12-48z" fill="#4f9fc4"/></g>`,
  P = "M150 960V880H400Q450 880 450 830V760Q450 720 400 720H190Q140 720 140 670V580Q140 530 190 530H330Q380 530 380 480V430Q380 390 330 390H240Q200 390 200 350V170";
S.battle = {
  list: "battle",
  v: [0, 0, 800, 1000],
  z: 1.3,
  bz: 1.25,
  base: () =>
    '<rect x="-50" y="-50" width="900" height="1100" fill="#4a3a33"/>' +
    '<path d="M-50 640Q200 600 420 660T850 640V1050H-50z" fill="#54423a"/>' +
    pit(60, 790, 40) + pit(330, 800, 46) + pit(560, 760, 44) + pit(280, 620, 44) + pit(60, 440, 40) + pit(670, 900, 60) + pit(330, 280, 40) +
    `<g fill="none" stroke-linejoin="round" stroke-linecap="round"><path d="${P}" stroke="#2a1f1b" stroke-width="51"/><path d="${P}" stroke="#a08765" stroke-width="42"/></g>` +
    '<ellipse cx="200" cy="164" rx="120" ry="72" fill="#2a1f1b"/><ellipse cx="200" cy="158" rx="116" ry="68" fill="#a08765"/>' +
    all(bud, [[40, 700], [90, 850], [230, 830], [250, 950], [330, 940], [420, 940], [520, 860], [600, 830], [740, 800], [720, 720], [600, 700], [520, 700], [360, 670], [90, 520], [40, 600], [300, 480], [60, 340], [110, 300], [420, 590], [430, 390], [40, 240], [370, 200], [50, 100], [340, 80], [90, 60], [280, 60], [620, 960], [760, 940], [500, 970]]) +
    // the gate of the Psyche
    '<g stroke="#1c1a17" stroke-width="3"><path d="M88 1000V888q62-62 124 0v112h-26V914q-36-34-72 0v86z" fill="#b5ada0"/><path d="M114 914q36-34 72 0" fill="none"/></g>' +
    sword(260, 800, 12) + sword(470, 940, -10) + sword(70, 640, 10) + sword(262, 480, -12) + sword(300, 330, 8) + sword(60, 190, 8) + sword(720, 850, 14) + sword(400, 640, -8) + sword(92, 128, -14) + sword(320, 120, 12) +
    wreck(620, 800) + wreck(70, 390) + wreck(240, 690 - 60) +
    bloom(560, 890) + bloom(330, 668) + bloom(52, 560) + bloom(430, 340) +
    save(340, 412) +
    // Archwitch Fina
    '<g transform="translate(200 146)scale(1.7)" stroke="#1c1218" stroke-width="2" stroke-linejoin="round"><path d="M-15 16q0-22 15-24 15 2 15 24z" fill="#3a2a4a"/><path d="M-10 12q-6-34 10-34t10 34z" fill="#e6dccb"/><circle cy="-10" r="7" fill="#eed6b0"/><path d="M-15-15H15L4-20 1-34-6-20z" fill="#4a2a5a"/></g>' +
    // the tower, in the snow
    '<rect x="474" y="16" width="312" height="610" rx="10" fill="#33505f" stroke="#93a7b3" stroke-width="4"/><path d="M476 540Q560 500 640 520T784 510V616q0 8-8 8H484q-8 0-8-8z" fill="#d3e0e7"/>' +
    gem(508, 566, 0.9) + gem(752, 566, 0.9) +
    '<g stroke="#2a2617" stroke-width="3"><path d="M566 560L578 236H690L702 560z" fill="#a39a88"/><path d="M634 236H690L702 560H640z" fill="#857c6c" stroke="none"/><path d="M566 560L578 236H690L702 560z" fill="none"/></g>' +
    '<path d="M576 300l116 40M573 380l123 42M570 460l130 44" stroke="#5f5749" stroke-width="7"/>' +
    '<path d="M618 270q12-14 24 0v24h-24zM620 356q12-14 24 0v24h-24zM618 440q12-14 24 0v24h-24zM612 560v-36q22-24 44 0v36z" fill="#241f1a" stroke="#2a2617" stroke-width="2"/>' +
    gem(540, 596) + gem(728, 598, 1.05) + gem(690, 612, 0.6) + gem(586, 614, 0.6) +
    '<ellipse cx="634" cy="222" rx="126" ry="46" fill="#0c0c0c"/><ellipse cx="634" cy="210" rx="126" ry="46" fill="#cbb988" stroke="#6e6345" stroke-width="4"/><ellipse cx="634" cy="210" rx="98" ry="33" fill="none" stroke="#a99668" stroke-width="4"/>' +
    save(552, 216) +
    // Tellus
    '<g transform="translate(674 184)scale(1.7)" stroke="#1c1a17" stroke-width="2" stroke-linejoin="round"><path d="M-17 18q-4-26 17-28 21 2 17 28z" fill="#8a6a34"/><path d="M-19-4q0-9 9-8M19-4q0-9-9-8" fill="#c9a24a" stroke-width="4"/><circle cy="-14" r="8" fill="#eed6b0"/><path d="M-8-16q8-12 16 0" fill="#c9a24a"/></g>' +
    `<path d="M322 158H520" stroke="#161616" stroke-width="11"/><path d="M322 158H520" stroke="${RED}" stroke-width="7.5" stroke-dasharray="14 10"/><path d="M506 146L528 158 506 170z" fill="${RED}" stroke="#161616" stroke-width="2.5"/>`,
  side: [
    [[430, 868], [528, 886]],
    [[330, 720], [330, 692]],
    [[140, 580], [84, 566]],
    [[374, 410], [406, 366]],
  ],
  all: [[[150, 960], [150, 880], [400, 880], [438, 862], [450, 830], [450, 760], [436, 732], [400, 720], [190, 720], [154, 706], [140, 670], [140, 580], [154, 544], [190, 530], [330, 530], [366, 516], [380, 480], [380, 430], [366, 402], [330, 390], [240, 390], [212, 378], [200, 350], [200, 196]]],
  lab: {},
  mark: [
    [236, 112, 1, 200, 50, "middle", "Archwitch Fina"],
    [712, 150, 2, 690, 116, "middle", "Tellus"],
  ],
  sub: [
    [226, 960, "Start, from the Psyche", "start"],
    [580, 930, "Red flowers", "middle"],
    [340, 456, "Save"],
    [552, 256, "Save"],
    [630, 50, "Top of the tower"],
    [630, 656, "Tower of Mysidia"],
    [420, 196, "By story"],
  ],
};
}

{
L.trips = [
  ["Victoria", 246, 1052, "trips", "v"],
  ["Amelia", 604, 1052, "trips", "v"],
];
const land = (d, c = "#4a5a31") =>
    `<path d="${d}" fill="${c}" stroke="#6f5f38" stroke-width="5" stroke-linejoin="round"/>`,
  span = (x, y, r = 0) =>
    `<g transform="translate(${x} ${y})rotate(${r})"><path d="M-34 0H34" stroke="#3d6d86" stroke-width="44"/><path d="M-32 0H32" stroke="#2a2617" stroke-width="28"/><path d="M-32 0H32" stroke="#b5ada0" stroke-width="20"/><path d="M-32 0H32" stroke="#6f695f" stroke-width="20" stroke-dasharray="3 11"/></g>`,
  cave = (x, y, s = 38) =>
    peak(x, y, s) + `<path d="M${x - 13} ${y}v-13q13-17 26 0v13z" fill="#161616" stroke="#2a2617" stroke-width="2.5"/>`,
  fort = (x, y, c, roof) =>
    `<g transform="translate(${x} ${y})" stroke="#2a2617" stroke-width="2.5"><path d="M-44 26V-22h16v10h14v-24h28v24h14v-10h16v48z" fill="${c}"/>${roof ? `<path d="M-50-22l14-24 14 24zM-20-36l20-28 20 28zM22-22l14-24 14 24z" fill="${roof}"/>` : ""}<path d="M-10 26V8q10-12 20 0v18z" fill="#4a2a1a"/></g>`,
  ship = (x, y) =>
    `<g transform="translate(${x} ${y})" stroke="#1c0f08" stroke-width="2.5" stroke-linejoin="round"><path d="M-50-14q8 34 34 34h36q26 0 34-38-16 10-34 10h-46q-14 0-24-6z" fill="#7a4a24"/><path d="M-22-8V-34M22-8V-34"/><ellipse cy="-42" rx="50" ry="17" fill="#d6d2bc"/><path d="M-50-42H50M-18-58q-8 16 0 32M18-58q8 16 0 32" fill="none"/><path d="M-50-2l-14-10v22z" fill="#a5444a"/></g>`;
S.trips = {
  list: "trips",
  v: [0, 0, 800, 1160],
  z: 1.2,
  bz: 1.05,
  o: [3, 10],
  base: () =>
    '<rect x="-50" y="-50" width="900" height="1260" fill="#3d6d86"/><path d="M340 60h34M346 230h34M130 430h40M560 560h40M700 620h44M640 760h46M150 700h40M400 1110h36M30 850h30M210 610h30" stroke="#7fb0c4" stroke-width="3" stroke-linecap="round"/>' +
    // Dirnado
    land("M50 110L130 60L190 80L240 40L300 90L320 200L308 330L210 352L130 340L40 320L28 220z", "#5a7038") +
    // Grandshelt, desert in the west
    land("M400 70L520 40L650 60L760 90L786 190L770 320L680 352L540 340L420 346L390 230z") +
    '<path d="M400 70L520 40L556 46L570 130L540 220L560 341L540 340L420 346L390 230z" fill="#a58f5c"/>' +
    // Felicitas and Kolobos
    land("M560 412L650 400L664 452L620 486L562 470z") +
    land("M690 398L744 400L748 470L690 476z") +
    // Olderion and its two small islands
    land("M270 560L360 530L470 540L560 590L580 680L520 750L400 742L300 760L254 680z") +
    land("M262 478L304 470L314 500L280 512z") +
    land("M356 470L430 464L440 504L380 514z") +
    // Zoldaad
    land("M480 850L600 822L740 840L784 920L770 1060L700 1126L540 1120L486 1040L470 930z", "#8a7a4e") +
    // Mysidia and the island in the north-east
    land("M30 940L130 916L260 930L360 980L370 1070L300 1120L130 1130L40 1080z", "#dfe6ea") +
    land("M206 844L290 820L352 838L346 884L260 896L210 884z", "#dfe6ea") +
    all(peak, [[80, 160, 28], [250, 130, 30], [500, 110, 28], [640, 330, 30], [500, 720, 28], [690, 900, 28], [300, 1090, 28], [116, 1108, 24]]) +
    all(tree, [[90, 230], [120, 200], [60, 290], [600, 200], [630, 230], [610, 290], [540, 620], [380, 590], [300, 590], [450, 730]]) +
    span(236, 200, -30) +
    span(608, 108, 20) +
    span(330, 712, 0) +
    span(704, 1058, 0) +
    span(676, 426, 0) +
    // Dilmagia
    '<g stroke="#2a2617" stroke-width="2.5"><path d="M176 262V232h12v30z" fill="#8b4a3a"/><path d="M108 306V268l22-16v16l22-16v16l22-16v16h26v38z" fill="#b5ada0"/><path d="M142 306v-20h20v20z" fill="#3a4048"/></g>' +
    // Oblivion Palace
    '<path d="M432 306V270h12l22-26 22 26h12v36z" fill="#6d5a94" stroke="#2a2617" stroke-width="2.5"/><path d="M457 306v-16q9-12 18 0v16z" fill="#2a2617"/>' +
    fort(692, 176, "#cdbca8") +
    // Colosseum
    '<g stroke="#2a2617" stroke-width="2.5"><path d="M684 270v24q0 18 38 18t38-18v-24z" fill="#b5a184"/><ellipse cx="722" cy="270" rx="38" ry="15" fill="#d8c48f"/><path d="M698 304v-12M714 308v-12M730 308v-12M746 304v-12" stroke-width="5"/></g>' +
    house(606, 460, 54, "#3f7fc0") +
    // Olderion
    '<g stroke="#2a2617" stroke-width="2.5"><path d="M414 690v-30h14v-22q12-18 24 0v8h16v-18q12-22 26 0v32h14v30q-44 26-94 0z" fill="#e4e2d6"/><path d="M427 640q13-26 26 0zM467 630q14-30 28 0z" fill="#3f8fc0"/><path d="M451 700v-18q10-13 20 0v18z" fill="#5a4a34"/></g>' +
    // Waterfall Way
    '<path d="M284 668V624l14-12h64l14 12v44z" fill="#8b7a5e" stroke="#2a2617" stroke-width="2.5"/><path d="M294 620v48M306 616v52M354 616v52M366 620v48" stroke="#bfe0ee" stroke-width="6"/><path d="M318 668v-22q12-15 24 0v22z" fill="#161616" stroke="#2a2617" stroke-width="2.5"/>' +
    cave(394, 498, 30) +
    fort(544, 944, "#9aa0a6", "#5f4a52") +
    house(728, 986, 66, "#8b4a3a") +
    // Mysidia: shrine, city, cave
    '<g stroke="#2a2617" stroke-width="2.5"><path d="M52 1010v-34h52v34z" fill="#cfd9da"/><path d="M44 978l34-26 34 26z" fill="#6d5a94"/><path d="M70 1010v-18q8-10 16 0v18z" fill="#2a2617"/></g>' +
    fort(184, 1056, "#c9b7d6", "#4f6fa0") +
    cave(312, 872, 32) +
    '<g fill="#22242a" stroke="#0c0c0c" stroke-width="2"><path d="M220 874q10-12 24-6l14-4-6 10q-8 8-32 0z"/></g>' +
    ship(66, 610),
  side: [
    [[60, 470], [120, 420], [218, 226]],
    [[664, 160], [630, 124]],
    [[320, 676], [326, 696]],
    [[592, 944], [660, 1010], [688, 1040]],
    [[776, 420], [708, 426]],
    [[178, 432], [340, 432], [376, 462]],
    [[244, 860], [284, 866]],
  ],
  all: [
    [[156, 1036], [112, 1000]],
    [[90, 948], [212, 872]],
    [[242, 890], [246, 1024]],
    [[196, 1010], [130, 850], [62, 740], [60, 470], [178, 432], [420, 400], [462, 318]],
    [[508, 280], [640, 200]],
    [[740, 180], [780, 240], [780, 520], [620, 610], [518, 650]],
    [[500, 700], [600, 780], [560, 876]],
    [[520, 890], [440, 790], [344, 676]],
    [[314, 676], [390, 830], [430, 1010], [574, 1052]],
  ],
  lab: {
    0: [276, 1072, "start", ["Victoria"]],
    1: [604, 1092, "middle", ["Amelia"]],
  },
  mark: [
    [78, 946, 1, 20, 916, "start", "Shrine"],
    [226, 848, 2, 180, 944, "start", "Black Lizards"],
    [486, 246, 4, 470, 232, "end", "Palace"],
    [728, 146, 5, 768, 121, "end", "Last Respite"],
    [752, 262, 6, 716, 346, "middle", "Colosseum"],
    [508, 622, 7, 520, 600, "start", "Inn"],
    [574, 896, 8, 594, 890, "start", "Castle"],
    [330, 614, 9, 266, 556, "start", "Waterfall Way"],
    [104, 552, 11, 130, 580, "start", "Gilgamesh"],
    [246, 172, 12, 210, 148, "middle", "Bridge"],
    [604, 82, 13, 584, 74, "end", "Bridge"],
    [358, 706, 14, 330, 760, "middle", "Bridge"],
    [736, 1050, 15, 700, 1104, "middle", "Bridge"],
    [676, 402, 16, 660, 516, "middle", "Kolobos Bridge"],
    [420, 474, 17, 440, 460, "start", "Malboro"],
    [336, 838, 18, 330, 800, "end", "Tartarosaurus"],
  ],
  sub: [
    [160, 384, "Dirnado"],
    [470, 34, "Grandshelt", "end"],
    [590, 720, "Olderion", "start"],
    [640, 812, "Zoldaad"],
    [200, 1152, "Mysidia"],
    [130, 606, "on your airship", "start"],
    [152, 330, "Dilmagia"],
    [790, 1010, "Mozul", "end"],
  ],
};
}
