// Chapter 6 maps, in guide order. L holds the pickups and S holds the drawings.

{
  L.gronoa = [
    ["Mist Hi-Potion x3", 500, 676, "gronoa", "s"],
    ["Deafening Bow", 690, 609, "gronoa", "s"],
    ["Remedy", 697, 682, "gronoa", "s"],
    ["X-Potion", 427, 218, "gronoa", "s"],
    ["Wind Scroll II x2", 736, 238, "gronoa", "s"],
    ["Brigand's Gloves", 207, 590, "gronoa", "s"],
    ["Knife of Sleep x2", 116, 638, "gronoa", "s"],
  ];
  S.gronoa = {
    list: "gronoa",
    v: [0, 0, 800, 1120],
    z: 1.1,
    bz: .95,
    base: () =>
      `<rect width="800" height="1120" fill="#3d6d86"/>` +
      `<path d="M18 460L68 390L141 365L218 241L351 143L395 70L557 28L752 52L787 165L747 297L783 451L737 586L767 695L701 786L558 844L463 951L437 1085L320 1093L292 982L329 892L242 836L125 860L33 774Z" fill="#5c6653" stroke="#334337" stroke-width="5" stroke-linejoin="round"/>` +
      roads(["M380 1034V884L398 740L360 654H214L116 632L70 562", "M402 738L524 680L610 628V490L582 418L608 324L646 233L706 143", "M610 628L700 678", "M608 324L478 288L426 217", "M646 233L734 237"], 25) +
      all(peak, [[97, 492, 43], [209, 550, 45], [284, 499, 47], [431, 479, 42], [260, 774, 49], [620, 552, 30], [568, 204, 43], [478, 149, 39], [689, 80, 29], [522, 819, 39]]) +
      all(tree, [[298, 582], [456, 718], [371, 922], [434, 917], [680, 568], [303, 814], [730, 460], [181, 723]]) +
      house(400, 733, 87, "#687395") +
      house(582, 429, 110, "#537279") +
      peak(66, 574, 35) +
      peak(706, 143, 30) +
      `<path d="M254 642h45m-55 13h57m-53 13h44" fill="none" stroke="#916790" stroke-width="8" opacity=".75"/><path d="M625 181v-32l12-15 12 15v32z" fill="#c2b19b" stroke="#3a3330" stroke-width="4"/>`,
    all: [
    [[381, 1030], [380, 875], [397, 783]],
    [[423, 716], [525, 651], [610, 622], [610, 505], [583, 432]],
    [[374, 741], [358, 654], [214, 654], [120, 628], [74, 580]],
  ],
    side: [
    [[500, 663], [500, 676]],
    [[610, 625], [686, 610]],
    [[616, 640], [681, 676]],
    [[590, 394], [611, 321], [641, 235], [705, 137]],
    [[611, 321], [477, 290], [428, 225]],
    [[641, 235], [729, 237]],
    [[641, 235], [636, 178]],
    [[209, 654], [209, 601]],
  ],
    o: [
    2,
    3,
    5,
    6,
    7,
    11,
    12,
  ],
    lab: {
      0: [550, 746, "middle", ["Mist Hi-Potion x3"]],
      1: [703, 544, "middle", ["Deafening", "Bow"]],
      2: [718, 733, "middle", ["Remedy"]],
      3: [404, 275, "middle", ["X-Potion"]],
      4: [779, 292, "end", ["Wind Scroll", "II x2"]],
      5: [124, 525, "middle", ["Brigand's Gloves"]],
      6: [168, 706, "middle", ["Knife of Sleep x2"]],
    },
    mark: [
    [402, 756, 1, 428, 785, "start", "Gaberada"],
    [580, 410, 4, 544, 469, "middle", "Research Center"],
    [706, 112, 8, 760, 82, "end", "Humbaba Cave"],
    [638, 156, 9, 606, 119, "end", "Bladerain Stele"],
    [270, 647, 10, 270, 617, "middle", "Miasma"],
    [70, 565, 13, 11, 603, "start", "Mountain path"],
  ],
    sub: [
    [380, 1073, "Land here"],
    [83, 420, "West opens after Holy", "start"],
    [392, 69, "East highlands", "start"],
  ],
  };
}

