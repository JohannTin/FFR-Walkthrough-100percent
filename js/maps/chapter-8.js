// Chapter 8 maps, in guide order. L holds the pickups and S holds the drawings.

{
L.hope8 = [
  ["Knight's Medallion", 386, 608, "hope8", "g"],
  ["High-Power Generator", 619, 865, "hope8", "g"],
  ["Magicite Cryst", 690, 774, "hope8", "s"],
  ["Dark Rosary", 267, 370, "hope8", "s"],
  ["Evil Eye", 56, 520, "hope8", "s"],
  ["Mastery Pendant", 396, 131, "hope8", "s"],
  ["Sephiroth", 529, 137, "hope8", "v"],
];
const coast = (d, color) => `<path d="${d}" fill="${color}" stroke="#263a31" stroke-width="6" stroke-linejoin="round"/>`;
const ship = (x, y) =>
  `<g transform="translate(${x} ${y})" stroke="#30241b" stroke-width="3" stroke-linejoin="round"><path d="M-24 -12h49l-9 18h-32z" fill="#a96c3e"/><path d="M0 -14v-28l19 17H0" fill="#e5d3aa"/><path d="M-20 15h42" stroke="#9cd2e4" stroke-linecap="round"/></g>`;
const tower = (x, y) =>
  `<g transform="translate(${x} ${y})" stroke="#273a59" stroke-width="3" stroke-linejoin="round"><path d="M-33 23l12-41 13 15 8-68L13-15l14-23 11 61z" fill="#a9c5df"/><path d="M0-71v94l13-38z" fill="#e1f6ff"/></g>`;
S.hope8 = {
  list: "hope8",
  v: [0, 0, 800, 960],
  z: 1.25,
  bz: 1.14,
  o: [5, 6, 7, 8, 9, 10, 11],
  base: () =>
    '<rect width="800" height="960" fill="#3c6d88"/>' +
    '<path d="M68 135h51m90 61h31m396-95h65M98 617h41m56 89h53m-57 123h33m269-257h27m165-80h49m7 401h42" fill="none" stroke="#81b2c6" stroke-width="3" stroke-linecap="round"/>' +
    coast("M340 257l79-91 123 12 57-19 144 39 52 122-52 73-118-17-60 42-168-37z", "#68804d") +
    '<path d="M349 258l72-83 101 9-20 96-73 95-28-2z" fill="#ac9063"/>' +
    coast("M26 260l44-83 65 19 45 92-30 145-62 19-65-66z", "#5c724d") +
    coast("M471 528l57-81 145-15 69 33 10 117-117 52-118-18z", "#78905a") +
    '<path d="M553 498q42-35 110-18t56 55q-24 32-86 6t-80-43z" fill="#4b8ba4" stroke="#435f50" stroke-width="4"/>' +
    coast("M321 774l57-43 122-19 81 45 30 45-36 30-97-13-77 35-71-30z", "#9eaab3") +
    '<path d="M359 785l49-33 96-29 63 38-40 22-63-12-78 44z" fill="#e0e5e7"/>' +
    '<ellipse cx="522" cy="146" rx="38" ry="17" fill="#22495c"/><path d="M490 148q17-18 41-13t22 15q-8 9-24 4" fill="none" stroke="#bddbea" stroke-width="4"/>' +
    all(peak, [[65, 290, 24], [101, 307, 24], [365, 789, 20], [402, 762, 23], [551, 769, 20]]) +
    all(tree, [[158, 347], [737, 289], [700, 365], [524, 541], [556, 602], [725, 576]]) +
    house(640, 254, 72, "#7f4c47") + house(763, 340, 42, "#a67b59") +
    peak(107, 418, 30) + '<path d="M97 418v-7q10-15 20 0v7z" fill="#242522"/>' +
    tower(274, 534) + ship(225, 581) + ship(593, 873),
  all: [[[226, 595], [274, 548]]],
  side: [
    [[229, 581], [307, 469], [632, 259], [754, 346], [675, 513], [394, 596]],
    [[385, 620], [464, 669], [619, 838]],
    [[636, 838], [675, 796]],
    [[368, 589], [272, 389]],
    [[360, 615], [74, 520]],
    [[348, 530], [365, 175], [380, 145]],
    [[391, 178], [510, 148]],
    [[218, 559], [120, 429]],
  ],
  lab: {
    0: [412, 627, "start", ["Knight's", "Medallion"]],
    1: [785, 890, "end", ["High-Power", "Generator"]],
    2: [786, 734, "end", ["Magicite Cryst"]],
    3: [250, 372, "end", ["Dark Rosary"]],
    4: [28, 576, "start", ["Evil Eye"]],
    5: [378, 62, "middle", ["Mastery", "Pendant"]],
    6: [557, 156, "start", ["Sephiroth"]],
  },
  mark: [
    [222, 554, 1, 202, 631, "end", "Raegen"],
    [621, 247, 2, 592, 211, "middle", "Grandshelt"],
    [771, 310, 3, 746, 338, "end", "Mitra"],
    [649, 509, 4, 635, 574, "middle", "Waterfall Way"],
    [102, 394, 12, 129, 440, "start", "Dragon's Maw"],
    [261, 495, 13, 296, 473, "start", "Crystal Tower"],
  ],
  sub: [
    [72, 226, "Pharm", "start"],
    [561, 102, "Whirlpool Hollow", "start"],
    [553, 468, "Olderion"],
    [435, 811, "Mysidia"],
    [575, 925, "Merchant ship"],
  ],
};
}

