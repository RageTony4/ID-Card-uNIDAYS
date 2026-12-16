import { applyContacts } from './mockupContacts';

export type Point2D = [number, number];

export interface Contact {
  points: Point2D[];
  // Native photo pixels. Direction, softness and strength vary between grips.
  shadow: [dx: number, dy: number, blur: number, opacity: number];
  featherPx: number;
}

export interface CalibratedSceneConfig {
  id: string;
  matchKeys: string[];
  tl: Point2D;
  tr: Point2D;
  br: Point2D;
  bl: Point2D;
  cornerRadius?: number;
  maskExpand?: number;
  effects?: SurfacePatch[];
  surfaceContact?: boolean;
  softnessPx?: number;
  hasPlasticSleeve?: boolean;
  lightingBlend?: number;
  slotPunch?: { u1: number; v1: number; u2: number; v2: number; angle?: number };
  foregroundPolygons?: Contact[];
}

// Keep contact tracings in native pixel coordinates so they can be checked
// against the photographs. Each open curve ends outside the card.
function contact(
  width: number, height: number, path: Point2D[],
  shadow: Contact['shadow'], featherPx = 0.85
): Contact {
  return { points: path.map(([x, y]) => [x / width, y / height]), shadow, featherPx };
}

export const CALIBRATED_SCENES: CalibratedSceneConfig[] = [
  {
    id: 'scene_01',
    matchKeys: ['021b0u', 'scene_01'],
    tl: [0.20579, 0.40135],
    tr: [0.70313, 0.44179],
    br: [0.69322, 0.92525],
    bl: [0.19017, 0.88787],
    cornerRadius: 0.036,
    surfaceContact: true,
    hasPlasticSleeve: true,
    effects: [
      { path: 'M510 630 L1895 622 L1844 865 Q1084 748 502 941 Z', blur: 78, opacity: 0.069, color: '#fff5d8' }
    ],
    lightingBlend: 0.10
  },
  {
    id: 'scene_02',
    matchKeys: ['6rjppv', 'scene_02'],
    tl: [0.07817, 0.16577],
    tr: [0.93261, 0.16577],
    br: [0.95013, 0.71294],
    bl: [0.06739, 0.71429],
    cornerRadius: 0.04,
    softnessPx: 0.73,
    hasPlasticSleeve: false,
    effects: [
      { path: 'M97 91 Q219 330 704 413 L713 111 Z', blur: 39, opacity: 0.036, color: '#d5e2f4' }
    ],
    lightingBlend: 0.12,
    foregroundPolygons: [
      contact(742, 742, [
        [33, 329], [50, 337], [61, 342], [68, 349], [72, 358], [74, 371],
        [75, 382], [73, 394], [67, 406], [58, 417], [48, 424], [34, 431]
      ], [3, 5, 6, 0.21], 1.45)
    ]
  },
  {
    id: 'scene_03',
    matchKeys: ['j9s890', 'scene_03'],
    tl: [0.33699, 0.35880],
    tr: [0.69595, 0.35880],
    br: [0.69679, 0.65046],
    bl: [0.33699, 0.65162],
    cornerRadius: 0.009,
    hasPlasticSleeve: true,
    effects: [
      { path: 'M350 292 L615 283 L420 553 L368 544 Z', blur: 26, opacity: 0.08, color: '#fff7e6' }
    ],
    lightingBlend: 0.10,
    foregroundPolygons: [
      contact(1184, 864, [
        [377, 529], [392, 522], [401, 519], [413, 520], [423, 523], [432, 530],
        [438, 539], [441, 549], [440, 562], [436, 572], [418, 596], [370, 595]
      ], [3, 1, 5, 0.14]),
      contact(1184, 864, [
        [851, 530], [836, 517], [820, 513], [810, 515], [799, 521], [792, 531],
        [790, 544], [791, 557], [797, 568], [805, 585], [858, 590]
      ], [-8, 3, 9, 0.32], 1.1)
    ]
  },
  {
    id: 'scene_04',
    matchKeys: ['0nk6tf', 'scene_04'],
    tl: [0.31926, 0.27199],
    tr: [0.70861, 0.27431],
    br: [0.71030, 0.60069],
    bl: [0.31672, 0.60069],
    cornerRadius: 0.028,
    hasPlasticSleeve: true,
    effects: [
      { path: 'M716 560 Q744 509 769 498 Q782 490 806 488 L852 451 L870 536 Z', blur: 3.2, opacity: 0.36, color: '#191722' }
    ],
    lightingBlend: 0.18,
    foregroundPolygons: [
      contact(1184, 864, [
        [349, 466], [364, 464], [378, 462], [394, 464], [407, 471], [416, 481],
        [420, 493], [421, 505], [418, 519], [411, 529], [396, 545], [349, 545]
      ], [2, 3, 4, 0.12]),
      contact(1184, 864, [
        [869, 475], [852, 468], [840, 466], [829, 467], [821, 472], [814, 478],
        [807, 485], [804, 495], [803, 508], [805, 521], [817, 543], [867, 543]
      ], [-5, 4, 5, 0.14], 1.1)
    ]
  },
  {
    id: 'scene_05',
    matchKeys: ['jkxmsd', 'scene_05'],
    tl: [0.37500, 0.36574],
    tr: [0.77111, 0.37500],
    br: [0.80068, 0.71412],
    bl: [0.35473, 0.70139],
    cornerRadius: 0.038,
    surfaceContact: true,
    hasPlasticSleeve: true,
    lightingBlend: 0.10,
    slotPunch: { u1: 0.50929, v1: 0.38310, u2: 0.63767, v2: 0.40509, angle: 1.1 }
  },
  {
    id: 'scene_06',
    matchKeys: ['mdd3ye', 'scene_06'],
    tl: [0.27111, 0.29745],
    tr: [0.83953, 0.31019],
    br: [0.88260, 0.79051],
    bl: [0.22804, 0.77199],
    cornerRadius: 0.038,
    surfaceContact: true,
    hasPlasticSleeve: false,
    effects: [
      { path: 'M777 360 L1050 403 L1048 424 L770 380 Z M766 393 L1040 438 L1039 457 L759 414 Z M754 427 L1027 473 L1024 493 L749 448 Z', blur: 5, opacity: 0.21, color: '#fffbd6' }
    ],
    lightingBlend: 0.16
  },
  {
    id: 'scene_07',
    matchKeys: ['2n4y4c1h3m', 'scene_07'],
    // Fits directly inside the inner card pocket of the frosted badge holder (below the top slot)
    tl: [0.33953, 0.41169],
    tr: [0.70777, 0.40915],
    br: [0.71959, 0.74333],
    bl: [0.33193, 0.74587],
    cornerRadius: 0.023,
    surfaceContact: true,
    hasPlasticSleeve: true,
    effects: [
      { path: 'M390 294 L873 293 L877 332 Q450 313 384 352 Z', blur: 12, opacity: 0.1, color: '#151e29' }
    ],
    lightingBlend: 0.12
  },
  {
    id: 'scene_08',
    matchKeys: ['5p6r5h5n01', 'scene_08'],
    tl: [0.20156, 0.34656],
    tr: [0.87813, 0.34238],
    br: [0.89531, 0.93946],
    bl: [0.18906, 0.92693],
    cornerRadius: 0.035,
    surfaceContact: true,
    hasPlasticSleeve: false,
    lightingBlend: 0.12
  },
  {
    id: 'scene_09',
    matchKeys: ['000v4c1d4e', 'scene_09'],
    tl: [0.1827, 0.1049],
    tr: [0.7667, 0.1127],
    br: [0.8176, 0.8434],
    bl: [0.1626, 0.902],
    cornerRadius: 0.038,
    surfaceContact: true,
    hasPlasticSleeve: false,
    effects: [
      { path: 'M230 75 L1160 83 Q695 217 523 505 L344 881 Z', blur: 78, opacity: 0.083, color: '#fff6eb' }
    ],
    lightingBlend: 0.20
  },
  {
    id: 'scene_10',
    matchKeys: ['6l3b513840', 'scene_10'],
    tl: [0.11944, 0.18743],
    tr: [0.83056, 0.21471],
    br: [0.81759, 0.78055],
    bl: [0.11204, 0.76038],
    cornerRadius: 0.029,
    surfaceContact: true,
    hasPlasticSleeve: true,
    effects: [
      { path: 'M95 150 Q171 109 300 128 L920 173 L920 254 Q742 143 455 191 Q361 213 212 176 Q120 163 90 271Z', blur: 9, opacity: 0.12, color: '#f4f2f3' },
      { path: 'M895 133 L905 268 L838 163 Z M638 164 L806 208 L784 225Z', blur: 5, opacity: 0.2, color: '#dee7ec' }
    ],
    lightingBlend: 0.14
  },
  {
    id: 'scene_11',
    matchKeys: ['243o6m301q', 'scene_11'],
    tl: [0.01250, 0.18611],
    tr: [0.85000, 0.18889],
    br: [0.86181, 0.87222],
    bl: [0.00625, 0.9295],
    cornerRadius: 0.034,
    hasPlasticSleeve: false,
    lightingBlend: 0.16,
    foregroundPolygons: [
      contact(1440, 1080, [
        [433, 1008], [451, 985], [471, 978], [495, 973], [523, 970], [559, 971],
        [594, 975], [643, 992], [654, 1029], [425, 1029]
      ], [1, -3, 6, 0.16], 1.35)
    ]
  },
  {
    id: 'scene_12',
    matchKeys: ['4n6f2g4720', 'scene_12'],
    tl: [0.24239, 0.30477],
    tr: [0.73394, 0.31389],
    br: [0.73529, 0.79006],
    bl: [0.23462, 0.77840],
    cornerRadius: 0.036,
    surfaceContact: true,
    hasPlasticSleeve: false,
    lightingBlend: 0.14
  },
  {
    id: 'scene_13',
    matchKeys: ['5e27000y3s', 'scene_13'],
    tl: [0.01204, 0.38494],
    tr: [0.88148, 0.38145],
    br: [0.85926, 0.79219],
    bl: [0.02685, 0.76918],
    cornerRadius: 0.037,
    softnessPx: 0.59,
    hasPlasticSleeve: false,
    effects: [
      { path: 'M215 1106 Q334 1047 488 1010 Q662 966 774 957 L790 1096 L412 1170 L201 1145 Z', blur: 3, opacity: 0.29, color: '#152343' }
    ],
    lightingBlend: 0.14,
    foregroundPolygons: [
      contact(1080, 1434, [
        [411, 1157], [467, 1127], [503, 1104], [540, 1077], [567, 1057], [609, 1029],
        [645, 1002], [675, 984], [700, 974], [735, 963], [755, 957], [782, 956],
        [805, 961], [829, 963], [855, 972], [876, 987], [896, 1007], [908, 1027],
        [916, 1050], [919, 1073], [917, 1097], [911, 1115], [900, 1137], [877, 1175],
        [409, 1189]
      ], [-5, -3, 6, 0.14], 1)
    ]
  },
  {
    id: 'scene_14',
    matchKeys: ['3y512p0g01', 'scene_14'],
    tl: [0.30912, 0.32407],
    tr: [0.73142, 0.31366],
    br: [0.74747, 0.69676],
    bl: [0.30405, 0.70718],
    cornerRadius: 0.036,
    surfaceContact: true,
    hasPlasticSleeve: true,
    effects: [
      { path: 'M357 582 Q392 566 488 568 C566 571 553 605 493 619 L312 622 Z', blur: 10, opacity: 0.36, color: '#fffdf8' }
    ],
    lightingBlend: 0.14,
    slotPunch: { u1: 0.48649, v1: 0.33449, u2: 0.55997, v2: 0.35417, angle: -1 }
  },
  {
    id: 'scene_15',
    matchKeys: ['2i55155k27', 'scene_15'],
    tl: [0.00696, 0.32656],
    tr: [0.96100, 0.31719],
    br: [0.97772, 0.65547],
    bl: [0.01253, 0.66797],
    cornerRadius: 0.037,
    hasPlasticSleeve: false,
    lightingBlend: 0.20
  },
  {
    id: 'scene_16',
    matchKeys: ['4e411e195u', 'scene_16'],
    tl: [0.05299, 0.22222],
    tr: [0.97283, 0.21916],
    br: [0.98098, 0.66055],
    bl: [0.04620, 0.65749],
    cornerRadius: 0.037,
    surfaceContact: true,
    hasPlasticSleeve: false,
    lightingBlend: 0.14
  },
  {
    id: 'scene_17',
    matchKeys: ['30416n5j5f', 'scene_17'],
    tl: [0.02038, 0.30963],
    tr: [1.00679, 0.33563],
    br: [1.00679, 0.68272],
    bl: [0.00272, 0.67584],
    cornerRadius: 0.04,
    surfaceContact: true,
    hasPlasticSleeve: false,
    lightingBlend: 0.14
  },
  {
    id: 'scene_18',
    matchKeys: ['6q2k3h3j5y', 'scene_18'],
    tl: [0.16033, 0.24275],
    tr: [0.84103, 0.28623],
    br: [0.84239, 0.83333],
    bl: [0.15489, 0.87138],
    cornerRadius: 0.036,
    hasPlasticSleeve: false,
    effects: [
      { path: 'M194 332 a46 46 0 1 0 92 0 a46 46 0 1 0 -92 0', blur: 17, opacity: 0.115, color: '#e6eef7' },
      { path: 'M225 332 a15 15 0 1 0 30 0 a15 15 0 1 0 -30 0', blur: 7, opacity: 0.23, color: '#ffffff' }
    ],
    lightingBlend: 0.18,
    foregroundPolygons: [
      contact(736, 552, [
        [91, 145], [115, 147], [139, 148], [158, 147], [178, 144], [193, 140],
        [201, 135], [201, 115], [90, 111]
      ], [1, 2, 3, 0.19], 1.25),
      contact(736, 552, [
        [92, 484], [126, 474], [155, 469], [180, 468], [198, 468], [220, 470],
        [244, 473], [265, 478], [296, 497], [100, 508]
      ], [0, -2, 3, 0.13], 1.15)
    ]
  },
  {
    id: 'scene_19',
    matchKeys: ['6n6e3m654l', 'scene_19'],
    tl: [0.01902, 0.30785],
    tr: [0.93614, 0.30377],
    br: [0.96060, 0.73802],
    bl: [0.01630, 0.75637],
    cornerRadius: 0.037,
    surfaceContact: true,
    hasPlasticSleeve: false,
    effects: [
      { path: 'M486 800 Q592 559 764 555 L780 790Z', blur: 58, opacity: 0.12, color: '#fffbdd' }
    ],
    lightingBlend: 0.14
  },
  {
    id: 'scene_20',
    matchKeys: ['0p5117681p', 'scene_20'],
    tl: [0.08288, 0.40163],
    tr: [0.91576, 0.41692],
    br: [0.92255, 0.81957],
    bl: [0.05707, 0.81346],
    cornerRadius: 0.036,
    surfaceContact: true,
    hasPlasticSleeve: false,
    lightingBlend: 0.14,
    slotPunch: { u1: 0.83288, v1: 0.54027, u2: 0.86005, v2: 0.63507, angle: -0.5 }
  },
  {
    id: 'natural_view_19',
    matchKeys: ['3k0t4v194f', 'natural_view_19'],
    tl: [0.09684, 0.18478],
    tr: [0.84404, 0.18478],
    br: [0.84404, 0.83832],
    bl: [0.09684, 0.83832],
    cornerRadius: 0.037,
    surfaceContact: true,
    hasPlasticSleeve: false,
    effects: [
      { path: 'M57 113 L385 100 L588 668 L40 698 Z', blur: 84, opacity: 0.032, color: '#fff7e9' }
    ],
    lightingBlend: 0.12
  },
  {
    id: 'scene_22',
    matchKeys: ['1p23565p63', 'scene_22'],
    tl: [0.00313, 0.46567],
    tr: [0.95455, 0.47095],
    br: [0.94357, 0.80546],
    bl: [0.00157, 0.80106],
    cornerRadius: 0.035,
    hasPlasticSleeve: false,
    lightingBlend: 0.14,
    foregroundPolygons: [
      contact(638, 1136, [
        [639, 864], [618, 860], [603, 861], [591, 868], [581, 878], [573, 894],
        [573, 912], [578, 929], [591, 950], [650, 950]
      ], [-17, 7, 12, 0.33], 1.9)
    ]
  },
  {
    id: 'natural_view_21',
    matchKeys: ['58086o0p28', 'natural_view_21'],
    tl: [0.07422, 0.09766],
    tr: [0.92773, 0.09766],
    br: [0.93034, 0.90918],
    bl: [0.06901, 0.90918],
    cornerRadius: 0.038,
    surfaceContact: true,
    hasPlasticSleeve: true,
    lightingBlend: 0.10
  },
  {
    id: 'scene_seton_656u69492z',
    matchKeys: ['656u69492z', 'scene_seton'],
    tl: [0.13995, 0.18552],
    tr: [0.80978, 0.16616],
    br: [0.82337, 0.49032],
    bl: [0.14130, 0.49745],
    cornerRadius: 0.037,
    hasPlasticSleeve: false,
    effects: [
      { path: 'M69 312 Q137 314 139 348 L138 500 L82 506 Z', blur: 4.4, opacity: 0.26, color: '#2b2d47' }
    ],
    lightingBlend: 0.16,
    foregroundPolygons: [
      contact(736, 981, [
        [72, 282], [91, 281], [104, 284], [115, 289], [124, 295], [127, 301],
        [125, 308], [120, 320], [124, 332], [125, 346], [124, 361], [119, 379],
        [112, 397], [101, 416], [82, 441], [63, 443]
      ], [6, 8, 5, 0.17], 1.25)
    ]
  },
  {
    id: 'scene_byu_6o4f1c3r4o',
    matchKeys: ['6o4f1c3r4o', 'scene_byu'],
    tl: [0.02288, 0.24673],
    tr: [0.93791, 0.23039],
    br: [0.93464, 0.79412],
    bl: [0.04085, 0.80392],
    cornerRadius: 0.032,
    softnessPx: 0.78,
    hasPlasticSleeve: false,
    effects: [
      { path: 'M-30 550 L-12 356 Q196 403 336 566 Z', blur: 61, opacity: 0.11, color: '#ffcc86' }
    ],
    lightingBlend: 0.16,
    foregroundPolygons: [
      contact(612, 612, [
        [378, 121], [382, 137], [390, 144], [412, 144], [433, 146], [462, 151],
        [487, 150], [509, 147], [528, 144], [548, 149], [588, 157], [601, 107],
        [381, 102]
      ], [0, 2, 3, 0.19], 1.15),
      contact(612, 612, [
        [393, 512], [406, 490], [421, 482], [441, 480], [458, 476], [479, 472],
        [508, 469], [531, 468], [557, 470], [580, 473], [605, 490], [600, 528],
        [394, 531]
      ], [-1, -3, 4, 0.12], 1.2)
    ]
  },
  {
    id: 'scene_durham_303r4n681v',
    matchKeys: ['303r4n681v', 'scene_durham'],
    tl: [0.17935, 0.25000],
    tr: [0.85598, 0.25725],
    br: [0.87092, 0.81884],
    bl: [0.17935, 0.84964],
    cornerRadius: 0.035,
    surfaceContact: true,
    hasPlasticSleeve: false,
    effects: [
      { path: 'M445 87 L537 91 L535 157 L611 153 L627 209 L537 214 L518 315 L468 309 L462 220 L401 212 L400 163 L449 148 Z', blur: 17, opacity: 0.27, color: '#fffff5' }
    ],
    lightingBlend: 0.16
  },
  {
    id: 'scene_hws_170p6e501a',
    matchKeys: ['170p6e501a', 'scene_hws'],
    tl: [0.03804, 0.21875],
    tr: [1.01766, 0.21060],
    br: [1.01766, 0.81929],
    bl: [0.05027, 0.82609],
    cornerRadius: 0.034,
    hasPlasticSleeve: false,
    effects: [
      { path: 'M-50 128 Q160 170 298 124 L221 173 L32 203 Z', blur: 16, opacity: 0.12, color: '#c64970' }
    ],
    lightingBlend: 0.18,
    foregroundPolygons: [
      contact(736, 736, [
        [9, 182], [25, 176], [53, 170], [83, 164], [112, 160], [140, 150],
        [162, 119], [10, 99]
      ], [6, 9, 9, 0.34], 1.7),
      contact(736, 736, [
        [8, 580], [37, 581], [64, 582], [94, 585], [116, 590], [137, 598],
        [150, 607], [161, 621], [161, 644], [4, 643]
      ], [1, -3, 4, 0.19], 1.1)
    ]
  },
  {
    id: 'scene_utas_1i5g121y6m',
    matchKeys: ['1i5g121y6m', 'scene_utas'],
    tl: [0.12500, 0.12500],
    tr: [0.82031, 0.05833],
    br: [0.81875, 0.70000],
    bl: [0.13906, 0.67500],
    cornerRadius: 0.037,
    softnessPx: 1.05,
    hasPlasticSleeve: false,
    effects: [
      { path: 'M-18 0 L156 0 Q153 104 391 339 L49 350 Z', blur: 20, opacity: 0.09, color: '#c8cdf1' }
    ],
    lightingBlend: 0.18
  },
  {
    id: 'scene_usu_3350531a5z',
    matchKeys: ['3350531a5z', 'scene_usu'],
    tl: [0.05800, 0.21800],
    tr: [0.97800, 0.23400],
    br: [0.97600, 0.80800],
    bl: [0.05000, 0.80800],
    cornerRadius: 0.035,
    surfaceContact: true,
    softnessPx: 0.69,
    hasPlasticSleeve: false,
    effects: [
      { path: 'M319 101 L284 134 L325 150 L337 138 Z M275 148 L265 165 L355 200 L362 184 Z M253 175 L243 189 L349 229 L360 212 Z M239 201 L231 218 L345 255 L349 240 Z', blur: 3, opacity: 0.2, color: '#fffae9' },
      { path: 'M276 100 L489 106 L500 419 L161 420 Z', blur: 28, opacity: 0.061, color: '#fff6e6' }
    ],
    lightingBlend: 0.16
  },
  {
    id: 'scene_52426q1b6r',
    matchKeys: ['52426q1b6r', 'scene_52426q1b6r'],
    tl: [0.05383, 0.02609],
    tr: [0.96273, 0.11014],
    br: [0.9224, 0.9014],
    bl: [0.0176, 0.83],
    cornerRadius: 0.035,
    softnessPx: 0.8,
    hasPlasticSleeve: false,
    effects: [
      { path: 'M-26 0 L260 0 L370 331 L0 297 Z', blur: 32, opacity: 0.078, color: '#7493ff' }
    ],
    lightingBlend: 0.16
  },
  {
    id: 'scene_m4_230d4i6o3l',
    matchKeys: ['230d4i6o3l', 'scene_m4'],
    tl: [0.03265, 0.14116],
    tr: [0.90340, 0.11395],
    br: [0.91701, 0.80102],
    bl: [0.04898, 0.82993],
    cornerRadius: 0.034,
    surfaceContact: true,
    softnessPx: 0.64,
    hasPlasticSleeve: false,
    lightingBlend: 0.14
  },
  {
    id: 'scene_m7_3a6w48611n',
    matchKeys: ['3a6w48611n', 'scene_m7'],
    tl: [0.08288, 0.261],
    tr: [0.94293, 0.1845],
    br: [0.97011, 0.86458],
    bl: [0.11957, 0.95139],
    cornerRadius: 0.029,
    softnessPx: 0.72,
    hasPlasticSleeve: false,
    effects: [
      { path: 'M43 237 Q177 208 238 235 L232 257 Q164 243 39 264 Z', blur: 6, opacity: 0.12, color: '#9298ff' }
    ],
    lightingBlend: 0.14,
    slotPunch: { u1: 0.46739, v1: 0.29514, u2: 0.60598, v2: 0.33507, angle: -4.2 },
    foregroundPolygons: [
      contact(736, 576, [
        [30, 166], [62, 161], [90, 153], [122, 147], [153, 143], [171, 138],
        [190, 118], [186, 82], [28, 92]
      ], [3, 7, 6, 0.32], 1.7),
      contact(736, 576, [
        [96, 567], [139, 552], [179, 538], [207, 528], [241, 521], [274, 517],
        [307, 516], [332, 517], [348, 521], [363, 529], [377, 544], [393, 574],
        [94, 596]
      ], [-1, -3, 5, 0.16], 1.05)
    ]
  },
  {
    id: 'scene_m2_4y3y384t0t',
    matchKeys: ['4y3y384t0t', 'scene_m2'],
    tl: [0.16168, 0.40469],
    tr: [0.85870, 0.41998],
    br: [0.84511, 0.74108],
    bl: [0.15353, 0.73802],
    cornerRadius: 0.032,
    hasPlasticSleeve: true,
    effects: [
      { path: 'M183 392 L438 382 L557 408 L570 455 L240 430 Z', blur: 3, opacity: 0.11, color: '#171e2a' }
    ],
    lightingBlend: 0.12,
    foregroundPolygons: [
      contact(736, 981, [
        [72, 612], [87, 634], [99, 659], [109, 690], [117, 716], [126, 744],
        [127, 767], [71, 770]
      ], [3, -2, 7, 0.2], 1.2)
    ]
  },
  {
    id: 'scene_m3_3u4j3x322v',
    matchKeys: ['3u4j3x322v', 'scene_m3'],
    tl: [0.12245, 0.48223],
    tr: [0.82313, 0.38959],
    br: [0.89932, 0.80838],
    bl: [0.17143, 0.90736],
    cornerRadius: 0.034,
    softnessPx: 0.62,
    hasPlasticSleeve: false,
    lightingBlend: 0.14
  },
  {
    id: 'scene_m1_1x3q1m2a1o',
    matchKeys: ['1x3q1m2a1o', 'scene_m1'],
    tl: [0.31444, 0.43917],
    tr: [0.91444, 0.47667],
    br: [0.90222, 0.7755],
    bl: [0.26556, 0.73000],
    cornerRadius: 0.035,
    softnessPx: 0.69,
    hasPlasticSleeve: false,
    effects: [
      { path: 'M480 956 Q520 880 612 870 Q740 885 866 865 L852 986 Z', blur: 14, opacity: 0.31, color: '#321d19' }
    ],
    lightingBlend: 0.14,
    foregroundPolygons: [
      contact(900, 1200, [
        [347, 933], [385, 914], [416, 894], [434, 883], [460, 871], [483, 864],
        [505, 858], [521, 853], [538, 854], [553, 859], [566, 870], [574, 883],
        [577, 904], [578, 922], [568, 955], [338, 967]
      ], [7, 3, 8, 0.23], 1.2)
    ]
  },
  {
    id: 'scene_ind1_506n3c2j15',
    matchKeys: ['506n3c2j15', 'scene_ind1'],
    tl: [0.18667, 0.21875],
    tr: [0.97000, 0.25000],
    br: [1.00000, 0.96429],
    bl: [0.09000, 0.88393],
    cornerRadius: 0.037,
    maskExpand: 0.002,
    surfaceContact: true,
    hasPlasticSleeve: true,
    effects: [
      { path: 'M22 192 Q53 158 85 185 Q97 193 68 211 L31 209 Z', blur: 3, opacity: 0.56, color: '#e5faff' }
    ],
    lightingBlend: 0.22
  },
  {
    id: 'scene_ind2_4m5f6m3j3h',
    matchKeys: ['4m5f6m3j3h', 'scene_ind2'],
    tl: [0.07065, 0.4472],
    tr: [0.946, 0.4318],
    br: [0.95516, 0.84200],
    bl: [0.07745, 0.86748],
    cornerRadius: 0.036,
    surfaceContact: true,
    hasPlasticSleeve: true,
    effects: [
      { path: 'M186 392 L591 381 L598 451 Q598 461 587 461 L201 470 Q187 470 188 457 Z', blur: 2.4, opacity: 0.18 },
      { path: 'M190 376 L597 382 L595 445 Q595 451 585 451 L205 461 Q190 461 190 449 Z', blur: 1.2, opacity: 0.24, color: '#fff1c7' },
      { path: 'M191 864 L193 832 Q193 820 207 820 L556 805 Q569 805 569 815 L572 851 Z', blur: 2, opacity: 0.14, color: '#f6e0ba' },
      { path: 'M193 839 L193 826 Q193 820 207 820 L556 805 Q569 805 569 815 L569 820 L566 813 Q565 808 555 808 L206 824 Q196 824 193 839 Z', blur: 1, opacity: 0.22 }
    ],
    lightingBlend: 0.22
  },
  {
    id: 'scene_nccu_6c320z090m',
    matchKeys: ['6c320z090m', 'scene_nccu'],
    tl: [-0.02740, 0.16000],
    tr: [0.98630, 0.15333],
    br: [0.94521, 0.86000],
    bl: [-0.00457, 0.90000],
    cornerRadius: 0.033,
    softnessPx: 0.76,
    hasPlasticSleeve: false,
    effects: [
      { path: 'M595 657 Q695 613 801 604 L820 694 L677 689Z', blur: 12, opacity: 0.046, color: '#fbf5de' }
    ],
    lightingBlend: 0.14,
    foregroundPolygons: [
      contact(876, 750, [
        [898, 289], [867, 278], [852, 275], [839, 277], [826, 284], [816, 294],
        [806, 308], [801, 323], [799, 340], [800, 358], [805, 374], [814, 392],
        [828, 413], [844, 428], [868, 443], [890, 453]
      ], [-9, 11, 12, 0.24], 1.65)
    ]
  },
  {
    id: 'scene_nthu_2p510c572x',
    matchKeys: ['2p510c572x', 'scene_nthu'],
    tl: [0.16260, 0.25098],
    tr: [0.89404, 0.19594],
    br: [0.93457, 0.81848],
    bl: [0.18652, 0.89908],
    cornerRadius: 0.036,
    surfaceContact: true,
    hasPlasticSleeve: false,
    lightingBlend: 0.14
  },
  {
    id: 'scene_nus_2e4h2r7243',
    matchKeys: ['2e4h2r7243', 'scene_nus'],
    tl: [0.12, 0.1274],
    tr: [0.8875, 0.2061],
    br: [0.848, 0.8538],
    bl: [0.09750, 0.79911],
    cornerRadius: 0.034,
    hasPlasticSleeve: false,
    effects: [
      { path: 'M1069 375 C1011 476 951 590 955 660 Q954 762 1009 761 L1076 768 Z', blur: 3.5, opacity: 0.39, color: '#162238' }
    ],
    lightingBlend: 0.18
  }
];