{
  L.gaberada = [
    ["Phoenix Pinion", 126, 552, "gaberada", "c"],
    ["Fuma Shuriken x3", 656, 302, "gaberada", "c"],
    ["Remedy", 690, 707, "gaberada", "c"],
    ["Magi-tenna", 610, 651, "gaberada", "g"],
    ["Tablet Shard", 322, 243, "gaberada", "t"],
  ];
  S.gaberada = {
    list: "gaberada",
    v: [0, 0, 800, 960],
    z: 1.1,
    bz: .95,
    base: () =>
      `<rect width="800" height="960" fill="#2d4043"/>` +
      `<path d="M124 876L102 740L57 703L62 399L151 355L122 247L126 162L298 88L468 122L612 120L737 229V577L663 665L614 816L529 884L480 951H329L302 899Z" fill="#78929a" stroke="#40515e" stroke-width="5" stroke-linejoin="round"/>` +
      roads(["M399 886L385 735L385 605L410 515L396 374L301 320L245 251", "M383 607L200 604L126 548", "M406 496L548 402L659 302", "M404 495L512 510L613 575V730"], 25) +
      house(256, 267, 116, "#774e47") +
      house(408, 422, 113, "#4b6980") +
      house(230, 517, 78, "#5f7888") +
      house(133, 452, 65, "#726077") +
      house(459, 600, 87, "#6a5a4b") +
      house(518, 368, 82, "#827054") +
      house(351, 728, 75, "#555b72") +
      `<path d="M557 512l54 55v183h122V527z" fill="#294b57" stroke="#24373e" stroke-width="6"/><path d="M601 580v126h88" fill="none" stroke="#a9aa92" stroke-width="29"/><path d="M607 577v99" stroke="#333e41" stroke-width="5" stroke-dasharray="6 8"/>` +
      man(442, 503, "#8e8dba") + save(436, 782),
    all: [
    [[399, 877], [388, 713], [385, 601], [409, 448], [398, 375], [317, 321], [256, 306]],
  ],
    side: [
    [[382, 601], [198, 605], [131, 559]],
    [[414, 445], [548, 401], [648, 308]],
    [[410, 448], [512, 511], [600, 575], [600, 706], [678, 706]],
    [[316, 320], [316, 256]],
    [[413, 464], [438, 493]],
  ],
    o: [
    1,
    2,
    3,
    4,
    5,
  ],
    lab: {
      0: [153, 661, "middle", ["Phoenix Pinion"]],
      1: [670, 241, "middle", ["Fuma Shuriken x3"]],
      2: [696, 760, "middle", ["Remedy"]],
      3: [573, 671, "end", ["Magi-tenna"]],
      4: [349, 200, "middle", ["Tablet Shard"]],
    },
    mark: [
    [245, 292, 6, 202, 329, "middle", "Elder"],
    [458, 490, 7, 488, 478, "start", "Fryevia"],
  ],
    sub: [
    [405, 906, "Entrance"],
    [441, 818, "Save"],
    [175, 573, "Shops"],
    [408, 356, "Inn"],
    [520, 572, "Hidden stairs"],
    [610, 804, "Lower passage"],
  ],
  };
}

{
  L.gronoa_radar = [
    ["Adamantite", 224, 132, "gronoa_radar", "s"],
    ["Ancient Garment", 460, 265, "gronoa_radar", "s"],
    ["Magicite", 652, 311, "gronoa_radar", "s"],
    ["Berserker Ring", 155, 462, "gronoa_radar", "s"],
    ["Spell Jacket", 541, 968, "gronoa_radar", "s"],
  ];
  S.gronoa_radar = {
    list: "gronoa_radar",
    v: [0, 0, 800, 1040],
    z: 1.1,
    bz: .95,
    base: () =>
      `<rect width="800" height="1040" fill="#3d6d86"/>` +
      `<path d="M97 252L151 206L308 181L372 211L385 298L306 333L153 337L83 302Z" fill="#637c55" stroke="#2e4837" stroke-width="5" stroke-linejoin="round"/>` +
      `<path d="M506 116L554 82L682 94L748 168L739 270L679 307L554 274L498 208Z" fill="#637c55" stroke="#2e4837" stroke-width="5" stroke-linejoin="round"/>` +
      `<path d="M507 383L616 330L734 350L772 418L731 482L600 495L519 461Z" fill="#637c55" stroke="#2e4837" stroke-width="5" stroke-linejoin="round"/>` +
      `<path d="M30 563L166 507L240 518L275 594L248 674L163 707L58 678Z" fill="#637c55" stroke="#2e4837" stroke-width="5" stroke-linejoin="round"/>` +
      `<path d="M399 839L449 755L564 765L653 805L649 872L527 927L429 896Z" fill="#637c55" stroke="#2e4837" stroke-width="5" stroke-linejoin="round"/>` +
      all(peak, [[547, 184, 32], [592, 137, 34], [636, 134, 34], [694, 177, 35], [202, 265, 34], [654, 435, 43], [155, 593, 30], [527, 842, 43]]) +
      all(tree, [[137, 287], [244, 292], [705, 420], [115, 657], [223, 636], [586, 815]]) +
      `<path d="M63 170h70m130-34h30m140 102h33m-85 299h46m273 111h55m-78 303h35M95 853h47" stroke="#7fb0c4" stroke-width="3" stroke-linecap="round"/><path d="M332 786h54l-12 15h-31zm18 0v-27l18 22h-18" fill="#ead9b3" stroke="#3f392f" stroke-width="3"/><path d="M402 79h54l-12 15h-31zm18 0V52l18 22h-18" fill="#ead9b3" stroke="#3f392f" stroke-width="3"/>`,
    all: [
    [[412, 97], [246, 129]],
    [[245, 146], [360, 167], [447, 251]],
    [[487, 265], [556, 306], [630, 310]],
    [[649, 325], [498, 476], [178, 465]],
    [[173, 484], [315, 561], [339, 879], [522, 967]],
  ],
    side: [
    [[310, 551], [334, 711], [365, 737]],
  ],
    o: [
    1,
    2,
    3,
    4,
    5,
  ],
    lab: {
      0: [224, 80, "middle", ["Adamantite"]],
      1: [451, 320, "middle", ["Ancient Garment"]],
      2: [646, 365, "middle", ["Magicite"]],
      3: [155, 414, "middle", ["Berserker Ring"]],
      4: [541, 1021, "middle", ["Spell Jacket"]],
    },
    mark: [
    [370, 755, 6, 373, 824, "middle", "Merchant"],
  ],
    sub: [
    [232, 311, "Olderion"],
    [657, 219, "Gronoa"],
    [651, 460, "Zoldaad"],
    [148, 641, "Pharm"],
    [523, 892, "Mysidia"],
    [429, 118, "Enterprise"],
  ],
  };
}