{
L.maw8 = [
  ["Analysis Hammer", 165, 833, "maw8", "c"],
  ["Chef's Knife x3", 664, 736, "maw8", "c"],
  ["Tablet Shard", 426, 590, "maw8", "t"],
  ["Elixir x2", 667, 531, "maw8", "c"],
  ["Excalibur", 131, 469, "maw8", "c"],
  ["Sniper's Eye", 637, 412, "maw8", "c"],
  ["Masamune", 130, 322, "maw8", "c"],
  ["Magicite Cryst", 682, 195, "maw8", "c"],
  ["Megalixir", 391, 71, "maw8", "s"],
];
const rock = (d, c) => `<path d="${d}" fill="${c}" stroke="#20242b" stroke-width="6" stroke-linejoin="round"/>`;
const floor = (paths, width) => paths.map(d =>
  `<path d="${d}" fill="none" stroke="#40404a" stroke-width="${width + 14}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#8f8493" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`
).join("");
S.maw8 = {
  list: "maw8",
  v: [0, 0, 800, 1120],
  z: 1.26,
  bz: 1.12,
  o: [2, 3, 5, 6, 7, 8, 9, 10, 11],
  base: () =>
    '<rect width="800" height="1120" fill="#282735"/>' +
    '<path d="M0 0h800v154H0z" fill="#3e6e84"/>' +
    rock("M228 83L254 35l131-26 134 16 74 54-57 53-174 25-111-27z", "#688153") +
    rock("M9 175l152 26 118 125-51 177-18 137 87 113-63 124-86 40-20 202H9z", "#494553") +
    rock("M793 176l-180 48-55 99 17 205-48 118 63 101-75 125 67 114-7 133h218z", "#52495a") +
    '<path d="M23 755q133-40 249-25t240 2 267 28v54q-96-53-212-45t-226 16-318 18z" fill="#314e66" opacity=".75"/>' +
    floor([
      "M410 1082V925L372 859V799L415 740V672L389 626V542L362 488V445L418 394V334L404 268V161L420 123",
      "M372 849H171",
      "M415 748H660",
      "M390 558H659",
      "M365 475H136",
      "M412 421H636",
      "M418 334H133",
      "M404 260H582L676 201",
    ], 42) +
    '<path d="M392 805l43-59" stroke="#584b45" stroke-width="49"/><path d="M392 805l43-59" stroke="#b7a593" stroke-width="39" stroke-dasharray="5 5"/>' +
    all(peak, [[103, 628, 35], [46, 684, 27], [718, 857, 38], [715, 328, 28], [702, 985, 38], [105, 963, 32], [112, 233, 31]]) +
    all(tree, [[283, 97], [315, 74], [454, 55], [509, 101], [546, 95]]) +
    save(474, 1070) + save(467, 694) + save(467, 160) +
    beast(384, 939) +
    '<g fill="#7d94aa" stroke="#28323a" stroke-width="4"><path d="M367 644l12-25h37l11 25-15 21h-32z"/><circle cx="397" cy="638" r="9" fill="#e26a44"/></g>',
  all: [
    [[410, 1082], [410, 925], [372, 859], [372, 799], [415, 740], [415, 672], [389, 626], [389, 542], [362, 488], [362, 445], [418, 394], [418, 334], [404, 268], [404, 163], [420, 123], [393, 98]],
  ],
  side: [
    [[372, 846], [185, 846]],
    [[415, 735], [641, 735]],
    [[389, 592], [403, 592]],
    [[389, 544], [647, 544]],
    [[363, 470], [153, 470]],
    [[414, 413], [617, 413]],
    [[418, 325], [151, 325]],
    [[404, 258], [582, 258], [654, 213]],
  ],
  lab: {
    0: [166, 892, "middle", ["Analysis", "Hammer"]],
    1: [667, 688, "middle", ["Chef's Knife x3"]],
    2: [471, 592, "start", ["Tablet Shard"]],
    3: [673, 493, "middle", ["Elixir x2"]],
    4: [128, 518, "middle", ["Excalibur"]],
    5: [637, 357, "middle", ["Sniper's Eye"]],
    6: [128, 280, "middle", ["Masamune"]],
    7: [687, 164, "middle", ["Magicite Cryst"]],
    8: [390, 35, "middle", ["Megalixir"]],
  },
  mark: [
    [418, 908, 1, 450, 938, "start", "Intangir"],
    [367, 639, 4, 340, 654, "end", "Rogue Magitek Weapon"],
  ],
  sub: [
    [555, 90, "Island", "end"],
    [475, 196, "Save", "start"],
    [398, 766, "Bridge", "end"],
    [498, 703, "Save", "start"],
    [347, 1096, "Entrance", "end"],
    [505, 1078, "Save", "start"],
  ],
};
}

