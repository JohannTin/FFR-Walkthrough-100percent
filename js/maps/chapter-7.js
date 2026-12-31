// Chapter 7 maps, in guide order. L holds the pickups and S holds the drawings.

{
  L.pharmApproach = [
    ["Charlotte", 610, 446, "pharmApproach", "v"],
    ["Crest of Criticality", 613, 825, "pharmApproach", "g"],
  ];
  const island = (d, c) =>
    `<path d="${d}" fill="${c}" stroke="#334330" stroke-width="5" stroke-linejoin="round"/>`;
  const deck = `<path d="M90 110h528l90 40-90 39H90z" fill="#a97852" stroke="#50382c" stroke-width="6"/>
    <path d="M98 126h517l54 24-54 23H98M114 150h524" fill="none" stroke="#e4bc88" stroke-width="4"/>
    <rect x="95" y="121" width="80" height="58" rx="7" fill="#65483a" stroke="#50382c" stroke-width="4"/>
    <circle cx="135" cy="150" r="15" fill="#d2b469" stroke="#50382c" stroke-width="4"/>`;
  const vortex = `<path d="M660 132q38-20 78 0-46 2-63 12 40-3 56 8-38 0-48 12 28-1 36 8-21 0-28 8" fill="none" stroke="#ede5dc" stroke-width="7" stroke-linecap="round"/>`;
  S.pharmApproach = {
    list: "pharmApproach",
    v: [0, 0, 800, 1000],
    z: 1,
    o: [6, 9],
    base: () =>
      '<rect width="800" height="1000" fill="#446e83"/>' +
      deck + vortex +
      island("M62 316 147 283H350l108 38 12 80-59 53-10 82-145 58-178-35-24-96z", "#667e4c") +
      island("M491 399 598 363l112 52 20 71-105 51-129-29z", "#74855a") +
      island("M66 704l113-40 65 83-13 101-111 50-65-58z", "#8e8065") +
      island("M306 709l80-37 78 42 22 116-100 62-74-55z", "#627d4c") +
      island("M501 784l114-73 107 48-2 100-61 61-133-22z", "#667e4c") +
      all(house, [[115, 369, 63, "#ad693e"], [411, 360, 63, "#92747a"], [106, 814, 66, "#8e654f"]]) +
      all(peak, [[116, 515, 36], [424, 521, 48], [388, 843, 39], [658, 837, 38]]) +
      all(tree, [[258, 415], [329, 530], [547, 498],  [145, 852], [426, 739], [579, 862]]) +
      '<path d="M91 621h86m447-37h67m-423 72h54m187 39h59m-270 257h96" fill="none" stroke="#88a9b8" stroke-width="4" stroke-linecap="round"/>',
    all: [[[178, 150], [380, 150], [547, 150], [667, 150]]],
    side: [
      [[205, 358], [356, 358], [355, 407], [273, 435], [189, 476], [348, 492], [449, 487], [591, 446]],
      [[194, 766], [353, 766], [460, 748], [501, 775], [592, 819]],
    ],
    lab: {
      0: [616, 501, "middle", ["Charlotte"]],
      1: [613, 872, "middle", ["Crest of", "Criticality"]],
    },
    mark: [
      [404, 148, 1, 404, 101, "middle", "Aether"],
      [180, 358, 2, 176, 325, "middle", "Grandport"],
      [380, 358, 3, 380, 319, "middle", "Grandshelt Castle"],
      [170, 476, 4, 170, 542, "middle", "Kolobos Ruins"],
      [376, 492, 5, 377, 550, "middle", "Cavern of Swords"],
      [170, 766, 7, 168, 729, "middle", "Gaberada"],
      [380, 766, 8, 381, 725, "middle", "Olderion islet"],
    ],
    sub: [
      [135, 220, "Enterprise"],
      [664, 228, "Pharm tornado"],
      [72, 266, "The Shield of the Weak", "start"],
      [72, 657, "The Twin Titleholders", "start"],
      [619, 407, "Back at the castle"],
      [614, 775, "Lost Cave"],
    ],
  };
}