{
  L.research_center = [
    ["Tablet Shard", 223, 1002, "research_center", "t"],
    ["Lightning Scroll II", 100, 729, "research_center", "c"],
    ["Arcane Long Rifle", 421, 701, "research_center", "c"],
    ["Mist Turbo Ether x2", 468, 540, "research_center", "c"],
    ["Tablet Shard", 497, 730, "research_center", "t"],
    ["Unicorn Horn x3", 110, 159, "research_center", "c"],
    ["Fortress Gear", 337, 157, "research_center", "c"],
    ["Tablet Shard", 712, 221, "research_center", "t"],
    ["Magicite", 550, 331, "research_center", "c"],
  ];
  S.research_center = {
    list: "research_center",
    v: [0, 0, 800, 1180],
    z: 1.1,
    bz: .95,
    base: () =>
      `<rect width="800" height="1180" fill="#252d32"/>` +
      `<path d="M31 38H771V413H31Z" fill="#556c73" stroke="#314148" stroke-width="5" stroke-linejoin="round"/>` +
      `<path d="M31 459H771V817H31Z" fill="#556c73" stroke="#314148" stroke-width="5" stroke-linejoin="round"/>` +
      `<path d="M31 859H771V1154H31Z" fill="#556c73" stroke="#314148" stroke-width="5" stroke-linejoin="round"/>` +
      [
          [344, 934, 401, 180, "p"],
          [56, 891, 237, 217, "g"],
          [54, 488, 482, 293, "p"],
          [567, 501, 170, 222, "g"],
          [50, 100, 323, 281, "p"],
          [395, 100, 350, 281, "g"],
        ].map(flat).join("") +
      [[155, 549, 100, 42, "0"], [155, 628, 108, 42, "0"], [374, 533, 126, 47, "0"], [372, 611, 128, 44, "0"], [371, 693, 124, 40, "0"], [96, 941, 73, 35, "1"], [96, 1025, 78, 32, "1"], [515, 201, 144, 33, "0"]].map(flat).join("") +
      all(ladder, [[98, 688], [475, 596], [495, 738], [713, 269]]) +
      all(save, [[658, 1047]]) +
      `<path d="M176 917V784M655 774V381M338 232h83M373 43h102" fill="none" stroke="#7ac095" stroke-width="6" stroke-dasharray="10 7"/><g fill="#76c497" stroke="#36574d" stroke-width="4"><ellipse cx="179" cy="906" rx="25" ry="11"/><ellipse cx="293" cy="618" rx="25" ry="11"/><ellipse cx="655" cy="742" rx="25" ry="11"/><ellipse cx="193" cy="271" rx="25" ry="11"/><ellipse cx="304" cy="270" rx="25" ry="11"/></g>`,
    all: [
    [[409, 1104], [409, 1019], [275, 1005], [185, 1002], [179, 936]],
    [[184, 765], [181, 682], [110, 597], [252, 594], [330, 681], [343, 763], [479, 795]],
    [[474, 794], [293, 747], [292, 622]],
    [[656, 666], [653, 586]],
    [[92, 284], [96, 178], [191, 172], [194, 252], [295, 266], [415, 268], [710, 265]],
    [[716, 286], [696, 303], [553, 309], [443, 303], [443, 182]],
    [[570, 311], [674, 339]],
    [[505, 77], [567, 57]],
  ],
    side: [
    [[114, 599], [101, 689], [101, 715]],
    [[345, 741], [402, 716]],
    [[479, 778], [500, 744], [467, 628], [467, 560]],
    [[191, 263], [266, 227], [329, 179]],
    [[697, 269], [704, 229]],
    [[553, 315], [552, 325]],
  ],
    o: [
    2,
    4,
    6,
    7,
    8,
    11,
    12,
    13,
    15,
  ],
    lab: {
      0: [176, 1069, "middle", ["Tablet Shard"]],
      1: [73, 767, "start", ["Lightning Scroll II"]],
      2: [380, 649, "middle", ["Arcane Long Rifle"]],
      3: [448, 515, "end", ["Mist Turbo Ether x2"]],
      4: [448, 766, "middle", ["Tablet Shard"]],
      5: [71, 209, "start", ["Unicorn Horn x3"]],
      6: [320, 127, "end", ["Fortress Gear"]],
      7: [738, 174, "end", ["Tablet Shard"]],
      8: [550, 372, "middle", ["Magicite"]],
    },
    mark: [
    [383, 1044, 1, 410, 1083, "start", "Level 1 Card"],
    [106, 570, 3, 83, 542, "start", "Switch A"],
    [331, 693, 5, 307, 727, "end", "Switch B"],
    [480, 780, 9, 492, 838, "middle", "Switch C"],
    [654, 571, 10, 654, 622, "middle", "Level 2 Card"],
    [443, 163, 14, 469, 143, "start", "Violet Pot"],
    [691, 351, 16, 747, 402, "end", "Level 3 Card"],
    [590, 52, 17, 768, 95, "end", "White Jade Stone"],
  ],
    sub: [
    [397, 1135, "Entrance", "middle"],
    [670, 1085, "Save", "middle"],
    [172, 924, "West office"],
    [288, 482, "Cargo room"],
    [652, 526, "Level 2 room"],
    [156, 69, "Portal maze"],
    [478, 69, "Upper floor"],
    [174, 314, "First split"],
    [195, 341, "Left for the ladder"],
    [261, 244, "Right, left, right"],
    [687, 285, "Long ladder"],
  ],
  };
}