{
L.crystal8 = [
  ["Tablet Shard (first fork)", 703, 1068, "crystal8", "t"],
  ["Tablet Shard (lower left branch)", 105, 1079, "crystal8", "t"],
  ["Pilebunker", 113, 957, "crystal8", "c"],
  ["Apocalypse", 591, 914, "crystal8", "c"],
  ["Pearly Pot (down the ramp)", 730, 931, "crystal8", "g"],
  ["Chef's Knife x2", 86, 854, "crystal8", "c"],
  ["Laevateinn", 102, 763, "crystal8", "c"],
  ["Megalixir", 242, 763, "crystal8", "c"],
  ["Pearly Pot (above the right staircase)", 721, 778, "crystal8", "g"],
  ["Ancient Katana", 625, 727, "crystal8", "c"],
  ["Book of Eibon", 688, 542, "crystal8", "c"],
  ["Tablet Shard (hidden bridge)", 87, 454, "crystal8", "t"],
  ["Hastur Long Barrel", 692, 385, "crystal8", "c"],
  ["Dragon Whisker", 285, 355, "crystal8", "c"],
  ["Faerie Bow", 177, 173, "crystal8", "c"],
  ["Magicite Cryst", 641, 169, "crystal8", "c"],
];
const platform = (x, y, w, h) =>
  `<path d="M${x + 10} ${y}h${w - 20}l10 9v${h - 18}l-10 9h-${w - 20}l-10-9v-${h - 18}z" fill="#786e9c" stroke="#39324f" stroke-width="4"/><path d="M${x + 13} ${y + 8}h${w - 26}" stroke="#b0a1c6" stroke-width="3"/>`;
const column = (x, y, h) =>
  `<path d="M${x - 12} ${y}l3-${h - 12} 10-12 10 12 1 ${h - 12}z" fill="#9ca8d2" stroke="#605a7b" stroke-width="3"/><path d="M${x + 1} ${y - h}v${h}" stroke="#cad3e8" stroke-width="2"/>`;
const bridge = (d) => `<path d="${d}" fill="none" stroke="#373147" stroke-width="37" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#84799c" stroke-width="30" stroke-linejoin="round"/>`;
const hidden = (d) => `<path d="${d}" fill="none" stroke="#879dae" stroke-width="19" stroke-linejoin="round" stroke-dasharray="10 8"/>`;
const portal = (x, y) =>
  `<ellipse cx="${x}" cy="${y}" rx="28" ry="13" fill="#eeeafd" stroke="#a6a1d1" stroke-width="4"/><ellipse cx="${x}" cy="${y}" rx="16" ry="6" fill="#b9dfea"/>`;
S.crystal8 = {
  list: "crystal8",
  v: [0, 0, 800, 1180],
  z: 1.17,
  bz: 1.04,
  o: [1, 2, 3, 4, 5, 6, 8, 9, 10, 11, 13, 14, 15, 16, 17, 18],
  base: () =>
    '<rect width="800" height="1180" fill="#262537"/><path d="M25 1175V730M775 1175V730M28 263V34M771 263V34" stroke="#635879" stroke-width="8"/>' +
    bridge("M401 1145v-129l-31-67v-82l43-41v-95l-13-61 M401 1038h297 M389 992H109v86 M109 992v-44 M374 943h234l115-22 M370 870H91 M413 808H105v-55 M239 808v-53 M413 784h302 M414 723h217 M406 222v-134 M406 170H169 M406 170h236") +
    all(platform, [
      [331, 1080, 138, 77], [638, 1034, 128, 64], [65, 1039, 134, 62], [66, 930, 114, 48],
      [551, 891, 214, 62], [53, 829, 106, 50], [355, 853, 94, 51], [60, 742, 235, 60],
      [684, 748, 79, 55], [535, 702, 131, 49], [351, 691, 105, 48],
      [364, 636, 72, 37], [358, 572, 84, 45], [344, 507, 112, 47],
      [641, 520, 102, 48], [44, 428, 92, 55], [633, 359, 113, 49], [248, 332, 79, 45],
      [103, 130, 594, 96], [340, 67, 130, 49],
    ]) +
    hidden("M400 641v-61l-28-25 28-31v-49l89 1v-77l-22-72H125v-72h281v-37 M443 529h237v16 M400 475H89v-24 M489 399h195v-14 M272 327v34") +
    '<path d="M387 655h26m-26-66h26m-26-60h26" stroke="#d2d4eb" stroke-width="24" stroke-linecap="square"/>' +
    all(column, [[70, 1004, 41], [743, 1068, 37], [700, 901, 29], [313, 763, 42], [469, 712, 40], [686, 222, 61], [117, 211, 48], [232, 182, 34]]) +
    save(465, 1122) + save(540, 727) + save(476, 194) +
    portal(412, 862) + portal(404, 91) +
    beast(398, 716),
  all: [
    [[400, 1145], [400, 1038], [370, 970], [370, 879], [412, 862], [412, 794], [412, 724], [400, 667]],
    [[400, 648], [400, 585], [372, 557], [400, 529], [400, 475], [489, 475], [489, 399], [467, 327], [125, 327], [125, 255], [406, 255], [406, 224], [406, 95]],
  ],
  side: [
    [[400, 1041], [494, 1070], [674, 1070]],
    [[399, 1018], [363, 993], [109, 993], [109, 1056]],
    [[109, 985], [109, 975]],
    [[370, 944], [563, 944], [585, 928]],
    [[590, 944], [703, 930]],
    [[370, 869], [109, 858]],
    [[412, 799], [278, 799], [246, 771]],
    [[277, 790], [118, 781]],
    [[412, 789], [693, 780]],
    [[412, 724], [597, 724]],
    [[442, 529], [670, 529]],
    [[399, 475], [109, 457]],
    [[486, 398], [665, 387]],
    [[279, 326], [282, 344]],
    [[407, 170], [205, 172]],
    [[407, 170], [615, 169]],
  ],
  lab: {
    0: [702, 1125, "middle", ["Tablet Shard"]],
    1: [126, 1132, "middle", ["Tablet Shard"]],
    2: [113, 918, "middle", ["Pilebunker"]],
    3: [559, 866, "middle", ["Apocalypse"]],
    4: [718, 985, "middle", ["Pearly Pot"]],
    5: [95, 818, "middle", ["Chef's Knife x2"]],
    6: [100, 722, "middle", ["Laevateinn"]],
    7: [253, 722, "middle", ["Megalixir"]],
    8: [782, 832, "end", ["Pearly Pot"]],
    9: [682, 684, "middle", ["Ancient Katana"]],
    10: [684, 589, "middle", ["Book of Eibon"]],
    11: [82, 498, "middle", ["Tablet", "Shard"]],
    12: [689, 445, "middle", ["Hastur", "Long Barrel"]],
    13: [278, 405, "middle", ["Dragon Whisker"]],
    14: [168, 114, "middle", ["Faerie Bow"]],
    15: [635, 117, "middle", ["Magicite Cryst"]],
  },
  mark: [
    [446, 864, 7, 471, 904, "start", "Dante"],
    [390, 694, 12, 419, 673, "start", "Behemoth"],
    [406, 82, 19, 404, 47, "middle", "To the final battle"],
  ],
  sub: [
    [340, 1166, "Entrance", "end"],
    [487, 1151, "Save", "start"],
    [302, 663, "Middle Reach", "end"],
    [508, 750, "Save", "end"],
    [226, 599, "Hidden bridges", "end"],
    [493, 214, "Save", "start"],
    [769, 224, "Upper Reach", "end"],
  ],
};
}