/**
 * Resolves a scene URL (remote or local) to its local mirror if available.
 */
export function resolveLocalSceneUrl(sceneUrl: string): string {
  if (!sceneUrl) return sceneUrl;
  const clean = sceneUrl.trim();
  if (/^(data|blob):/i.test(clean)) return clean;
  const map: Array<[string, string]> = [
    ['021b0u', '/assets/mockups/scene_01.png'],
    ['6rjppv', '/assets/mockups/scene_02.jpg'],
    ['j9s890', '/assets/mockups/scene_03.png'],
    ['0nk6tf', '/assets/mockups/scene_04.png'],
    ['jkxmsd', '/assets/mockups/scene_05.png'],
    ['mdd3ye', '/assets/mockups/scene_06.png'],
    ['2n4y4c1h3m', '/assets/mockups/scene_07.png'],
    ['5p6r5h5n01', '/assets/mockups/scene_08.webp'],
    ['000v4c1d4e', '/assets/mockups/scene_09.jpg'],
    ['6l3b513840', '/assets/mockups/scene_10.webp'],
    ['243o6m301q', '/assets/mockups/scene_11.jpg'],
    ['4n6f2g4720', '/assets/mockups/scene_12.jpg'],
    ['5e27000y3s', '/assets/mockups/scene_13.webp'],
    ['3y512p0g01', '/assets/mockups/scene_14.png'],
    ['2i55155k27', '/assets/mockups/scene_15.jpg'],
    ['4e411e195u', '/assets/mockups/scene_16.jpg'],
    ['30416n5j5f', '/assets/mockups/scene_17.jpg'],
    ['6q2k3h3j5y', '/assets/mockups/scene_18.jpg'],
    ['6n6e3m654l', '/assets/mockups/scene_19.jpg'],
    ['0p5117681p', '/assets/mockups/scene_20.jpg'],
    ['3k0t4v194f', '/assets/mockups/natural_view_19.jpg'],
    ['natural_view_19', '/assets/mockups/natural_view_19.jpg'],
    ['1p23565p63', '/assets/mockups/scene_22.jpg'],
    ['58086o0p28', '/assets/mockups/natural_view_21.jpg'],
    ['natural_view_21', '/assets/mockups/natural_view_21.jpg'],
    ['656u69492z', '/assets/mockups/scene_seton_656u69492z.jpg'],
    ['6o4f1c3r4o', '/assets/mockups/scene_byu_6o4f1c3r4o.jpg'],
    ['303r4n681v', '/assets/mockups/scene_durham_303r4n681v.jpg'],
    ['170p6e501a', '/assets/mockups/scene_hws_170p6e501a.jpg'],
    ['1i5g121y6m', '/assets/mockups/scene_utas_1i5g121y6m.jpg'],
    ['3350531a5z', '/assets/mockups/scene_usu_3350531a5z.jpg'],
    ['52426q1b6r', '/assets/mockups/scene_52426q1b6r.png'],
    ['230d4i6o3l', '/assets/mockups/scene_m4_230d4i6o3l.png'],
    ['3a6w48611n', '/assets/mockups/scene_m7_3a6w48611n.png'],
    ['4y3y384t0t', '/assets/mockups/scene_m2_4y3y384t0t.png'],
    ['3u4j3x322v', '/assets/mockups/scene_m3_3u4j3x322v.png'],
    ['1x3q1m2a1o', '/assets/mockups/scene_m1_1x3q1m2a1o.png'],
    ['506n3c2j15', '/assets/mockups/scene_ind1_506n3c2j15.png'],
    ['4m5f6m3j3h', '/assets/mockups/scene_ind2_4m5f6m3j3h.png'],
    ['6c320z090m', '/assets/mockups/scene_nccu_6c320z090m.png'],
    ['2p510c572x', '/assets/mockups/scene_nthu_2p510c572x.jpg'],
    ['2e4h2r7243', '/assets/mockups/scene_nus_2e4h2r7243.jpg']
  ];
  for (const [key, localPath] of map) {
    if (clean.includes(key)) return localPath;
  }
  return clean;
}