{
  L.rugged_mountain = [
    ["Tablet Shard", 293, 846, "rugged_mountain", "t"],
    ["Kumobashiri", 531, 504, "rugged_mountain", "c"],
    ["Adamantite", 475, 424, "rugged_mountain", "c"],
    ["Tablet Shard", 672, 271, "rugged_mountain", "t"],
    ["Flame Scroll II", 452, 197, "rugged_mountain", "c"],
  ];
  S.rugged_mountain = {
    list: "rugged_mountain",
    v: [0, 0, 800, 1000],
    z: 1.1,
    bz: .95,
    base: () =>
      `<rect width="800" height="1000" fill="#272b29"/>` +
      `<path d="M55 903L95 792L257 763L295 690L238 610L246 501L356 408L422 326L416 215L438 111L601 55L725 102L762 214L693 380L611 505L634 691L524 820L476 962L307 985L191 973Z" fill="#667066" stroke="#333f38" stroke-width="5" stroke-linejoin="round"/>` +
      `<path d="M42 431L80 331L152 296L235 378L249 463L223 553L160 593L73 555Z" fill="#667066" stroke="#333f38" stroke-width="5" stroke-linejoin="round"/>` +
      roads(["M371 924L370 782L328 700L327 608L364 522L485 419L553 326L550 219L448 256L315 282L236 348L140 410L136 534", "M364 522L524 503", "M553 326L671 271", "M449 256L454 199"], 25) +
      all(peak, [[201, 850, 43], [487, 746, 47], [382, 678, 33], [558, 656, 46], [649, 339, 38], [515, 156, 33], [684, 170, 40], [128, 483, 25]]) +
      all(tree, [[291, 889], [405, 893], [284, 765], [413, 754], [407, 573], [249, 561], [447, 471], [585, 431], [659, 222], [200, 504]]) +
      all(save, [[413, 847], [410, 243]]) +
      `<path d="M283 280l-45 41 16 26 53-42z" fill="#c4ae82" stroke="#3d3932" stroke-width="4"/><path d="M287 285l14 17m-23-10 14 18m-25-9 13 17m-25-7 12 18m-22-9 9 18" stroke="#695745" stroke-width="3"/>`,
    all: [
    [[370, 920], [370, 782], [328, 702], [327, 608], [364, 522], [485, 415], [553, 327], [551, 220], [448, 256], [315, 283], [237, 348], [148, 402]],
    [[145, 429], [136, 530]],
  ],
    side: [
    [[373, 849], [306, 847]],
    [[366, 523], [517, 505]],
    [[551, 311], [665, 273]],
    [[443, 249], [451, 211]],
  ],
    o: [
    1,
    2,
    3,
    4,
    5,
  ],
    lab: {
      0: [229, 889, "middle", ["Tablet Shard"]],
      1: [532, 561, "middle", ["Kumobashiri"]],
      2: [515, 414, "start", ["Adamantite"]],
      3: [671, 239, "middle", ["Tablet Shard"]],
      4: [440, 153, "middle", ["Flame Scroll II"]],
    },
    mark: [
    [145, 415, 6, 112, 449, "middle", "Lux"],
  ],
    sub: [
    [367, 946, "Entrance"],
    [444, 854, "Save", "start"],
    [406, 294, "Save"],
    [134, 564, "To Duggle"],
    [245, 271, "Bridge"],
  ],
  };
}