{
L.final8 = [];
const ledge = (x, y, w) =>
  `<path d="M${x} ${y}l23-22h${w - 46}l23 22-23 31h-${w - 46}z" fill="#82759b" stroke="#383248" stroke-width="5"/>`;
const walk = (d) =>
  `<path d="${d}" fill="none" stroke="#483d58" stroke-width="51" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#8b7da2" stroke-width="42" stroke-linecap="round" stroke-linejoin="round"/>`;
S.final8 = {
  list: "final8",
  v: [0, 0, 800, 920],
  z: 1.3,
  bz: 1.19,
  base: () =>
    '<rect width="800" height="920" fill="#242332"/><circle cx="507" cy="141" r="96" fill="#46355b"/><circle cx="507" cy="141" r="68" fill="#55416b"/>' +
    '<path d="M355 863l44-602 49 99 54 503z" fill="#322a48"/>' +
    walk("M381 869v-86l150-83-231-88 31-64 185-82-116-99v-90 M403 280l164-104 46-66 M398 276L201 149l-54-62 M498 467h132") +
    ledge(299, 852, 163) + ledge(429, 719, 162) + ledge(76, 90, 158) +
    ledge(567, 107, 154) + ledge(283, 276, 237) + ledge(557, 456, 189) +
    '<g fill="#d3c0eb" stroke="#6a5a89" stroke-width="4"><path d="M364 269l17-55 23 55zM371 274l-16-34-15 34zM421 276l13-41 20 41z"/><path d="M586 104l12-40 14 40zM623 99l-11-37 29 41z"/></g>' +
    '<ellipse cx="383" cy="849" rx="29" ry="12" fill="#e9dcf1" stroke="#b3a3d0" stroke-width="4"/>' +
    save(653, 446) + house(699, 468, 51, "#987782"),
  all: [
    [[381, 862], [381, 783], [531, 700], [300, 612], [331, 548], [516, 466], [400, 367], [400, 282]],
    [[410, 280], [567, 176], [615, 113]],
    [[576, 165], [417, 196], [202, 147], [147, 93]],
  ],
  side: [[[516, 466], [615, 466]]],
  lab: {},
  mark: [
    [479, 730, 1, 469, 778, "middle", "Sol and Dark Bahamut"],
    [647, 428, 2, 710, 402, "end", "Last rest stop"],
    [406, 248, 3, 404, 318, "middle", "Chaotic Darkness"],
    [632, 90, 4, 679, 152, "end", "Rain's duel"],
    [147, 77, 5, 125, 139, "middle", "Ending"],
  ],
  sub: [[373, 908, "From Crystal Tower"], [264, 577, "Spiral path", "end"], [466, 234, "Summit", "start"]],
};
}