/**
 * Finds the calibrated scene configuration for a given scene URL, or detects
 * card boundaries automatically for custom user-uploaded scene photos.
 */
export function getCalibratedSceneConfig(
  sceneUrl: string,
  sceneImg: HTMLImageElement
): CalibratedSceneConfig {
  if (/^(data|blob):/i.test(sceneUrl)) return detectCustomSceneQuad(sceneImg);
  const clean = (sceneUrl || '').toLowerCase();
  for (const cfg of CALIBRATED_SCENES) {
    if (cfg.matchKeys.some((k) => clean.includes(k.toLowerCase()))) {
      return cfg;
    }
  }
  return detectCustomSceneQuad(sceneImg);
}

/**
 * Automatic card boundary detector for custom user-uploaded scene photos.
 */
function detectCustomSceneQuad(sceneImg: HTMLImageElement): CalibratedSceneConfig {
  try {
    const w = 240;
    const h = Math.min(640, Math.max(120, Math.round((sceneImg.naturalHeight || sceneImg.height) * (w / (sceneImg.naturalWidth || sceneImg.width || 1)))));
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const ctx = c.getContext('2d');
    if (ctx) {
      ctx.drawImage(sceneImg, 0, 0, w, h);
      const data = ctx.getImageData(0, 0, w, h).data;
      // Compute edge energy map inside central region
      const minX = w * 0.14;
      const maxX = w * 0.86;
      const minY = h * 0.18;
      const maxY = h * 0.82;

      // Scan rows/cols for strong rectangular contrast
      const rowEnergy = new Float32Array(h);
      const colEnergy = new Float32Array(w);
      for (let y = Math.floor(h * 0.08); y < Math.floor(h * 0.92); y++) {
        for (let x = Math.floor(w * 0.08); x < Math.floor(w * 0.92); x++) {
          const idx = (y * w + x) * 4;
          const idxR = (y * w + Math.min(w - 1, x + 2)) * 4;
          const idxD = (Math.min(h - 1, y + 2) * w + x) * 4;
          const gx = Math.abs(data[idx] - data[idxR]) + Math.abs(data[idx + 1] - data[idxR + 1]) + Math.abs(data[idx + 2] - data[idxR + 2]);
          const gy = Math.abs(data[idx] - data[idxD]) + Math.abs(data[idx + 1] - data[idxD + 1]) + Math.abs(data[idx + 2] - data[idxD + 2]);
          rowEnergy[y] += gy;
          colEnergy[x] += gx;
        }
      }

      // Find top/bottom peaks in upper and lower halves
      let bestTopY = minY, maxTopE = 0;
      for (let y = Math.floor(h * 0.08); y < Math.floor(h * 0.42); y++) {
        if (rowEnergy[y] > maxTopE) { maxTopE = rowEnergy[y]; bestTopY = y; }
      }
      let bestBotY = maxY, maxBotE = 0;
      for (let y = Math.floor(h * 0.58); y < Math.floor(h * 0.92); y++) {
        if (rowEnergy[y] > maxBotE) { maxBotE = rowEnergy[y]; bestBotY = y; }
      }
      let bestLeftX = minX, maxLeftE = 0;
      for (let x = Math.floor(w * 0.05); x < Math.floor(w * 0.40); x++) {
        if (colEnergy[x] > maxLeftE) { maxLeftE = colEnergy[x]; bestLeftX = x; }
      }
      let bestRightX = maxX, maxRightE = 0;
      for (let x = Math.floor(w * 0.60); x < Math.floor(w * 0.95); x++) {
        if (colEnergy[x] > maxRightE) { maxRightE = colEnergy[x]; bestRightX = x; }
      }

      const u1 = Math.max(0.05, Math.min(0.35, bestLeftX / w));
      const u2 = Math.max(0.65, Math.min(0.95, bestRightX / w));
      const v1 = Math.max(0.08, Math.min(0.40, bestTopY / h));
      const v2 = Math.max(0.60, Math.min(0.92, bestBotY / h));

      if (u2 - u1 > 0.35 && v2 - v1 > 0.25) {
        return {
          id: 'custom_detected',
          matchKeys: [],
          tl: [u1, v1],
          tr: [u2, v1],
          br: [u2, v2],
          bl: [u1, v2],
          cornerRadius: 0.046,
          maskExpand: 0.005,
          hasPlasticSleeve: false,
          lightingBlend: 0.14
        };
      }
    }
  } catch {
    // Fallback below
  }

  return {
    id: 'custom_default',
    matchKeys: [],
    tl: [0.14, 0.20],
    tr: [0.86, 0.20],
    br: [0.86, 0.80],
    bl: [0.14, 0.80],
    cornerRadius: 0.046,
    maskExpand: 0.005,
    hasPlasticSleeve: false,
    lightingBlend: 0.14
  };
}