{
  L.duggle = [
    ["Fuma Shuriken x2", 511, 555, "duggle", "c"],
    ["Tablet Shard", 473, 215, "duggle", "t"],
    ["X-Potion x2", 117, 275, "duggle", "c"],
  ];
  S.duggle = {
    list: "duggle",
    v: [0, 0, 800, 920],
    z: 1.1,
    bz: .95,
    base: () =>
      `<rect width="800" height="920" fill="#2d4043"/>` +
      `<path d="M50 98H717L762 269L685 431L604 466L604 566L748 661L681 840L518 888L226 879L87 842L49 690L110 606L294 563L294 451L162 400L57 420L19 264Z" fill="#78929a" stroke="#40515e" stroke-width="5" stroke-linejoin="round"/>` +
      roads(["M486 748L402 645L370 567L365 394L354 282L399 216", "M371 565L506 554", "M365 394L251 337L145 292", "M403 642L225 716L123 772"], 25) +
      house(542, 744, 147, "#8c6549") +
      house(365, 236, 96, "#577481") +
      house(236, 279, 90, "#76576f") +
      house(586, 329, 98, "#8b674b") +
      `<path d="M24 451Q155 366 285 472L398 469Q566 383 778 440V534Q631 474 526 516Q384 579 233 524Q132 484 24 541z" fill="#40697c" stroke="#2d4956" stroke-width="3"/><path d="M333 409h65v150h-65z" fill="#ac925f" stroke="#635139" stroke-width="5"/><path d="M335 425h62m-62 18h62m-62 18h62m-62 18h62m-62 18h62m-62 18h62m-62 18h62" stroke="#6e5d47" stroke-width="4"/><path d="M526 111l-19 61h29l-18 76h42l33-80h-32l21-57zM87 122l-41 40h28l-27 88h47l30-94H98l22-34z" fill="#6298b1" stroke="#3d6578" stroke-width="4"/>` +
      all(tree, [[110, 691], [276, 604], [679, 543], [194, 721], [254, 390], [460, 350]]) +
      save(565, 777),
    all: [
    [[521, 752], [486, 743], [400, 645], [370, 566], [365, 395], [355, 280], [399, 246]],
    [[400, 647], [227, 715], [121, 769]],
  ],
    side: [
    [[370, 567], [500, 555]],
    [[398, 244], [466, 220]],
    [[363, 394], [249, 338], [127, 279]],
  ],
    o: [
    1,
    2,
    3,
  ],
    lab: {
      0: [507, 607, "middle", ["Fuma Shuriken x2"]],
      1: [487, 168, "middle", ["Tablet Shard"]],
      2: [125, 338, "middle", ["X-Potion x2"]],
    },
    mark: [],
    sub: [
    [552, 693, "Inn"],
    [566, 820, "Save"],
    [362, 186, "Item Shop"],
    [321, 493, "Bridge", "end"],
    [116, 808, "West exit"],
  ],
  };
}