{
L.ardra8 = [
  ["Ultima Reactor", 565, 404, "ardra8", "g"],
];
const island = (d, c) => `<path d="${d}" fill="${c}" stroke="#293b3b" stroke-width="6" stroke-linejoin="round"/>`;
S.ardra8 = {
  list: "ardra8",
  v: [0, 0, 800, 840],
  z: 1.33,
  bz: 1.2,
  o: [3],
  base: () =>
    '<rect width="800" height="840" fill="#3b6f86"/><path d="M78 210h46m508-42h64M31 670h57m571-31h66m-530 99h45m485-350h40" stroke="#87b9c8" stroke-width="3" stroke-linecap="round"/>' +
    island("M145-15h650v82l-106 6-52 67-156-19-105 54L178 137l-68-55z", "#887752") +
    island("M239 637l-68-78-9-143 73-127 93-62 158 13 113 91 44 155-56 135-131 53-118-26z", "#9b8d75") +
    island("M219 548l20-140 89-98 141-20 97 65 23 133-62 99-147 19-99-47z", "#715b61") +
    island("M296 506l2-85 72-60 104 9 61 56-24 85-127 32z", "#443f4e") +
    all(peak, [[207, 415, 28], [239, 357, 28], [295, 310, 27], [488, 317, 29], [549, 373, 30], [566, 533, 28], [465, 597, 34], [302, 560, 31]]) +
    '<path d="M183 672h89l20-23-20 42h-70z" fill="#a16d40" stroke="#342b28" stroke-width="4"/><path d="M216 670v-50l32 38h-32z" fill="#e3d5b6" stroke="#342b28" stroke-width="3"/>' +
    '<g transform="translate(423 439)" stroke="#181c27" stroke-width="5" stroke-linejoin="round"><path d="M-55 53l11-65 29-10 7-29h23l9 29 31 14 13 61-29-4-13-38-12 65h-32L-33 9l-9 43z" fill="#838596"/><path d="M-12-21h28v8h-28z" fill="#ef8257"/><path d="M-31-4l-51-43 16 48-11 32 46-25M34-4l47-43-13 48 9 32-43-25" fill="#aaaaaf"/><path d="M-14 18l17-18 14 18-14 21z" fill="#b64e57"/></g>',
  all: [[[229, 661], [279, 622], [365, 582], [421, 527], [421, 468]]],
  side: [],
  lab: {0: [605, 369, "middle", ["Ultima Reactor"]]},
  mark: [
    [217, 650, 1, 176, 744, "start", "Enterprise"],
    [420, 403, 2, 422, 332, "middle", "Ultima Weapon"],
  ],
  sub: [[475, 64, "Zoldaad"], [357, 271, "Ardra Crater", "start"], [272, 663, "Landing", "start"]],
};
}