/**
 * Solves the 3x3 2D projective homography matrix H mapping unit square (s, t) in [0, 1]^2
 * to the 4 destination corners (x0, y0), (x1, y1), (x2, y2), (x3, y3) in pixel coordinates.
 */
function cardProjection(
  tl: [number, number],
  tr: [number, number],
  br: [number, number],
  bl: [number, number]
) {
  const [x0, y0] = tl;
  const [x1, y1] = tr;
  const [x2, y2] = br;
  const [x3, y3] = bl;

  const dx1 = x1 - x2;
  const dx2 = x3 - x2;
  const dx3 = x0 - x1 + x2 - x3;
  const dy1 = y1 - y2;
  const dy2 = y3 - y2;
  const dy3 = y0 - y1 + y2 - y3;

  const det = dx1 * dy2 - dx2 * dy1;
  const g = Math.abs(det) < 1e-10 ? 0 : (dx3 * dy2 - dx2 * dy3) / det;
  const h = Math.abs(det) < 1e-10 ? 0 : (dx1 * dy3 - dx3 * dy1) / det;
  const a = x1 - x0 + g * x1;
  const b = x3 - x0 + h * x3;
  const c = x0;
  const d = y1 - y0 + g * y1;
  const e = y3 - y0 + h * y3;
  const f = y0;

  const project = (s: number, t: number): Point2D => {
    const denom = g * s + h * t + 1;
    return [(a * s + b * t + c) / denom, (d * s + e * t + f) / denom];
  };
  // Adjugate of H. The determinant cancels in homogeneous coordinates.
  const inverse = [
    e - f * h, c * h - b, b * f - c * e,
    f * g - d, a - c * g, c * d - a * f,
    d * h - e * g, b * g - a * h, a * e - b * d,
  ];
  return { project, inverse };
}