{
  L.gronoa_south = [
    ["Earth Scroll II x2", 525, 244, "gronoa_south", "s"],
    ["Shadowstep Garb", 679, 590, "gronoa_south", "s"],
    ["Mist X-Potion", 241, 522, "gronoa_south", "s"],
    ["Mist X-Ether", 161, 640, "gronoa_south", "s"],
    ["Healing Spring x3", 431, 782, "gronoa_south", "s"],
    ["Anatomy of Magic", 565, 974, "gronoa_south", "s"],
    ["Mist X-Potion (west peninsula)", 48, 366, "gronoa_south", "s"],
  ];
  S.gronoa_south = {
    list: "gronoa_south",
    v: [0, 0, 800, 1110],
    z: 1.1,
    bz: .95,
    base: () =>
      `<rect width="800" height="1110" fill="#3d6d86"/>` +
      `<path d="M54 125L118 46L262 38L361 73L624 71L758 122L787 369L735 535L775 655L732 843L677 899L626 1026L501 1080L372 1075L257 1006L138 1012L52 940L20 680L43 500L128 432L132 300L62 236Z" fill="#5c6653" stroke="#334337" stroke-width="5" stroke-linejoin="round"/>` +
      `<path d="M16 336L52 312L92 328L134 340L134 372L92 380L74 420L34 424L12 384Z" fill="#5c6653" stroke="#334337" stroke-width="5" stroke-linejoin="round"/>` +
      `<path d="M704 960L753 943L784 997L759 1060L698 1059L677 1011Z" fill="#5c6653" stroke="#334337" stroke-width="5" stroke-linejoin="round"/>` +
      roads(["M400 151L393 309L371 441L327 506L304 579L360 695L495 750L540 811L574 888L680 899", "M374 468L523 455L643 434", "M530 456L582 525L670 586", "M313 596L224 695L117 679L88 573L108 524", "M499 750L580 678", "M577 888L566 967"], 25) +
      all(peak, [[136, 372, 30], [220, 429, 37], [727, 354, 40], [670, 446, 48], [745, 516, 33], [439, 604, 38], [369, 842, 43], [113, 742, 41], [240, 923, 30], [636, 699, 36]]) +
      all(tree, [[484, 179], [295, 270], [257, 566], [165, 642], [111, 901], [649, 780], [402, 452], [713, 730]]) +
      house(399, 164, 98, "#866b47") +
      house(565, 857, 118, "#695a78") +
      house(683, 900, 113, "#927159") +
      `<path d="M290 688L207 608L198 492L149 430L113 452L122 540L157 617L234 726L286 753z" fill="#484c4c" opacity=".55"/><path d="M78 570v-35l12-20h20l11 20v35z" fill="#a09885" stroke="#3b3630" stroke-width="4"/><path d="M524 460l72-12" stroke="#a78b5d" stroke-width="14"/>`,
    all: [
    [[398, 179], [392, 308], [369, 442], [326, 510], [305, 579], [359, 697], [494, 750], [539, 810], [568, 880]],
    [[590, 895], [669, 899]],
  ],
    side: [
    [[390, 326], [478, 285], [514, 247]],
    [[358, 455], [524, 457], [643, 431]],
    [[527, 458], [582, 525], [670, 582]],
    [[305, 578], [245, 529]],
    [[308, 602], [224, 692], [115, 678], [102, 570]],
    [[224, 691], [166, 647]],
    [[495, 751], [437, 774]],
    [[573, 904], [566, 962]],
    [[689, 912], [732, 981]],
  ],
    o: [
    1,
    3,
    4,
    5,
    8,
    10,
    7,
  ],
    lab: {
      0: [562, 214, "start", ["Earth Scroll II x2"]],
      1: [689, 641, "middle", ["Shadowstep", "Garb"]],
      2: [245, 485, "middle", ["Mist X-Potion"]],
      3: [163, 600, "middle", ["Mist X-Ether"]],
      4: [451, 826, "middle", ["Healing Spring x3"]],
      5: [548, 1026, "middle", ["Anatomy of Magic"]],
      6: [18, 284, "start", ["Mist X-Potion", "Malbodooms"]],
    },
    mark: [
    [646, 414, 2, 748, 379, "end", "Necromonarch"],
    [104, 533, 6, 50, 571, "start", "Odin's Shadow"],
    [574, 893, 9, 576, 932, "middle", "Gronoa Shrine"],
    [690, 872, 11, 758, 824, "end", "Sanctissimus"],
    [741, 999, 12, 774, 1090, "end", "Catacumba"],
  ],
    sub: [
    [399, 112, "Duggle"],
    [238, 757, "Lower ravine"],
    [18, 460, "By airship", "start"],
  ],
  };
}

