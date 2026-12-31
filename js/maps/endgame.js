// Endgame maps, in guide order. L holds the pickups and S holds the drawings.

{
  L.lateoverview = [];
  S.lateoverview = {
    list: "lateoverview",
    v: [0, 0, 800, 960],
    z: 1,
    bz: 1,
    base: () =>
      '<rect width="800" height="960" fill="#3d6d86"/>'
      + roads(["M206 165H582V435H208V710H582"], 21)
      + '<g stroke="#273836" stroke-width="4" fill="#718957"><path d="M45 65L153 37L319 58L365 134L324 237L130 248L41 180z"/><path d="M463 51L638 43L756 91L770 186L677 241L485 228L431 150z"/><path d="M45 354L172 314L342 356L369 443L300 520L118 532L38 456z"/><path d="M437 343L627 313L751 370L773 462L673 530L480 513L426 431z"/><path d="M48 629L168 595L333 626L368 706L324 785L137 807L37 749z"/><path d="M461 617L654 602L755 656L776 749L677 810L480 783L426 710z"/></g>'
      + all(peak, [[576, 160, 48], [185, 468, 48], [238, 452, 32], [538, 141, 24]])
      + all(tree, [[91, 208], [287, 191], [648, 219], [97, 489], [730, 466], [759, 689], [123, 753]])
      + all(house, [[205, 180, 70, "#626689"], [585, 461, 92, "#ad8e56"], [206, 737, 112, "#9b674a"]])
      + '<ellipse cx="581" cy="729" rx="68" ry="35" fill="#917a66" stroke="#39443b" stroke-width="5"/><ellipse cx="581" cy="729" rx="41" ry="17" fill="#464140"/>'
      + '<path d="M33 286h54m639 0h42M23 562h78m584 0h56M125 860h55m365 15h110" stroke="#8db6c7" stroke-width="4" stroke-linecap="round"/>',
    all: [
      [[207, 160], [582, 160], [582, 432], [208, 432], [208, 708], [582, 708]],
    ],
    side: [],
    lab: [],
    mark: [
      [207, 129, 1, 207, 271, "middle", "Crystal Tower"],
      [582, 129, 2, 582, 271, "middle", "Dragon's Maw"],
      [582, 401, 3, 582, 543, "middle", "Chamber of Arms"],
      [208, 401, 4, 208, 543, "middle", "Cave Masters"],
      [208, 677, 5, 208, 819, "middle", "Colosseum"],
      [582, 677, 6, 582, 819, "middle", "Ardra Crater"],
    ],
    sub: [
      [400, 922, "Suggested order"],
    ],
  };
}