interface ScenePhotometrics {
  wpR: number;
  wpG: number;
  wpB: number;
  bpR: number;
  bpG: number;
  bpB: number;
  directionalGrid: number[][]; // Relative irradiance, in linear light, not printed image brightness.
  lightDirX: number; // Direction toward the light, in card coordinates.
  lightDirY: number;
  lightConfidence: number;
  peakS: number;
  peakT: number;
  contrastSpan: number;
  reflectionStrength: number;
  grainStd: number;
  softnessPx: number; // Camera softness measured/applied in output pixels.
}

const clamp = (value: number, low: number, high: number) => Math.max(low, Math.min(high, value));
const srgbToLinear = (value: number) => {
  const v = clamp(value / 255, 0, 1);
  return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
};
const linearToSrgb = (value: number) => {
  const v = clamp(value, 0, 1);
  return 255 * (v <= 0.0031308 ? 12.92 * v : 1.055 * Math.pow(v, 1 / 2.4) - 0.055);
};
const luminance = (r: number, g: number, b: number) => 0.2126 * r + 0.7152 * g + 0.0722 * b;

function pointInPolygon(x: number, y: number, points: Point2D[]): boolean {
  let inside = false;
  for (let i = 0, j = points.length - 1; i < points.length; j = i++) {
    const [xi, yi] = points[i];
    const [xj, yj] = points[j];
    if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}

interface LightSample {
  s: number;
  t: number;
  value: number;
  weight: number;
}

/** Fit a smooth light field, downweighting dark printed panels and isolated highlights. */
function fitLightPlane(samples: LightSample[], fallback: number): number[] {
  let plane = [fallback, 0, 0];
  for (let iteration = 0; iteration < 4; iteration++) {
    const matrix = [[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]];
    for (const sample of samples) {
      const basis = [1, sample.s - 0.5, sample.t - 0.5];
      const predicted = plane[0] + plane[1] * basis[1] + plane[2] * basis[2];
      const residual = sample.value - predicted;
      const limit = Math.max(8, fallback * 0.09);
      const robust = iteration === 0 ? 1 : Math.min(1, limit / Math.max(limit, Math.abs(residual)));
      const inkPenalty = iteration > 0 && residual < -limit ? 0.2 : 1;
      const weight = sample.weight * robust * inkPenalty;
      for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 3; c++) matrix[r][c] += basis[r] * basis[c] * weight;
        matrix[r][3] += basis[r] * sample.value * weight;
      }
    }
    // Regularize gradients when white substrate is visible in only a few cells.
    matrix[1][1] += 0.12;
    matrix[2][2] += 0.12;
    let valid = true;
    for (let column = 0; column < 3; column++) {
      let pivot = column;
      for (let row = column + 1; row < 3; row++) if (Math.abs(matrix[row][column]) > Math.abs(matrix[pivot][column])) pivot = row;
      [matrix[column], matrix[pivot]] = [matrix[pivot], matrix[column]];
      const divisor = matrix[column][column];
      if (Math.abs(divisor) < 1e-7) { valid = false; break; }
      for (let c = column; c < 4; c++) matrix[column][c] /= divisor;
      for (let row = 0; row < 3; row++) {
        if (row === column) continue;
        const factor = matrix[row][column];
        for (let c = column; c < 4; c++) matrix[row][c] -= factor * matrix[column][c];
      }
    }
    if (valid) plane = matrix.map(row => row[3]);
  }
  return plane;
}