{
  L.gronoa_shrine = [
    ["Tablet Shard", 508, 805, "gronoa_shrine", "t"],
    ["Mist X-Ether", 673, 787, "gronoa_shrine", "c"],
    ["Magicite Cryst", 113, 563, "gronoa_shrine", "c"],
    ["Tablet Shard", 680, 584, "gronoa_shrine", "t"],
    ["Rod of Focus", 185, 281, "gronoa_shrine", "c"],
    ["Tablet Shard", 310, 279, "gronoa_shrine", "t"],
    ["Hermes Sandals", 602, 280, "gronoa_shrine", "c"],
  ];
  S.gronoa_shrine = {
    list: "gronoa_shrine",
    v: [0, 0, 800, 1140],
    z: 1.1,
    bz: .95,
    base: () =>
      `<rect width="800" height="1140" fill="#302e3a"/>` +
      `<path d="M121 1096V908H693V1096Z" fill="#716778" stroke="#4b4354" stroke-width="5" stroke-linejoin="round"/>` +
      `<path d="M62 866V671H759V866Z" fill="#716778" stroke="#4b4354" stroke-width="5" stroke-linejoin="round"/>` +
      `<path d="M46 610V384H755V610Z" fill="#716778" stroke="#4b4354" stroke-width="5" stroke-linejoin="round"/>` +
      `<path d="M125 338V110H701V338Z" fill="#716778" stroke="#4b4354" stroke-width="5" stroke-linejoin="round"/>` +
      `<path d="M238 84V13H566V84Z" fill="#716778" stroke="#4b4354" stroke-width="5" stroke-linejoin="round"/>` +
      roads(["M400 1038V904L392 835V735L356 636L390 520L537 517L540 605", "M390 520L213 529L108 562", "M540 605L683 584", "M530 600L502 527L528 430L187 430L186 357", "M185 357L188 289L419 258L598 282", "M419 258L419 173L421 56", "M393 741L575 761L678 788"], 25) +
      all(save, [[441, 966], [465, 162]]) +
      all(ladder, [[524, 402], [182, 360]]) +
      `<path d="M111 653h582m-578-17h573M149 378h586m-584-17h582" stroke="#504855" stroke-width="3" opacity=".75"/><path d="M391 938h-95m108-87h110m-105-11h102m-106-13h83m-97-8h80m24-639h44v-27h-44z" stroke="#57475f" stroke-width="5"/><path d="M391 56l31-30 31 30-31 19z" fill="#9d5ac0" stroke="#4f2d5d" stroke-width="4"/>`,
    all: [
    [[400, 1034], [400, 931], [390, 831], [391, 750], [354, 641], [389, 520], [538, 517]],
    [[539, 517], [526, 430], [187, 430], [183, 365], [187, 296], [352, 261], [419, 259], [420, 171], [420, 77]],
  ],
    side: [
    [[393, 741], [575, 761], [661, 785]],
    [[461, 748], [505, 791]],
    [[390, 520], [214, 529], [122, 558]],
    [[538, 522], [540, 604], [671, 585]],
    [[419, 257], [594, 279]],
  ],
    o: [
    1,
    2,
    3,
    4,
    5,
    6,
    7,
  ],
    lab: {
      0: [553, 850, "middle", ["Tablet Shard"]],
      1: [667, 744, "middle", ["Mist X-Ether"]],
      2: [113, 525, "start", ["Magicite Cryst"]],
      3: [694, 542, "middle", ["Tablet Shard"]],
      4: [182, 231, "middle", ["Rod of Focus"]],
      5: [313, 324, "middle", ["Tablet Shard"]],
      6: [606, 228, "middle", ["Hermes Sandals"]],
    },
    mark: [
    [420, 55, 8, 481, 57, "start", "Elfdrit"],
  ],
    sub: [
    [384, 1066, "Entrance"],
    [463, 999, "Save", "start"],
    [83, 701, "First basement", "start"],
    [71, 372, "Lower passage", "start"],
    [591, 433, "Down"],
    [183, 404, "Up"],
    [413, 195, "Elevator"],
    [691, 154, "Lowest level", "end"],
  ],
  };
}