{
  L.pharm = [
    ["Elixir", 300, 122, "pharm", "s"],
    ["Mist Hi-Potion", 497, 151, "pharm", "s"],
    ["Fuma Shuriken", 374, 298, "pharm", "s"],
    ["Elixir", 224, 350, "pharm", "s"],
    ["Magicite Shard", 111, 253, "pharm", "s"],
    ["Healing Spring x3", 586, 288, "pharm", "s"],
    ["Smoke Bomb x5", 630, 466, "pharm", "s"],
    ["Knife of Paralysis x3", 681, 607, "pharm", "s"],
    ["Mist X-Potion", 664, 741, "pharm", "s"],
    ["Turbo Ether x2", 371, 765, "pharm", "s"],
    ["Mist X-Ether x2", 124, 811, "pharm", "s"],
    ["Water Scroll II", 110, 612, "pharm", "s"],
  ];
  const coast = (d, c) =>
    `<path d="${d}" fill="${c}" stroke="#344b35" stroke-width="5" stroke-linejoin="round"/>`;
  const bridge = (x, y) =>
    `<path d="M${x - 36} ${y - 10}h72v20h-72z" fill="#a87c50" stroke="#563c27" stroke-width="3"/>
    <path d="M${x - 28} ${y - 9}v18m9-18v18m9-18v18m9-18v18m9-18v18m9-18v18m9-18v18" stroke="#d2ae72" stroke-width="2"/>`;
  S.pharm = {
    list: "pharm",
    v: [0, 0, 800, 1160],
    z: 1,
    base: () =>
      '<rect width="800" height="1160" fill="#3d6b83"/>' +
      coast("M57 239 134 156 235 113 293 54 347 93 382 94 413 165 451 142 482 61 48 27 14 113 76 13 103 72 23 97-13 150 20 130-62 160-108 61-99 7-35 72-107 44-89-92-94 15-102-53-38-98 27-117-23-153 37-105z", "#657e4f") +
      coast("M510 1013l56-31 82 20 38 72-87 33-80-42z", "#657e4f") +
      coast("M82 1031 127 992l68 17 11 51-49 42-78-30z", "#7b846c") +
      '<path d="M404 206q-46 68 55 151t34 117q-32 21 34 76t77 132" fill="none" stroke="#70a4b9" stroke-width="19" stroke-linecap="round"/>' +
      '<path d="M74 783q77 75 140 35l65 46m367-63 42-58" fill="none" stroke="#cbb690" stroke-width="14" stroke-linecap="round"/>' +
      roads(["M331 522Q435 579 460 636L519 729 519 837", "M458 640Q523 617 600 611", "M333 522L244 467 172 387", "M457 642L340 711 266 786"], 20) +
      bridge(571, 610) +
      all(house, [[316, 510, 75, "#b76750"], [350, 527, 53, "#8b5b54"], [705, 335, 49, "#8e654e"]]) +
      all(peak, [[205, 198, 32], [380, 147, 23], [550, 389, 38], [155, 506, 36], [553, 824, 52], [611, 829, 40], [445, 873, 37], [613, 1063, 45], [390, 1001, 35]]) +
      all(tree, [[80, 302], [146, 320], [192, 313], [252, 259], [286, 323], [338, 334], [586, 327], [656, 314], [690, 510], [615, 504], [620, 567], [354, 693], [432, 780], [311, 816], [200, 644], [142, 704], [659, 1048]]) +
      '<path d="M19 419h42m2 554h75m523-9h50m-457 107h62m416-42h43m-744-171h40m685-427h32" stroke="#86a9bd" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M417 876q20-22 47-10-37 4-41 11 26-2 35 5-27 1-31 9 14-2 24 4" fill="none" stroke="#e4eced" stroke-width="6" stroke-linecap="round"/>',
    all: [[[347, 537], [421, 572], [458, 638], [518, 731], [518, 809]]],
    side: [
      [[303, 500], [240, 448], [186, 407], [221, 366]],
      [[186, 407], [146, 349], [113, 270]],
      [[221, 332], [257, 226], [296, 141]],
      [[271, 204], [373, 181], [481, 153]],
      [[271, 225], [350, 294], [525, 256], [570, 282]],
      [[598, 286], [651, 322], [679, 338]],
      [[598, 308], [615, 375], [627, 449]],
      [[635, 477], [661, 550], [677, 590]],
      [[682, 622], [686, 677], [667, 722]],
      [[457, 638], [426, 710], [377, 746]],
      [[361, 771], [252, 787], [141, 805]],
      [[123, 796], [93, 733], [106, 632]],
      [[524, 851], [579, 946], [594, 1017]],
      [[420, 902], [389, 971], [356, 989]],
    ],
    lab: {
      0: [303, 84, "middle", ["Elixir"]],
      1: [511, 211, "middle", ["Mist Hi-Potion"]],
      2: [370, 262, "middle", ["Fuma Shuriken"]],
      3: [220, 393, "middle", ["Elixir"]],
      4: [111, 190, "middle", ["Magicite", "Shard"]],
      5: [583, 257, "middle", ["Healing Spring x3"]],
      6: [693, 437, "middle", ["Smoke Bomb x5"]],
      7: [680, 650, "middle", ["Knife of", "Paralysis x3"]],
      8: [671, 792, "middle", ["Mist X-Potion"]],
      9: [385, 816, "middle", ["Turbo Ether x2"]],
      10: [124, 862, "middle", ["Mist X-Ether x2"]],
      11: [109, 568, "middle", ["Water Scroll II"]],
    },
    mark: [
      [597, 1035, 13, 591, 1118, "middle", "Tartarosaurus"],
      [380, 130, 14, 405, 57, "middle", "Malboro Menace"],
      [578, 838, 15, 599, 898, "middle", "Titanoraidos"],
      [357, 989, 16, 356, 1041, "middle", "Dragon’s Maw"],
      [705, 346, 17, 704, 395, "middle", "Cabin"],
    ],
    sub: [
      [334, 568, "Sian"],
      [514, 867, "Mt. Reizan"],
      [141, 1129, "Megalixir island"],
      [218, 938, "Southern Pharm"],
    ],
  };
}