/**
 * Estimate illumination from the old card's neutral substrate. Skin, printed
 * artwork and background albedo must not become a new card's lighting pattern.
 */
function analyzeScenePhotometrics(sceneImg: HTMLImageElement, cfg: CalibratedSceneConfig): ScenePhotometrics {
  const fallback: ScenePhotometrics = {
    wpR: 235, wpG: 233, wpB: 230,
    bpR: 3, bpG: 3, bpB: 4,
    directionalGrid: Array.from({ length: 6 }, () => Array(10).fill(1)),
    lightDirX: 0, lightDirY: 0, lightConfidence: 0,
    peakS: 0.5, peakT: 0.5, contrastSpan: 0,
    reflectionStrength: 0.003, grainStd: 0.9, softnessPx: 0.45,
  };
  try {
    const nativeWidth = sceneImg.naturalWidth || sceneImg.width || 1;
    const nativeHeight = sceneImg.naturalHeight || sceneImg.height || 1;
    const analysisScale = Math.min(1, 480 / Math.max(nativeWidth, nativeHeight));
    const width = Math.max(1, Math.round(nativeWidth * analysisScale));
    const height = Math.max(1, Math.round(nativeHeight * analysisScale));
    const canvas = document.createElement('canvas');
    canvas.width = width; canvas.height = height;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return fallback;
    ctx.drawImage(sceneImg, 0, 0, width, height);
    const data = ctx.getImageData(0, 0, width, height).data;
    const { project } = cardProjection(
      [cfg.tl[0] * width, cfg.tl[1] * height], [cfg.tr[0] * width, cfg.tr[1] * height],
      [cfg.br[0] * width, cfg.br[1] * height], [cfg.bl[0] * width, cfg.bl[1] * height]
    );
    type Pixel = { r: number; g: number; b: number; lum: number; x: number; y: number };
    const pixelAt = (x: number, y: number): Pixel => {
      const ix = clamp(Math.round(x), 0, width - 1), iy = clamp(Math.round(y), 0, height - 1);
      const index = (iy * width + ix) * 4;
      const r = data[index], g = data[index + 1], b = data[index + 2];
      return { r, g, b, lum: luminance(r, g, b), x: ix, y: iy };
    };
    const rows = 6, columns = 10;
    const cells: Array<{ s: number; t: number; pixels: Pixel[] }> = [];
    const cardPixels: Pixel[] = [];
    for (let row = 0; row < rows; row++) {
      for (let column = 0; column < columns; column++) {
        const pixels: Pixel[] = [];
        for (let y = 0; y < 7; y++) for (let x = 0; x < 7; x++) {
          const s = 0.035 + (column + (x + 0.5) / 7) / columns * 0.93;
          const t = 0.045 + (row + (y + 0.5) / 7) / rows * 0.91;
          const [px, py] = project(s, t);
          if (px < 1 || py < 1 || px >= width - 1 || py >= height - 1) continue;
          const nx = px / width, ny = py / height;
          if (cfg.foregroundPolygons?.some(poly => pointInPolygon(nx, ny, poly.points))) continue;
          if (cfg.slotPunch && nx >= cfg.slotPunch.u1 && nx <= cfg.slotPunch.u2 && ny >= cfg.slotPunch.v1 && ny <= cfg.slotPunch.v2) continue;
          const pixel = pixelAt(px, py);
          pixels.push(pixel); cardPixels.push(pixel);
        }
        cells.push({ s: (column + 0.5) / columns, t: (row + 0.5) / rows, pixels });
      }
    }
    if (cardPixels.length < 50) return fallback;
    const neutral = (p: Pixel) => p.lum > 45 && (Math.max(p.r, p.g, p.b) - Math.min(p.r, p.g, p.b)) / Math.max(1, p.lum) < 0.3;
    const neutrals = cardPixels.filter(neutral).sort((a, b) => a.lum - b.lum);
    const pool = neutrals.length > 30 ? neutrals : cardPixels.slice().sort((a, b) => a.lum - b.lum);
    const whites = pool.slice(Math.floor(pool.length * 0.76), Math.max(1, Math.floor(pool.length * 0.94)));
    const average = (key: 'r' | 'g' | 'b' | 'lum') => whites.reduce((sum, pixel) => sum + pixel[key], 0) / Math.max(1, whites.length);
    const refLuma = Math.max(1, average('lum'));
    const chroma = [average('r'), average('g'), average('b')].map(channel => clamp(channel / refLuma, 0.88, 1.12));
    const sameSubstrate = (p: Pixel) => p.lum > refLuma * 0.46 && p.lum > 30 &&
      Math.abs(p.r / p.lum - chroma[0]) + Math.abs(p.g / p.lum - chroma[1]) + Math.abs(p.b / p.lum - chroma[2]) < 0.24;
    const lightSamples: LightSample[] = [];
    for (const cell of cells) {
      const candidates = cell.pixels.filter(sameSubstrate).sort((a, b) => a.lum - b.lum);
      if (candidates.length < 6) continue;
      const bright = candidates.slice(Math.floor(candidates.length * 0.7), Math.max(1, Math.ceil(candidates.length * 0.94)));
      const value = bright.reduce((sum, pixel) => sum + pixel.lum, 0) / bright.length;
      if (value < refLuma * 0.58) continue;
      lightSamples.push({ s: cell.s, t: cell.t, value, weight: Math.min(1, candidates.length / 25) });
    }
    const plane = fitLightPlane(lightSamples, refLuma);
    // An imbalanced print (e.g. a white footer on a dark card) provides
    // little evidence for extrapolating exposure to the opposite edge.
    const center = clamp(plane[0], Math.max(70, refLuma * 0.8), Math.min(253, Math.max(90, refLuma * 1.12)));
    const coverage = clamp(lightSamples.reduce((sum, sample) => sum + sample.weight, 0) / (rows * columns * 0.55), 0, 1);
    const confidence = 0.28 + coverage * 0.72;
    plane[1] *= confidence;
    plane[2] *= confidence;
    const reliable = lightSamples.filter(sample => Math.abs(sample.value - (plane[0] + plane[1] * (sample.s - 0.5) + plane[2] * (sample.t - 0.5))) < center * 0.12);
    const directionalGrid = Array.from({ length: rows }, (_, row) => Array.from({ length: columns }, (_, column) => {
      const s = (column + 0.5) / columns, t = (row + 0.5) / rows;
      const fitted = plane[0] + plane[1] * (s - 0.5) + plane[2] * (t - 0.5);
      let residual = 0, weights = 0;
      for (const sample of reliable) {
        const distance = Math.pow((sample.s - s) * columns / 1.7, 2) + Math.pow((sample.t - t) * rows / 1.7, 2);
        const weight = Math.exp(-distance / 2) * sample.weight;
        residual += (sample.value - plane[0] - plane[1] * (sample.s - 0.5) - plane[2] * (sample.t - 0.5)) * weight;
        weights += weight;
      }
      const localWhite = clamp(fitted + (weights > 0 ? residual / weights * 0.5 : 0), center * 0.68, Math.min(255, center * 1.26));
      return clamp(srgbToLinear(localWhite) / Math.max(0.02, srgbToLinear(center)), 0.45, 1.65);
    }));
    const span = clamp(Math.hypot(plane[1], plane[2]) / center, 0, 0.5);
    const lightConfidence = clamp(span / 0.18, 0, 1) * coverage;
    const directionLength = Math.hypot(plane[1], plane[2]);
    const lightDirX = directionLength > 0.5 ? plane[1] / directionLength : 0;
    const lightDirY = directionLength > 0.5 ? plane[2] / directionLength : 0;

    // Estimate camera noise only in flat neutral patches, rejecting text and image edges.
    const noiseResiduals: number[] = [];
    for (const pixel of cardPixels.filter(sameSubstrate)) {
      if (pixel.x < 1 || pixel.y < 1 || pixel.x >= width - 1 || pixel.y >= height - 1) continue;
      const neighbors = [pixelAt(pixel.x - 1, pixel.y).lum, pixelAt(pixel.x + 1, pixel.y).lum, pixelAt(pixel.x, pixel.y - 1).lum, pixelAt(pixel.x, pixel.y + 1).lum];
      if (Math.max(pixel.lum, ...neighbors) - Math.min(pixel.lum, ...neighbors) > 10) continue;
      noiseResiduals.push(Math.abs(pixel.lum - neighbors.reduce((a, b) => a + b, 0) / 4));
    }
    noiseResiduals.sort((a, b) => a - b);
    const mad = noiseResiduals[Math.floor(noiseResiduals.length * 0.5)] || 0;
    const grainStd = clamp(mad * 1.326 * Math.sqrt(Math.min(3, 1 / analysisScale)) * 0.85 + 0.45, 0.85, 2.2);
    const dark = cardPixels.slice().sort((a, b) => a.lum - b.lum);
    const ink = dark[Math.floor(dark.length * 0.04)];
    const blackFloor = clamp(ink.lum * 0.52, 12, cfg.hasPlasticSleeve ? 43 : 32);
    const glint = pool[Math.floor(pool.length * 0.98)]?.lum || refLuma;
    const reflectionStrength = (cfg.hasPlasticSleeve ? 0.013 : 0.004) + clamp((glint - refLuma) / Math.max(1, refLuma), 0, 0.3) * 0.025;
    return {
      wpR: clamp(center * chroma[0], 50, 254), wpG: clamp(center * chroma[1], 50, 254), wpB: clamp(center * chroma[2], 50, 254),
      bpR: blackFloor, bpG: blackFloor, bpB: blackFloor,
      directionalGrid, lightDirX, lightDirY, lightConfidence,
      peakS: clamp(0.5 + lightDirX * lightConfidence * 0.4, 0.1, 0.9),
      peakT: clamp(0.5 + lightDirY * lightConfidence * 0.4, 0.1, 0.9),
      contrastSpan: span, reflectionStrength, grainStd, softnessPx: clamp(0.38 + grainStd * 0.075, 0.43, 0.58),
    };
  } catch {
    return fallback;
  }
}