{
  L.cavemasters = [];
  S.cavemasters = {
    list: "cavemasters",
    v: [0, 0, 800, 1100],
    z: 1,
    bz: 1,
    base: () =>
      '<rect width="800" height="1100" fill="#3d6d86"/>'
      + ([[42, 40, 320, 187, "#8d7b51"], [432, 40, 320, 187, "#697d4d"], [33, 266, 333, 227, "#5c7851"], [432, 266, 330, 227, "#82664e"], [39, 526, 323, 227, "#8798a5"], [431, 526, 328, 227, "#69694f"], [42, 794, 718, 262, "#5a754b"]]).map(([x,y,w,h,c]) => `<path d="M${x} ${y+38}l52-32h${w-104}l52 31v${h-69}l-48 32H${x+40}l-40-35z" fill="${c}" stroke="#31443c" stroke-width="4"/>`).join("")
      + all(peak, [[57, 141, 22], [723, 155, 24], [63, 428, 23], [471, 378, 22], [64, 625, 20], [467, 668, 19], [525, 993, 26]])
      + all(tree, [[267, 163], [520, 164], [207, 354], [480, 441], [305, 693], [738, 692], [244, 976], [480, 959]])
      + all((x, y) => '<path d="M' + (x-22) + ' ' + (y+26) + 'l9-24 13-9 13 9 9 24z" fill="#6c6251" stroke="#2c2d24" stroke-width="3"/><path d="M' + (x-9) + ' ' + (y+26) + 'q0-22 9-22t9 22z" fill="#292922"/>', [[179, 117], [596, 117], [83, 350], [183, 424], [602, 360], [692, 433], [155, 614], [248, 685], [290, 349], [521, 615], [613, 697], [700, 616], [130, 905], [390, 905], [661, 905]]),
    all: [
      [[397, 68], [397, 868]],
    ],
    side: [
      [[397, 117], [210, 117]],
      [[397, 117], [565, 117]],
      [[397, 349], [322, 349]],
      [[258, 349], [115, 349]],
      [[183, 349], [183, 392]],
      [[397, 360], [570, 360]],
      [[634, 360], [692, 360], [692, 401]],
      [[397, 614], [187, 614]],
      [[248, 614], [248, 653]],
      [[397, 614], [489, 614]],
      [[553, 614], [668, 614]],
      [[613, 614], [613, 665]],
      [[397, 846], [130, 846], [130, 873]],
      [[397, 846], [661, 846], [661, 873]],
    ],
    lab: [],
    mark: [
      [179, 117, 1, 179, 172, "middle", "Marauder"],
      [596, 117, 2, 596, 172, "middle", "Shoggoth"],
      [83, 350, 3, 83, 405, "middle", "Rukh"],
      [183, 424, 4, 183, 479, "middle", "Mindflayer"],
      [602, 360, 5, 602, 415, "middle", "Gogmagog"],
      [692, 433, 6, 692, 488, "middle", "Pyroviper"],
      [155, 614, 7, 155, 669, "middle", "Salome"],
      [248, 685, 8, 248, 740, "middle", "Jotunn"],
      [290, 349, 9, 290, 404, "middle", "Malboro Varietas"],
      [521, 615, 10, 521, 670, "middle", "Catacumba"],
      [613, 697, 11, 613, 752, "middle", "Necromonarch"],
      [700, 616, 12, 700, 671, "middle", "Humbaba"],
      [130, 905, 13, 130, 960, "middle", "Tartarosaurus"],
      [390, 905, 14, 390, 960, "middle", "Titanoraidos"],
      [661, 905, 15, 661, 960, "middle", "Malboro Menace"],
    ],
    sub: [
      [200, 83, "Grandshelt"],
      [594, 83, "Dirnado"],
      [190, 311, "Olderion"],
      [599, 312, "Zoldaad"],
      [190, 566, "Mysidia"],
      [596, 565, "Gronoa"],
      [400, 1022, "Pharm and its islands"],
    ],
  };
}

{
  L.chamberarms = [
    ["Ragnarok", 142, 827, "chamberarms", "g"],
    ["Sasuke's Blade", 400, 827, "chamberarms", "g"],
    ["Artemis Bow", 658, 827, "chamberarms", "g"],
    ["Thor's Hammer", 142, 597, "chamberarms", "g"],
    ["Last Resort", 400, 597, "chamberarms", "g"],
    ["Arcturus", 658, 597, "chamberarms", "g"],
    ["Wizard's Rod", 142, 367, "chamberarms", "g"],
    ["Fire Birch", 400, 367, "chamberarms", "g"],
    ["Tatenashi Armor", 658, 367, "chamberarms", "g"],
    ["Mirage Vest", 142, 137, "chamberarms", "g"],
    ["Lordly Robes", 400, 137, "chamberarms", "g"],
    ["Gold Hairpin", 658, 137, "chamberarms", "g"],
  ];
  S.chamberarms = {
    list: "chamberarms",
    v: [0, 0, 800, 1040],
    z: 1,
    bz: 1,
    base: () =>
      '<rect width="800" height="1040" fill="#29272d"/>'
      + [[32,47,736,925,"0"],[375,65,50,920,"s"]].map(slab).join("")
      + [[35, 764, 214, 135, "s"], [293, 764, 214, 135, "s"], [551, 764, 214, 135, "s"], [35, 534, 214, 135, "s"], [293, 534, 214, 135, "s"], [551, 534, 214, 135, "s"], [35, 304, 214, 135, "s"], [293, 304, 214, 135, "s"], [551, 304, 214, 135, "s"], [35, 74, 214, 135, "s"], [293, 74, 214, 135, "s"], [551, 74, 214, 135, "s"]].map(slab).join("")
      + all((x,y) => `<path d="M${x-23} ${y+20}h46l-5-28h-36z" fill="#8c7c66" stroke="#3c3430" stroke-width="3"/><path d="M${x} ${y-25}l12 15-12 12-12-12z" fill="#7bd5cc" stroke="#2a6d69" stroke-width="3"/>`, [[142, 827], [400, 827], [658, 827], [142, 597], [400, 597], [658, 597], [142, 367], [400, 367], [658, 367], [142, 137], [400, 137], [658, 137]]),
    all: [
      [[400, 999], [400, 186]],
    ],
    side: [
      [[400, 921], [142, 921], [142, 853]],
      [[400, 921], [658, 921], [658, 853]],
      [[400, 691], [142, 691], [142, 623]],
      [[400, 691], [658, 691], [658, 623]],
      [[400, 461], [142, 461], [142, 393]],
      [[400, 461], [658, 461], [658, 393]],
      [[400, 231], [142, 231], [142, 163]],
      [[400, 231], [658, 231], [658, 163]],
    ],
    lab: [
      [142, 888, "middle", ["Ragnarok"]],
      [400, 888, "middle", ["Sasuke's Blade"]],
      [658, 888, "middle", ["Artemis Bow"]],
      [142, 658, "middle", ["Thor's Hammer"]],
      [400, 658, "middle", ["Last Resort"]],
      [658, 658, "middle", ["Arcturus"]],
      [142, 428, "middle", ["Wizard's Rod"]],
      [400, 428, "middle", ["Fire Birch"]],
      [658, 428, "middle", ["Tatenashi Armor"]],
      [142, 198, "middle", ["Mirage Vest"]],
      [400, 198, "middle", ["Lordly Robes"]],
      [658, 198, "middle", ["Gold Hairpin"]],
    ],
    mark: [],
    sub: [
      [400, 1025, "Chamber entrance"],
    ],
  };
}