{
  L.sanctissimus = [
    ["Tablet Shard", 706, 654, "sanctissimus", "t"],
    ["Whip of Affliction", 668, 807, "sanctissimus", "c"],
    ["Tablet Shard", 186, 354, "sanctissimus", "t"],
    ["Hero's Blade", 118, 251, "sanctissimus", "c"],
  ];
  S.sanctissimus = {
    list: "sanctissimus",
    v: [0, 0, 800, 1190],
    z: 1.1,
    bz: .95,
    base: () =>
      `<rect width="800" height="1190" fill="#302e3a"/>` +
      `<path d="M32 1135V922L768 923V1135Z" fill="#716778" stroke="#4b4354" stroke-width="5" stroke-linejoin="round"/>` +
      `<path d="M32 879V692H594V592H768V879Z" fill="#716778" stroke="#4b4354" stroke-width="5" stroke-linejoin="round"/>` +
      `<path d="M32 640V475H552V640Z" fill="#716778" stroke="#4b4354" stroke-width="5" stroke-linejoin="round"/>` +
      `<path d="M32 425V206H768V425Z" fill="#716778" stroke="#4b4354" stroke-width="5" stroke-linejoin="round"/>` +
      `<path d="M159 162V28H641V162Z" fill="#716778" stroke="#4b4354" stroke-width="5" stroke-linejoin="round"/>` +
      `<path d="M657 1031L715 899H85L78 809M510 804L547 658H71L70 565M430 568L489 441H738V341H640M461 258L442 191L397 163V110M547 682H661" fill="none" stroke="#a7976f" stroke-width="32" stroke-linejoin="round" stroke-linecap="round"/>` +
      [
          [63, 963, 138, 133, "p"],
          [250, 963, 200, 133, "p"],
          [512, 963, 217, 133, "p"],
          [58, 736, 156, 103, "p"],
          [252, 736, 170, 103, "p"],
          [446, 736, 123, 103, "p"],
          [590, 650, 150, 150, "g"],
          [57, 510, 162, 94, "p"],
          [316, 510, 178, 94, "p"],
          [67, 322, 160, 62, "p"],
          [269, 322, 182, 62, "p"],
          [505, 322, 220, 62, "p"],
          [143, 230, 205, 52, "p"],
          [449, 230, 196, 52, "p"],
          [180, 61, 440, 71, "p"],
        ].map(flat).join("") +
      all(save, [[134, 1043], [489, 1085], [218, 784], [489, 603], [395, 132]]) +
      all(ladder, [[715, 687], [678, 751], [633, 805]]) +
      `<path d="M207 350h116l19-79h141l20 84h59m-53 0v-85h69m-155 75v-68" stroke="#aeb8b4" fill="none" stroke-width="4" stroke-dasharray="8 7"/><path d="M426 120l48-29 46 29" stroke="#bb9bc8" fill="none" stroke-width="4"/>` +
      beast(366, 1011) + beast(625, 1009) + beast(134, 789) + beast(490, 789) + beast(109, 541) + beast(180, 541) + beast(407, 550),
    all: [
    [[169, 1052], [337, 1042], [603, 1039]],
    [[657, 1031], [715, 899], [85, 899], [78, 809], [105, 793], [459, 791]],
    [[510, 804], [547, 658], [71, 657], [70, 565], [128, 557], [393, 558]],
    [[430, 568], [489, 441], [738, 440], [738, 341], [640, 340], [577, 274], [503, 274], [500, 353], [204, 351]],
    [[461, 258], [442, 191], [397, 163], [397, 90], [298, 93]],
    [[306, 94], [516, 87]],
  ],
    side: [
    [[402, 791], [547, 682], [661, 678], [684, 697], [704, 669]],
    [[678, 721], [654, 746], [664, 795]],
    [[203, 353], [285, 378], [305, 271], [131, 254]],
  ],
    o: [
    5,
    6,
    10,
    11,
  ],
    lab: {
      0: [766, 627, "end", ["Tablet Shard"]],
      1: [750, 860, "end", ["Whip of Affliction"]],
      2: [171, 407, "middle", ["Tablet Shard"]],
      3: [128, 206, "middle", ["Hero's Blade"]],
    },
    mark: [
    [384, 1001, 1, 344, 1081, "middle", "Archaeoaevis"],
    [643, 999, 2, 619, 1076, "middle", "Dad Bomb"],
    [152, 779, 3, 137, 871, "middle", "Test Rider"],
    [698, 710, 4, 770, 756, "end", "Violet Pot"],
    [505, 778, 7, 489, 875, "middle", "Yakhanati"],
    [151, 526, 8, 136, 588, "middle", "Arch Gargoyles"],
    [426, 538, 9, 399, 588, "middle", "Dragon"],
    [279, 82, 12, 272, 119, "middle", "Lasswell"],
    [542, 82, 13, 547, 118, "middle", "Gelidus"],
  ],
    sub: [
    [124, 1111, "Entrance"],
    [403, 952, "First two trials"],
    [320, 724, "Second hall"],
    [635, 683, "Hidden"],
    [385, 497, "Last trials"],
    [692, 230, "Crystal lifts"],
    [650, 371, "Down twice"],
    [475, 311, "Up"],
    [337, 309, "Up again"],
    [315, 399, "Hidden lift"],
    [393, 47, "Inner chamber"],
  ],
  };
}