/** Convert a light direction on the card plane to the image axes before casting shadows. */
function projectLightDirection(project: (s: number, t: number) => [number, number], profile: ScenePhotometrics): [number, number] {
  const [cx, cy] = project(0.5, 0.5);
  const [sx, sy] = project(0.51, 0.5), [tx, ty] = project(0.5, 0.51);
  const sLength = Math.hypot(sx - cx, sy - cy) || 1, tLength = Math.hypot(tx - cx, ty - cy) || 1;
  const dx = (sx - cx) / sLength * profile.lightDirX + (tx - cx) / tLength * profile.lightDirY;
  const dy = (sy - cy) / sLength * profile.lightDirX + (ty - cy) / tLength * profile.lightDirY;
  const length = Math.hypot(dx, dy);
  return length > 0.001 ? [dx / length, dy / length] : [0, 0];
}

// Broad light/shadow features in the original photo, traced independently of
// its artwork (sun through a window, a sleeve lip, or a hard cast shadow).
interface SurfacePatch {
  path: string;
  blur: number;
  opacity: number;
  color?: string;
}

const toLinear = Float32Array.from({ length: 256 }, (_, i) => srgbToLinear(i));
const toByte = Float32Array.from({ length: 8193 }, (_, i) => linearToSrgb(i / 8192));
const encode = (light: number) => toByte[clamp(Math.round(light * 8192), 0, 8192)];

function prepareTexture(card: HTMLCanvasElement, targetWidth: number, targetHeight: number, softness: number) {
  // Downsample once with the browser's area filter before projecting. This
  // prevents aliasing of fine print when the insert occupies a small area.
  const texture = document.createElement('canvas');
  const w = texture.width = Math.max(2, Math.min(card.width, Math.ceil(targetWidth * 1.32)));
  const h = texture.height = Math.max(2, Math.min(card.height, Math.ceil(targetHeight * 1.32)));
  const ctx = texture.getContext('2d', { willReadFrequently: true })!;
  ctx.imageSmoothingQuality = 'high';
  ctx.fillStyle = '#fff';
  ctx.fillRect(0, 0, w, h);
  if (softness > 0) ctx.filter = `blur(${(softness * w / Math.max(1, targetWidth)).toFixed(2)}px)`;
  ctx.drawImage(card, 0, 0, w, h);
  return ctx.getImageData(0, 0, w, h);
}

interface Insert {
  left: number;
  top: number;
  surface: ImageData;
}