{
  L.arenaend = [
    ["Magicite Cryst", 202, 888, "arenaend", "g"],
    ["Reflect Ring", 202, 724, "arenaend", "g"],
    ["Barrier Ring", 202, 560, "arenaend", "g"],
    ["Protect Ring", 202, 396, "arenaend", "g"],
    ["Magicite Cryst", 202, 232, "arenaend", "g"],
    ["Super Ribbon", 591, 232, "arenaend", "g"],
    ["Lorica Sancta", 591, 396, "arenaend", "g"],
    ["Lorica Apocalyptica", 591, 560, "arenaend", "g"],
    ["Dragon Seal", 591, 724, "arenaend", "g"],
    ["Omega Badge", 591, 888, "arenaend", "g"],
  ];
  S.arenaend = {
    list: "arenaend",
    v: [0, 0, 800, 1060],
    z: 1,
    bz: 1,
    base: () =>
      '<rect width="800" height="1060" fill="#3a342f"/>'
      + [[55,111,689,856,"0"],[103,131,592,797,"s"]].map(slab).join("")
      + '<ellipse cx="398" cy="519" rx="324" ry="397" fill="#8c6549" stroke="#432f25" stroke-width="9"/><ellipse cx="398" cy="519" rx="297" ry="379" fill="#ae855b" stroke="#dbbb8a" stroke-width="5"/><path d="M130 506h540m-270-337v713" stroke="#895941" stroke-width="4" stroke-dasharray="8 11"/>'
      + [[126, 866, 152, 67, "s"], [126, 702, 152, 67, "s"], [126, 538, 152, 67, "s"], [126, 374, 152, 67, "s"], [126, 210, 152, 67, "s"], [515, 210, 152, 67, "s"], [515, 374, 152, 67, "s"], [515, 538, 152, 67, "s"], [515, 702, 152, 67, "s"], [515, 866, 152, 67, "s"]].map(slab).join("")
      + save(397, 943),
    all: [
      [[397, 1000], [397, 888], [250, 888], [250, 232], [543, 232], [543, 888]],
    ],
    side: [
      [[250, 888], [202, 888]],
      [[250, 724], [202, 724]],
      [[250, 560], [202, 560]],
      [[250, 396], [202, 396]],
      [[250, 232], [202, 232]],
      [[543, 232], [591, 232]],
      [[543, 396], [591, 396]],
      [[543, 560], [591, 560]],
      [[543, 724], [591, 724]],
      [[543, 888], [591, 888]],
    ],
    lab: [
      [202, 942, "middle", ["Magicite Cryst"]],
      [202, 778, "middle", ["Reflect Ring"]],
      [202, 614, "middle", ["Barrier Ring"]],
      [202, 450, "middle", ["Protect Ring"]],
      [202, 286, "middle", ["Magicite Cryst"]],
      [591, 286, "middle", ["Super Ribbon"]],
      [591, 450, "middle", ["Lorica Sancta"]],
      [591, 614, "middle", ["Lorica Apocalyptica"]],
      [591, 778, "middle", ["Dragon Seal"]],
      [591, 942, "middle", ["Omega Badge"]],
    ],
    mark: [],
    sub: [
      [202, 161, "Gladiator League"],
      [590, 161, "Champion League"],
      [398, 1034, "Entrance"],
    ],
  };
}