{
  L.abandonedCabin = [
    ["Ancient Rod", 582, 183, "abandonedCabin", "c"],
    ["Ayaka", 612, 926, "abandonedCabin", "v"],
  ];
  const panel = (x, y, w, h, c) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="18" fill="${c}" stroke="#455348" stroke-width="4"/>`;
  S.abandonedCabin = {
    list: "abandonedCabin",
    v: [0, 0, 800, 1050],
    z: 1,
    o: [3, 8],
    base: () =>
      '<rect width="800" height="1050" fill="#424841"/>' +
      panel(38, 40, 724, 263, "#687b50") +
      panel(38, 331, 724, 312, "#798758") +
      panel(38, 676, 724, 333, "#456b80") +
      all(tree, [[90, 129], [141, 237], [186, 121], [336, 139], [292, 266], [707, 131], [704, 265], [73, 454], [701, 578]]) +
      house(215, 189, 107, "#a06b54") +
      house(231, 461, 108, "#b3775b") +
      house(643, 472, 100, "#af6a53") +
      '<path d="M425 354q-41 100-6 163t5 112" stroke="#6a9daf" stroke-width="23" fill="none"/>' +
      '<path d="M384 511h71v33h-71z" fill="#bc8d60" stroke="#674932" stroke-width="4"/>' +
      '<path d="M395 514v27m11-27v27m11-27v27m11-27v27m11-27v27" stroke="#edc999" stroke-width="3"/>' +
      '<path d="M491 123h179v100H491v-37h-15v-25h15z" fill="#ba9569" stroke="#654e36" stroke-width="5"/>' +
      '<path d="M505 140h150m-150 18h150m-150 18h150m-150 18h150" stroke="#d3af7f" stroke-width="2"/>' +
      '<path d="M91 777l31-45 89 1 73 47-44 55-113 3zm188 47 65-78 124 20 30 77-63 36-92 1zm205-53 88-49 132 15 24 61-97 49-111-19z" fill="#839167" stroke="#364a3a" stroke-width="4"/>' +
      all(peak, [[162, 780, 30], [360, 812, 34], [598, 782, 33]]) +
      '<path d="M150 779q-12 20 0 31t4 17" fill="none" stroke="#8bc7dd" stroke-width="8"/>' +
      fire(375, 801) +
      '<path d="M218 245v102m151 37 119-156m139 357v89" fill="none" stroke="#ccd4bf" stroke-width="3" stroke-dasharray="9 8"/>',
    all: [
      [[208, 205], [218, 324], [225, 452], [225, 516], [337, 527], [477, 527], [618, 514]],
    ],
    side: [
      [[234, 463], [347, 411], [452, 262], [501, 180], [565, 183]],
      [[650, 537], [727, 601], [727, 655], [694, 735], [157, 735], [160, 794], [345, 811], [573, 789], [603, 905]],
    ],
    lab: {
      0: [582, 263, "middle", ["Ancient Rod"]],
      1: [612, 978, "middle", ["Ayaka"]],
    },
    mark: [
      [218, 201, 1, 218, 250, "middle", "Try the door"],
      [225, 472, 2, 224, 571, "middle", "Cabin Key"],
      [626, 511, 4, 611, 579, "middle", "Meet Ayaka"],
      [160, 794, 5, 156, 865, "middle", "Waterfall Way"],
      [368, 810, 6, 370, 900, "middle", "Infernal Hollow"],
      [594, 789, 7, 614, 863, "middle", "Mt. Thunderclap"],
    ],
    sub: [
      [74, 76, "Abandoned Cabin", "start"],
      [583, 113, "Inside"],
      [74, 366, "Town of Sian", "start"],
      [74, 711, "The Admirable Apprentice", "start"],
    ],
  };
}

{
  L.mtReizan = [
    ["Tablet Shard", 219, 890, "mtReizan", "t"],
    ["X-Ether x2", 103, 985, "mtReizan", "c"],
    ["Magicite Cryst", 653, 777, "mtReizan", "c"],
    ["Tablet Shard", 356, 665, "mtReizan", "t"],
    ["Resonance Stone", 217, 397, "mtReizan", "c"],
    ["Analysis Hammer", 615, 550, "mtReizan", "c"],
  ];
  const rock = (d, c) =>
    `<path d="${d}" fill="${c}" stroke="#4a4235" stroke-width="5" stroke-linejoin="round"/>`;
  const plank = (x, y, angle) =>
    `<g transform="translate(${x} ${y})rotate(${angle})">
      <path d="M-53-17h106v34H-53z" fill="#a5784c" stroke="#513b27" stroke-width="4"/>
      <path d="M-43-15v30m12-30v30m12-30v30m12-30v30m12-30v30m12-30v30m12-30v30m12-30v30" stroke="#ddba79" stroke-width="3"/>
    </g>`;
  S.mtReizan = {
    list: "mtReizan",
    v: [0, 0, 800, 1160],
    z: 1,
    base: () =>
      '<rect width="800" height="1160" fill="#514c3d"/>' +
      rock("M12 659 100 598l98 11 91 38 158-17 112-63 171 22 61 56-36 154-96 39-99 59-25 104 27 89-108 53-267-5-47-80-91-13L3 953l40-118z", "#91815f") +
      rock("M64 396 151 326l103-17 159 30 120-88 142 37 70 110-119 72-24 109-97 51-139-2-95-76-121-18-65-50z", "#807354") +
      rock("M203 85 329 40l145 6 162 42 108 105-91 77-105 9-88 62-98-39-81-23-51-74z", "#9c8a63") +
      rock("M502 488 606 438l98 27 50 67-55 77-111 15-111-62z", "#9e8c65") +
      '<path d="M34 1016l88 2 49 65 118 18 115 4m-320-515 132 32 92 57m172-219 101 20 53 50M324 128l123-26 144 25" fill="none" stroke="#b6a786" stroke-width="5"/>' +
      all(peak, [[126, 731, 40], [677, 701, 39], [108, 472, 33], [309, 459, 43], [685, 369, 43], [296, 206, 37], [656, 172, 45], [649, 988, 46]]) +
      roads(["M440 1100V1000L345 918V822L430 746 427 668 389 587V522L329 437 390 365V263l91-107 92-21", "M346 898l-124-2-107 62", "M354 811l122-17 158-18", "M375 534l106 29 115-13", "M328 437l-99-28"], 27) +
      plank(395, 770, -42) + plank(427, 648, 60) + plank(388, 506, 94) +
      ladder(154, 939) +
      all(tree, [[318, 674], [386, 688], [705, 728], [297, 952], [274, 426], [531, 493], [310, 258], [439, 201], [525, 111], [696, 206]]) +
      save(443, 1038) + save(391, 284) +
      beast(481, 158),
    all: [[[439, 1092], [439, 995], [347, 911], [347, 821], [425, 747], [425, 669], [389, 582], [389, 501], [330, 437], [393, 359], [393, 275], [468, 171], [577, 132], [698, 170]]],
    side: [
      [[345, 909], [240, 893], [207, 897], [156, 938], [116, 978]],
      [[348, 822], [464, 793], [635, 777]],
      [[424, 693], [374, 669]],
      [[345, 457], [298, 426], [232, 403]],
      [[389, 522], [477, 562], [597, 552]],
    ],
    lab: {
      0: [216, 848, "middle", ["Tablet Shard"]],
      1: [103, 1040, "middle", ["X-Ether x2"]],
      2: [656, 834, "middle", ["Magicite Cryst"]],
      3: [305, 630, "middle", ["Tablet Shard"]],
      4: [207, 361, "middle", ["Resonance Stone"]],
      5: [614, 602, "middle", ["Analysis Hammer"]],
    },
    mark: [[478, 171, 7, 488, 120, "middle", "Ignis"]],
    sub: [
      [441, 1139, "From Sian"],
      [483, 1049, "Save", "start"],
      [423, 286, "Save", "start"],
      [676, 123, "Lake Ryusei"],
      [314, 710, "Under bridge", "end"],
      [102, 924, "Ladder"],
      [645, 488, "Hidden turn"],
    ],
  };
}

{
  L.lakeRyusei = [["Tablet Shard", 143, 455, "lakeRyusei", "t"]];
  const lakeshore = `M154 197Q253 99 386 127q109 13 203 36 54 53 37 139-4 61-83 106l-45 116-110 28-120-17-74-82-87-67q-57-79 47-189z`;
  S.lakeRyusei = {
    list: "lakeRyusei",
    v: [0, 0, 800, 900],
    z: 1,
    o: [2],
    base: () =>
      '<rect width="800" height="900" fill="#485345"/>' +
      '<path d="M6 167Q91 65 245 61l202 17 188 10 76 99 49 275-18 211-87 111-71 109H438l-67-116-152-97-162-49-46-123 28-167z" fill="#758660" stroke="#3f5038" stroke-width="6"/>' +
      `<path d="${lakeshore}" fill="#537c8f" stroke="#b3ad80" stroke-width="12"/>` +
      '<path d="M215 258h87m95-42h101m-321 130h111m47 55h83m-113 75h72m66-145h103" stroke="#91b4c0" stroke-width="4" stroke-linecap="round"/>' +
      roads(["M563 875L538 737 487 666 453 622 290 577 169 528 143 449", "M452 622L611 554 658 453 680 217"], 23) +
      all(peak, [[111, 662, 52], [228, 721, 54], [684, 735, 63], [762, 296, 48], [86, 216, 47], [482, 110, 43]]) +
      all(tree, [[116, 459], [143, 480], [185, 487], [61, 555], [231, 596], [392, 621], [596, 697], [700, 519], [657, 323], [675, 250], [369, 136]]) +
      '<path d="M422 623q28-26 60 0l-8 17h-45z" fill="#667f99" stroke="#253846" stroke-width="4"/><path d="M435 615l17-28 17 28" fill="#c0d0dd" stroke="#253846" stroke-width="3"/>',
    all: [[[562, 854], [539, 737], [485, 666], [453, 622]], [[475, 616], [611, 553], [659, 454], [679, 220]]],
    side: [[[434, 616], [293, 577], [170, 528], [146, 471]]],
    lab: { 0: [155, 414, "middle", ["Tablet Shard"]] },
    mark: [[453, 622, 1, 456, 568, "middle", "Alluvion"]],
    sub: [
      [567, 817, "Mt. Reizan", "start"],
      [675, 180, "To Pharm"],
      [374, 327, "Lake Ryusei"],
      [158, 577, "West shore"],
    ],
  };
}

{
  L.enterpriseRadar = [
    ["Ancient Hammer", 543, 256, "enterpriseRadar", "s"],
    ["Magicite Cryst", 267, 396, "enterpriseRadar", "s"],
    ["High Caster", 185, 636, "enterpriseRadar", "s"],
    ["Philosopher's Stone", 642, 710, "enterpriseRadar", "s"],
  ];
  const coast = (d, c) =>
    `<path d="${d}" fill="${c}" stroke="#3b5038" stroke-width="5" stroke-linejoin="round"/>`;
  const ship = (x, y) =>
    `<g transform="translate(${x} ${y})" fill="#9b654c" stroke="#362b2a" stroke-width="4">
      <path d="M-58-17h103l20 10-22 34h-92l-20-26z"/><path d="M-57-14h101l15 8H-60z" fill="#e9c998"/>
      <path d="M-24-16v-38m46 38v-31"/><ellipse cx="-24" cy="-54" rx="27" ry="5" fill="#c8d0cf"/>
      <ellipse cx="22" cy="-47" rx="20" ry="4" fill="#c8d0cf"/>
    </g>`;
  S.enterpriseRadar = {
    list: "enterpriseRadar",
    v: [0, 0, 800, 970],
    z: 1,
    o: [2, 3, 4, 5],
    base: () =>
      '<rect width="800" height="970" fill="#416b85"/>' +
      coast("M494 86l144-44 92 68-3 83-119 58-75-14-45-57z", "#637b54") +
      coast("M75 220l111-45 87 55 38 92-65 62-106-10-73-78z", "#7d854d") +
      coast("M45 478l83-50 85 12 102 70-51 81-109 16-81-26z", "#6a8352") +
      coast("M523 494l103-50 105 33 20 83-57 75-106 2-77-61z", "#8e7d58") +
      all(peak, [[704, 140, 31], [177, 315, 42], [94, 533, 38], [683, 562, 40]]) +
      all(house, [[592, 164, 55, "#9f6870"], [236, 518, 62, "#9d6b4c"], [614, 542, 59, "#986954"]]) +
      ship(346, 126) + ship(407, 843) +
      '<path d="M24 341h31m334-10h66m-90 154h53m275-129h66m-71 427h60m-657 9h66m107 103h51m211-115h81" stroke="#83a9bf" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M352 850l34-22 22 11 19-5 22 18-37-9-7 22-8-22z" fill="#866d9d" stroke="#402e4a" stroke-width="3"/>',
    all: [[[348, 151], [448, 205], [525, 250], [494, 333], [284, 395], [245, 508], [190, 621], [403, 670], [626, 710]]],
    side: [[[636, 735], [539, 814], [419, 838]]],
    lab: {
      0: [546, 303, "middle", ["Ancient Hammer"]],
      1: [310, 451, "start", ["Magicite Cryst"]],
      2: [184, 685, "middle", ["High Caster"]],
      3: [651, 665, "middle", ["Philosopher’s Stone"]],
    },
    mark: [
      [346, 151, 1, 345, 53, "middle", "Lid"],
      [406, 862, 6, 408, 922, "middle", "Bahamut"],
    ],
    sub: [
      [615, 205, "Mobliz Shipyard"],
      [179, 277, "Lost Cave"],
      [144, 552, "Sian"],
      [620, 588, "Rebel Hideout"],
      [516, 866, "Evan", "start"],
    ],
  };
}

{
  L.pharmForestPath = [
    ["Megalixir", 637, 935, "pharmForestPath", "c"],
    ["Tablet Shard", 324, 747, "pharmForestPath", "t"],
    ["Chef's Knife x2", 132, 226, "pharmForestPath", "c"],
    ["Tablet Shard", 133, 403, "pharmForestPath", "t"],
  ];
  const clearing = (d, c) =>
    `<path d="${d}" fill="${c}" stroke="#475137" stroke-width="5" stroke-linejoin="round"/>`;
  S.pharmForestPath = {
    list: "pharmForestPath",
    v: [0, 0, 800, 1120],
    z: 1,
    o: [1, 2, 4, 5],
    base: () =>
      '<rect width="800" height="1120" fill="#384532"/>' +
      clearing("M82 111 261 60l157 18 112 71 162 48 60 178-57 177-79 88 114 120 27 253-151 77-153-22-83 40-163-31-71-122-97-136 42-152-40-122 26-118-57-105z", "#657751") +
      clearing("M19 548l153-101 68-26 43-101 79-9 48 149 107 38 64-59 139 84 25 101-124 38-108-63-119 50-113-48-90 23-136-20z", "#718359") +
      roads(["M230 1071V970L353 868V766l127-78v-89l-64-91v-91l-55-81 17-94 34-90-3-49", "M292 922L439 931h174", "M366 241h-96l-118-15", "M415 416L272 411l-119-8"], 29) +
      all(tree, [[187, 1076], [292, 1001], [540, 977], [672, 966], [671, 875], [436, 850], [302, 825], [275, 716], [537, 718], [608, 589], [593, 537], [340, 580], [290, 510], [157, 481], [101, 351], [247, 374], [229, 284], [110, 197], [326, 190], [460, 195], [491, 330], [458, 275], [571, 401], [563, 197], [482, 92], [670, 331]]) +
      '<path d="m178 587 16-21 29 2 14 18-17 13-34 2zm-62-170 12-22 26-8 24 18-10 20-35 5z" fill="#8a907f" stroke="#4a5244" stroke-width="4"/>' +
      save(232, 1034) + save(480, 623) +
      beast(421, 511),
    all: [[[230, 1075], [230, 970], [350, 864], [351, 768], [480, 687], [480, 609], [415, 514]]],
    side: [
      [[297, 914], [436, 932], [622, 933]],
      [[408, 118], [408, 153], [377, 230], [271, 241], [151, 227]],
      [[378, 247], [361, 333], [407, 414], [278, 411], [152, 404]],
    ],
    lab: {
      0: [632, 992, "middle", ["Megalixir"]],
      1: [288, 712, "middle", ["Tablet Shard"]],
      2: [137, 267, "middle", ["Chef’s Knife x2"]],
      3: [132, 453, "middle", ["Tablet Shard"]],
    },
    mark: [[419, 511, 3, 451, 497, "start", "Tellus"]],
    sub: [
      [450, 102, "Wandering Lands", "start"],
      [544, 235, "Return after Tellus", "middle"],
      [511, 621, "Save", "start"],
      [261, 1026, "Save", "start"],
      [271, 1083, "From Lake Ryusei", "start"],
    ],
  };
}

{
  L.wanderingLands = [
    ["Silver Key", 625, 862, "wanderingLands", "c"],
    ["Tablet Shard", 224, 759, "wanderingLands", "t"],
    ["Tablet Shard", 550, 421, "wanderingLands", "t"],
    ["Elixir", 655, 323, "wanderingLands", "c"],
  ];
  const ledge = (d, c) =>
    `<path d="${d}" fill="${c}" stroke="#443b4a" stroke-width="6" stroke-linejoin="round"/>`;
  const rubble = (x, y) =>
    `<path d="M${x - 20} ${y}l9-17 26-6 11 16-13 11z" fill="#a2949e" stroke="#564759" stroke-width="3"/>`;
  S.wanderingLands = {
    list: "wanderingLands",
    v: [0, 0, 800, 1130],
    z: 1,
    o: [1, 2, 4, 5],
    base: () =>
      '<rect width="800" height="1130" fill="#443a50"/>' +
      '<path d="M20 341h114m534 92h102m-22 401H618M32 941h113" stroke="#7d708c" stroke-width="4" stroke-linecap="round"/>' +
      ledge("M93 138 225 67 468 38l198 46 101 137-44 188-133 43-99 74-88 21-49 124-128 81 90 153 157-66 171-67 99 60-15 127-101 29-96-28-58 125-166 34-142-97-39-127-101-103 16-154 90-106 58-145-89-135z", "#938093") +
      ledge("M154 193l113-65 215-19 138 41 63 92-90 36-140-64-133 74-166-29z", "#a28f9d") +
      '<path d="m122 221 71 46 92 12m215 338 72-84 85-46m-537 591 103 37m444-177 57-17" fill="none" stroke="#beacba" stroke-width="5"/>' +
      roads(["M382 1074l61-94-19-108-108-58-96-54 55-115 132-51 29-117 98-56 58-61-20-104-68-87-92-6", "M423 870l120 8 63-15", "M589 360l53-33"], 27) +
      all(rubble, [[121, 727], [249, 886], [629, 403], [537, 413], [349, 676], [118, 613], [701, 862], [447, 1004], [310, 206], [474, 149], [637, 223], [551, 288]]) +
      save(411, 1005) + save(585, 358) +
      '<path d="M384 195 418 114l33 76-26 32z" fill="#4c3c6c" stroke="#d5bdd9" stroke-width="4"/>' +
      beast(474, 163),
    all: [[[381, 1067], [443, 980], [423, 868], [316, 815], [220, 756], [275, 646], [408, 595], [436, 478], [534, 420], [589, 360], [572, 256], [505, 174], [410, 166]]],
    side: [[[438, 869], [540, 880], [609, 863]], [[591, 360], [641, 334]]],
    lab: {
      0: [625, 918, "middle", ["Silver Key"]],
      1: [196, 810, "middle", ["Tablet Shard"]],
      2: [563, 468, "middle", ["Tablet Shard"]],
      3: [685, 367, "middle", ["Elixir"]],
    },
    mark: [
      [432, 484, 3, 422, 531, "end", "Raegen"],
      [478, 166, 6, 477, 119, "middle", "Umbra"],
    ],
    sub: [
      [384, 1109, "From Forest Path"],
      [364, 1020, "Save", "end"],
      [544, 345, "Save", "end"],
      [396, 246, "Dark Crystal"],
    ],
  };
}