function renderCardSurface(
  ctx: CanvasRenderingContext2D, card: HTMLCanvasElement, cfg: CalibratedSceneConfig,
  profile: ScenePhotometrics, strength: number
): Insert {
  const { width, height } = ctx.canvas;
  const corners: Point2D[] = [cfg.tl, cfg.tr, cfg.br, cfg.bl].map(([x, y]) => [x * width, y * height]);
  const [tl, tr, br, bl] = corners;
  const { project, inverse } = cardProjection(tl, tr, br, bl);
  const [lx, ly] = projectLightDirection(project, profile);
  const distance = (a: Point2D, b: Point2D) => Math.hypot(b[0] - a[0], b[1] - a[1]);
  const cardWidth = Math.max(1, (distance(tl, tr) + distance(bl, br)) / 2);
  const cardHeight = Math.max(1, (distance(tl, bl) + distance(tr, br)) / 2);
  const expand = Math.max(0.65, cardWidth * (cfg.maskExpand ?? 0.0015));
  const pad = Math.ceil(expand + 7);
  const left = clamp(Math.floor(Math.min(...corners.map(p => p[0]))) - pad, 0, width - 1);
  const top = clamp(Math.floor(Math.min(...corners.map(p => p[1]))) - pad, 0, height - 1);
  const right = clamp(Math.ceil(Math.max(...corners.map(p => p[0]))) + pad, left + 1, width);
  const bottom = clamp(Math.ceil(Math.max(...corners.map(p => p[1]))) + pad, top + 1, height);
  const surface = ctx.createImageData(right - left, bottom - top);
  const { data, width: stride } = surface;
  const material = cfg.hasPlasticSleeve ? 1 : 0;
  const amount = Math.min(strength, 1.2);
  const softness = cfg.softnessPx ?? (profile.softnessPx + material * 0.1);
  const texture = prepareTexture(card, cardWidth, cardHeight, softness * amount);
  const { width: sw, height: sh, data: pixels } = texture;
  const radius = Math.min((cfg.cornerRadius ?? 0.04) * cardWidth, cardHeight * 0.3);
  // Estimate each channel of the white point independently. Bound Deep in
  // low light to avoid crushed ink and use a modest roll-off on bright whites.
  const match = strength <= 1 ? strength : 1 + 0.22 * (strength - 1);
  const exposure = 1 - (0.055 + 0.10 * clamp((profile.wpG - 150) / 100, 0, 1)) * amount;
  const white = (channel: number) => (1 + (srgbToLinear(channel) - 1) * match) * exposure;
  const wr = white(profile.wpR) * (1 + amount * 0.008);
  const wg = white(profile.wpG);
  const wb = white(profile.wpB) * (1 - amount * 0.023);
  const blackR = srgbToLinear(profile.bpR) * amount;
  const blackG = srgbToLinear(profile.bpG) * amount;
  const blackB = srgbToLinear(profile.bpB) * amount;
  const desaturate = (0.065 + 0.04 * material) * amount;
  const reflection = profile.reflectionStrength * amount;
  const contact = cfg.surfaceContact ? (cfg.hasPlasticSleeve ? 0.11 : 0.23) * amount : 0;
  const grain = (profile.grainStd + 0.65) * amount;
  const variation = (cfg.lightingBlend ?? 0.14) * amount;
  const rimSize = clamp(cardWidth * 0.0022, 0.95, 2.7);
  const edgeSoftness = 1.1 + 1.55 * softness;
  // Duplicate the last grid row and column once. This lets all four lighting
  // samples use the same offsets, including along the card's outer edges.
  const { directionalGrid, peakS, peakT, lightConfidence } = profile;
  const cols = directionalGrid[0].length, rows = directionalGrid.length;
  const grid = new Float64Array((cols + 1) * (rows + 1));
  for (let y = 0; y <= rows; y++) {
    const row = directionalGrid[Math.min(y, rows - 1)];
    grid.set(row, y * (cols + 1));
    grid[y * (cols + 1) + cols] = row[cols - 1];
  }
  let seed = 0x35249b37;

  // Inverse-map each covered output pixel once. Increment homogeneous
  // coordinates along the scanline, without triangle seams or subsampled UVs.
  const [a,b,c,d,e,f,g,h,k] = inverse;
  for (let y = top; y < bottom; y++) {
    let u = a * (left + 0.5) + b * (y + 0.5) + c;
    let v = d * (left + 0.5) + e * (y + 0.5) + f;
    let z = g * (left + 0.5) + h * (y + 0.5) + k;
    let i = (y - top) * stride * 4;
    for (let x = left; x < right; x++, u += a, v += d, z += g, i += 4) {
      const s = u / z, t = v / z;
      const edgeX = Math.min(s, 1 - s) * cardWidth + expand;
      const edgeY = Math.min(t, 1 - t) * cardHeight + expand;
      let edge = Math.min(edgeX, edgeY);
      if (edgeX < radius && edgeY < radius) {
        edge = radius - Math.sqrt((edgeX - radius) ** 2 + (edgeY - radius) ** 2);
      }
      const alpha = clamp(0.5 + edge / edgeSoftness, 0, 1);
      // Retain the photo's wider cast shadow. The thin contact darkening
      // only belongs on a surface or inside a sleeve, never on a hand.
      if (!alpha) {
        if (contact && edge > -6) data[i + 3] = 255 * contact * (1 + edge / 6) ** 3;
        continue;
      }

      const tx = clamp(s * sw - 0.5, 0, sw - 1.00001);
      const ty = clamp(t * sh - 0.5, 0, sh - 1.00001);
      const x0 = Math.floor(tx), y0 = Math.floor(ty);
      const fx = tx - x0, fy = ty - y0;
      const p = 4 * (y0 * sw + x0), q = p + 4 * sw;
      const p0 = (1 - fx) * (1 - fy), p1 = fx * (1 - fy);
      const q0 = (1 - fx) * fy, q1 = fx * fy;
      const r = toLinear[Math.round(pixels[p] * p0 + pixels[p+4] * p1 + pixels[q] * q0 + pixels[q+4] * q1)];
      const green = toLinear[Math.round(pixels[p+1] * p0 + pixels[p+5] * p1 + pixels[q+1] * q0 + pixels[q+5] * q1)];
      const blue = toLinear[Math.round(pixels[p+2] * p0 + pixels[p+6] * p1 + pixels[q+2] * q0 + pixels[q+6] * q1)];
      const luma = luminance(r, green, blue);
      const gx = clamp(s * cols - 0.5, 0, cols - 1), gy = clamp(t * rows - 0.5, 0, rows - 1);
      const ix = Math.floor(gx), iy = Math.floor(gy);
      const dx = gx - ix, dy = gy - iy;
      const j = iy * (cols + 1) + ix, next = j + cols + 1;
      const illum = (grid[j] * (1 - dx) + grid[j + 1] * dx) * (1 - dy)
        + (grid[next] * (1 - dx) + grid[next + 1] * dx) * dy;
      let diffuse = clamp(1 + (illum - 1) * strength, 0.36, 1.7);
      const falloff = (s - peakS) ** 2 + (t - peakT) ** 2;
      let sheen = reflection / (1 + 6 * falloff);
      // Low contrast, nonrepeating surface variation follows card coordinates.
      const finish = (s - 0.39) * (t - 0.58);
      diffuse *= 1 + variation * (finish - 0.03);
      sheen += variation * 0.025 * (1 - t);
      if (edge < rimSize && strength > 0) {
        const alignment = edgeX < edgeY ? (s < 0.5 ? -lx : lx) : (t < 0.5 ? -ly : ly);
        const rim = clamp(1 - edge / rimSize, 0, 1) * amount;
        diffuse *= 1 - (0.11 - alignment * lightConfidence * 0.08) * rim;
        sheen += rim * (0.025 + 0.05 * (seed & 255) / 255 + 0.06 * Math.max(0, alignment) * lightConfidence);
      }
      const ambient = diffuse * luma * desaturate + sheen;
      const ink = diffuse * (1 - desaturate);
      seed = (Math.imul(seed, 1664525) + 1013904223) | 0;
      const noise = ((seed >>> 16) + (seed & 65535) - 65535) * (2.44949 / 65535) * grain;
      data[i] = encode(blackR + (wr - blackR) * (ambient + r * ink)) + noise;
      data[i+1] = encode(blackG + (wg - blackG) * (ambient + green * ink)) + noise;
      data[i+2] = encode(blackB + (wb - blackB) * (ambient + blue * ink)) + noise;
      data[i+3] = 255 * alpha;
    }
  }
  return { surface, left, top };
}

function applySurfacePatches(insert: Insert, patches: SurfacePatch[], scale: number, strength: number) {
  const { surface, left, top } = insert;
  const canvas = document.createElement('canvas');
  canvas.width = surface.width; canvas.height = surface.height;
  const ctx = canvas.getContext('2d', { willReadFrequently: true })!;
  // Avoid hard-edged patches on browsers without canvas blur support.
  if (!('filter' in ctx) || typeof Path2D === 'undefined') return;
  ctx.putImageData(surface, 0, 0);
  ctx.setTransform(scale, 0, 0, scale, -left, -top);
  ctx.globalCompositeOperation = 'source-atop';
  for (const patch of patches) {
    ctx.globalAlpha = Math.min(1, patch.opacity * strength);
    ctx.fillStyle = patch.color || '#18171e';
    ctx.filter = `blur(${(patch.blur * scale).toFixed(2)}px)`;
    ctx.fill(new Path2D(patch.path));
  }
  insert.surface = ctx.getImageData(0, 0, canvas.width, canvas.height);
}

function restoreSlot(ctx: CanvasRenderingContext2D, scene: HTMLImageElement, slot: NonNullable<CalibratedSceneConfig['slotPunch']>) {
  const {width, height} = ctx.canvas;
  const w = (slot.u2 - slot.u1) * width, h = (slot.v2 - slot.v1) * height;
  const radius = Math.min(w,h) / 2;
  ctx.save();
  ctx.beginPath();
  ctx.translate((slot.u1 + slot.u2) * width / 2, (slot.v1 + slot.v2) * height / 2);
  ctx.rotate((slot.angle ?? 0) * Math.PI / 180);
  ctx.roundRect(-w / 2, -h / 2, w, h, radius);
  ctx.resetTransform();
  ctx.clip();
  ctx.drawImage(scene, 0, 0, width, height);
  ctx.strokeStyle = 'rgba(0,0,0,0.32)';
  ctx.lineWidth = Math.max(1.25, radius * 0.32);
  ctx.stroke();
  ctx.restore();
}

// The selected photo is stable while the user tries different templates, sides
// and lighting. Keep its analysis only for as long as that image is in use.
const sceneAnalysis = new WeakMap<HTMLImageElement, {
  source: string;
  url: string;
  cfg: CalibratedSceneConfig;
  profile: ScenePhotometrics;
}>();

function analyzePhoto(image: HTMLImageElement, url: string) {
  const source = image.currentSrc || image.src;
  const saved = sceneAnalysis.get(image);
  if (saved && saved.url === url && saved.source === source) return saved;
  const cfg = getCalibratedSceneConfig(url, image);
  const analysis = { source, url, cfg, profile: analyzeScenePhotometrics(image, cfg) };
  sceneAnalysis.set(image, analysis);
  return analysis;
}

/** Keep the source photograph intact everywhere beyond the projected insert. */
export function compositeCalibratedMockup(
  sceneImg: HTMLImageElement, cardCanvas: HTMLCanvasElement, sceneUrl: string, blendStrength = 1
): string {
  const { cfg, profile } = analyzePhoto(sceneImg, sceneUrl);
  const strength = Number.isFinite(blendStrength) ? clamp(blendStrength, 0, 1.3) : 1;
  const w = sceneImg.naturalWidth || sceneImg.width || 1200;
  const h = sceneImg.naturalHeight || sceneImg.height || 900;
  const scale = Math.min(1, 1600 / Math.max(w, h));
  const out = document.createElement('canvas');
  out.width = Math.max(1, Math.round(w * scale));
  out.height = Math.max(1, Math.round(h * scale));
  const ctx = out.getContext('2d', { willReadFrequently: true })!;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(sceneImg, 0, 0, out.width, out.height);

  const insert = renderCardSurface(ctx, cardCanvas, cfg, profile, strength);
  if (cfg.effects && strength > 0) applySurfacePatches(insert, cfg.effects, scale, strength);
  const { surface, left, top } = insert;
  applyContacts(ctx, surface, left, top, cfg, scale, strength);

  const layer = document.createElement('canvas');
  layer.width = surface.width; layer.height = surface.height;
  layer.getContext('2d')!.putImageData(surface, 0, 0);
  ctx.drawImage(layer, left, top);
  if (cfg.slotPunch) restoreSlot(ctx, sceneImg, cfg.slotPunch);
  return out.toDataURL('image/jpeg', 0.94);
}

