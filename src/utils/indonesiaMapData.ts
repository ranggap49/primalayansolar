export interface LatLngPoint {
  lat: number;
  lng: number;
}

export interface ProjectedPoint {
  x: number;
  y: number;
}

export interface MapLandmass {
  id: string;
  name: string;
  region: 'indonesia' | 'neighbor';
  rings: Array<Array<[number, number]>>; // [lat, lng]
}

export interface ArchipelagoLabel {
  id: string;
  label: string;
  lat: number;
  lng: number;
}

/**
 * Equirectangular projection calibrated specifically for the Indonesian Archipelago
 * inside a 900x380 SVG viewBox (aspect-corrected near the equator).
 */
export const INDONESIA_MAP_CONFIG = {
  viewBoxWidth: 900,
  viewBoxHeight: 380,
  minLng: 94.4,
  maxLng: 141.6,
  minLat: -11.4,
  maxLat: 7.2,
  offsetX: 30,
  offsetY: 26,
  pxPerDeg: 17.8
} as const;

export function projectIndonesiaCoord(lat: number, lng: number): ProjectedPoint {
  const { minLng, maxLat, offsetX, offsetY, pxPerDeg } = INDONESIA_MAP_CONFIG;
  return {
    x: Number((offsetX + (lng - minLng) * pxPerDeg).toFixed(2)),
    y: Number((offsetY + (maxLat - lat) * pxPerDeg).toFixed(2))
  };
}

export function buildPolygonPathFromLatLng(points: Array<[number, number]>): string {
  if (points.length === 0) return '';
  return (
    points
      .map(([lat, lng], index) => {
        const { x, y } = projectIndonesiaCoord(lat, lng);
        return `${index === 0 ? 'M' : 'L'} ${x} ${y}`;
      })
      .join(' ') + ' Z'
  );
}

/**
 * Computes a clean visual pin position on the SVG map from geographic lat/lng,
 * applying subtle, land-safe separation for the dense Greater Jakarta cluster
 * so every branch pin remains visible and clickable while staying true to West Java.
 */
export function getBranchMapPoint(
  branchId: string,
  lat?: number,
  lng?: number,
  fallbackPos?: ProjectedPoint
): ProjectedPoint {
  if (typeof lat === 'number' && typeof lng === 'number' && Number.isFinite(lat) && Number.isFinite(lng)) {
    const projected = projectIndonesiaCoord(lat, lng);

    if (branchId === 'geo-jkt-hq') {
      return { x: projected.x, y: Number((projected.y - 2).toFixed(2)) };
    }
    if (branchId === 'geo-fatmawati') {
      return { x: Number((projected.x - 5).toFixed(2)), y: Number((projected.y + 5).toFixed(2)) };
    }
    if (branchId === 'geo-bekasi') {
      return { x: Number((projected.x + 6).toFixed(2)), y: Number((projected.y + 1).toFixed(2)) };
    }

    return projected;
  }

  return fallbackPos ?? { x: 251.5, y: 261.4 };
}

/**
 * Clamps horizontal tooltip placement inside [minX, maxX] so edge cities (Medan, Ambon)
 * never overflow the 900x380 SVG boundary.
 */
export function getClampedLabelX(anchorX: number, boxWidth = 148, viewBoxWidth = 900, padding = 10): number {
  const half = boxWidth / 2;
  const minCenter = half + padding;
  const maxCenter = viewBoxWidth - half - padding;
  return Number(Math.max(minCenter, Math.min(maxCenter, anchorX)).toFixed(2));
}

export const MAP_SUN_POSITION: ProjectedPoint = projectIndonesiaCoord(5.5, 121.2);

export const ARCHIPELAGO_LABELS: ArchipelagoLabel[] = [
  { id: 'lbl-sumatera', label: 'SUMATERA', lat: -1.8, lng: 102.6 },
  { id: 'lbl-kalimantan', label: 'KALIMANTAN', lat: -0.7, lng: 113.8 },
  { id: 'lbl-jawa', label: 'JAWA', lat: -7.5, lng: 109.9 },
  { id: 'lbl-sulawesi', label: 'SULAWESI', lat: -2.0, lng: 120.2 },
  { id: 'lbl-maluku', label: 'MALUKU', lat: -1.8, lng: 129.0 },
  { id: 'lbl-papua', label: 'PAPUA', lat: -4.2, lng: 137.4 },
  { id: 'lbl-ntt', label: 'BALI & NUSA TENGGARA', lat: -10.65, lng: 117.6 }
];

export const INDONESIA_LANDMASSES: MapLandmass[] = [
  // Neighboring landmasses in muted silhouette for unmistakable geographic context
  {
    id: 'neighbor-malay-peninsula',
    name: 'Malay Peninsula & Singapore',
    region: 'neighbor',
    rings: [
      [
        [6.8, 100.1],
        [6.6, 101.8],
        [5.3, 103.1],
        [3.8, 103.35],
        [2.4, 103.85],
        [1.35, 104.2],
        [1.26, 103.82],
        [1.45, 103.42],
        [2.2, 102.25],
        [3.05, 101.35],
        [4.2, 100.65],
        [5.4, 100.3],
        [6.45, 100.12]
      ]
    ]
  },
  {
    id: 'neighbor-north-borneo',
    name: 'Sarawak, Brunei & Sabah',
    region: 'neighbor',
    rings: [
      [
        [2.08, 109.64],
        [1.62, 110.35],
        [1.68, 111.05],
        [2.75, 111.35],
        [3.18, 113.05],
        [4.38, 113.98],
        [4.95, 114.95],
        [5.22, 115.6],
        [6.02, 116.08],
        [7.02, 116.85],
        [6.55, 117.75],
        [5.85, 118.12],
        [5.25, 119.24],
        [4.95, 118.85],
        [4.35, 118.55],
        [4.15, 117.92],
        [4.38, 116.95],
        [4.25, 115.8],
        [3.52, 115.55],
        [2.52, 114.8],
        [1.4, 113.6],
        [1.3, 111.9],
        [0.95, 110.42],
        [1.62, 109.76]
      ]
    ]
  },
  {
    id: 'neighbor-timor-leste',
    name: 'Timor-Leste',
    region: 'neighbor',
    rings: [
      [
        [-8.95, 124.95],
        [-8.55, 125.58],
        [-8.48, 126.45],
        [-8.35, 127.32],
        [-8.65, 127.2],
        [-9.02, 126.15],
        [-9.38, 125.12]
      ]
    ]
  },
  {
    id: 'neighbor-png-edge',
    name: 'Papua New Guinea Border Edge',
    region: 'neighbor',
    rings: [
      [
        [-2.6, 141.0],
        [-2.75, 141.45],
        [-9.15, 141.45],
        [-9.12, 141.02],
        [-6.95, 140.86],
        [-6.25, 141.0]
      ]
    ]
  },

  // INDONESIA SOVEREIGN TERRITORIES
  {
    id: 'id-sumatera',
    name: 'Sumatera & Kepulauan',
    region: 'indonesia',
    rings: [
      // Mainland Sumatra (clockwise from Banda Aceh / Ulee Lheue)
      [
        [5.56, 95.32],
        [5.48, 95.66],
        [5.35, 96.1],
        [5.22, 97.18],
        [4.88, 97.86],
        [4.42, 98.08],
        [3.92, 98.58],
        [3.78, 98.78],
        [3.42, 99.4],
        [3.04, 99.92],
        [2.52, 100.42],
        [2.16, 100.92],
        [1.72, 101.52],
        [1.36, 102.24],
        [0.95, 102.98],
        [0.42, 103.48],
        [-0.35, 103.72],
        [-0.86, 103.92],
        [-1.12, 104.38],
        [-1.58, 104.62],
        [-2.18, 104.96],
        [-2.44, 105.68],
        [-3.42, 105.94],
        [-4.36, 105.9],
        [-5.55, 105.82],
        [-5.87, 105.75],
        [-5.48, 105.32],
        [-5.78, 105.12],
        [-5.48, 104.64],
        [-5.88, 104.55],
        [-5.24, 103.92],
        [-4.55, 103.12],
        [-3.79, 102.26],
        [-2.62, 101.14],
        [-1.36, 100.55],
        [-0.94, 100.34],
        [-0.58, 100.08],
        [0.24, 99.35],
        [1.15, 98.9],
        [1.74, 98.76],
        [2.28, 97.78],
        [3.24, 97.18],
        [4.12, 96.14],
        [4.66, 95.56],
        [5.16, 95.3],
        [5.56, 95.32]
      ],
      // Weh (Sabang)
      [
        [5.94, 95.24],
        [5.9, 95.44],
        [5.76, 95.38],
        [5.8, 95.22]
      ],
      // Simeulue
      [
        [2.9, 95.78],
        [2.68, 96.32],
        [2.32, 96.48],
        [2.45, 95.98]
      ],
      // Nias
      [
        [1.52, 97.28],
        [1.42, 97.76],
        [0.62, 97.92],
        [0.72, 97.42]
      ],
      // Siberut (Mentawai)
      [
        [-0.95, 98.82],
        [-1.25, 99.26],
        [-1.82, 99.2],
        [-1.58, 98.68]
      ],
      // Sipora & Pagai (Mentawai)
      [
        [-2.04, 99.54],
        [-2.38, 99.84],
        [-2.35, 99.58]
      ],
      [
        [-2.58, 99.96],
        [-3.28, 100.46],
        [-3.22, 100.12]
      ],
      // Riau Islands (Batam & Bintan)
      [
        [1.18, 103.92],
        [1.14, 104.18],
        [0.94, 104.12],
        [1.02, 103.88]
      ],
      [
        [1.2, 104.34],
        [1.16, 104.66],
        [0.86, 104.62],
        [0.94, 104.32]
      ],
      // Lingga
      [
        [-0.08, 104.45],
        [-0.22, 104.88],
        [-0.42, 104.58]
      ],
      // Bangka
      [
        [-1.52, 105.75],
        [-1.72, 106.15],
        [-2.42, 106.48],
        [-3.04, 106.56],
        [-2.92, 105.98],
        [-2.22, 105.78],
        [-2.04, 105.16],
        [-1.72, 105.38]
      ],
      // Belitung
      [
        [-2.54, 107.66],
        [-2.62, 108.22],
        [-3.18, 108.16],
        [-3.16, 107.56]
      ]
    ]
  },
  {
    id: 'id-jawa',
    name: 'Jawa & Madura',
    region: 'indonesia',
    rings: [
      // Mainland Java
      [
        [-6.78, 105.22],
        [-6.42, 105.82],
        [-5.92, 105.98],
        [-5.88, 106.08],
        [-6.02, 106.28],
        [-6.04, 106.66],
        [-6.12, 106.84],
        [-6.06, 107.02],
        [-5.94, 107.38],
        [-6.26, 107.88],
        [-6.22, 108.35],
        [-6.72, 108.58],
        [-6.86, 109.14],
        [-6.88, 109.68],
        [-6.95, 110.42],
        [-6.42, 110.82],
        [-6.64, 111.44],
        [-6.88, 112.06],
        [-7.16, 112.66],
        [-7.28, 112.84],
        [-7.64, 112.92],
        [-7.74, 113.26],
        [-7.68, 114.02],
        [-7.84, 114.45],
        [-8.22, 114.38],
        [-8.72, 114.6],
        [-8.64, 114.32],
        [-8.42, 113.48],
        [-8.34, 112.68],
        [-8.26, 111.1],
        [-8.04, 110.3],
        [-7.74, 109.02],
        [-7.7, 108.65],
        [-7.45, 107.12],
        [-6.99, 106.54],
        [-6.85, 105.78]
      ],
      // Madura
      [
        [-6.9, 112.76],
        [-6.88, 113.94],
        [-7.08, 114.1],
        [-7.22, 113.44],
        [-7.16, 112.76]
      ]
    ]
  },
  {
    id: 'id-bali-nusa-tenggara',
    name: 'Bali & Nusa Tenggara',
    region: 'indonesia',
    rings: [
      // Bali
      [
        [-8.12, 114.44],
        [-8.06, 115.1],
        [-8.34, 115.68],
        [-8.84, 115.17],
        [-8.42, 114.62]
      ],
      // Lombok
      [
        [-8.22, 116.22],
        [-8.42, 116.72],
        [-8.88, 116.52],
        [-8.85, 115.86]
      ],
      // Sumbawa
      [
        [-8.42, 116.76],
        [-8.38, 117.48],
        [-8.12, 117.98],
        [-8.32, 118.42],
        [-8.32, 119.04],
        [-8.76, 119.12],
        [-8.98, 118.2],
        [-9.08, 117.24],
        [-8.84, 116.76]
      ],
      // Komodo
      [
        [-8.45, 119.44],
        [-8.55, 119.62],
        [-8.72, 119.48]
      ],
      // Flores
      [
        [-8.48, 119.88],
        [-8.36, 120.75],
        [-8.26, 121.52],
        [-8.48, 122.25],
        [-8.14, 122.96],
        [-8.52, 122.92],
        [-8.86, 121.65],
        [-8.82, 120.22]
      ],
      // Alor & Wetar
      [
        [-8.16, 124.42],
        [-8.24, 125.12],
        [-8.44, 124.62]
      ],
      [
        [-7.66, 125.95],
        [-7.74, 126.78],
        [-7.98, 126.42]
      ],
      // Sumba
      [
        [-9.32, 119.18],
        [-9.38, 119.95],
        [-9.78, 120.68],
        [-10.26, 120.52],
        [-10.02, 119.72],
        [-9.66, 119.05]
      ],
      // West Timor (Indonesia)
      [
        [-10.16, 123.52],
        [-9.65, 124.08],
        [-9.25, 124.48],
        [-8.95, 124.95],
        [-9.38, 125.12],
        [-9.82, 124.75],
        [-10.34, 123.68]
      ],
      // Rote & Sabu
      [
        [-10.56, 123.16],
        [-10.74, 123.38],
        [-10.92, 122.96],
        [-10.72, 122.84]
      ],
      [
        [-10.46, 121.76],
        [-10.52, 122.02],
        [-10.64, 121.86]
      ]
    ]
  },
  {
    id: 'id-kalimantan',
    name: 'Kalimantan',
    region: 'indonesia',
    rings: [
      // Mainland Indonesian Kalimantan (with full border up to Sabah/Sarawak)
      [
        [2.08, 109.64],
        [1.62, 109.76],
        [0.95, 110.42],
        [1.3, 111.9],
        [1.4, 113.6],
        [2.52, 114.8],
        [3.52, 115.55],
        [4.25, 115.8],
        [4.38, 116.95],
        [4.15, 117.92],
        [3.42, 117.86],
        [2.98, 117.55],
        [2.16, 117.88],
        [1.56, 118.12],
        [1.02, 118.98],
        [0.65, 118.12],
        [0.14, 117.52],
        [-0.58, 117.58],
        [-1.08, 117.16],
        [-1.28, 116.82],
        [-1.78, 116.46],
        [-2.35, 116.5],
        [-3.22, 116.08],
        [-3.68, 115.88],
        [-3.9, 115.08],
        [-4.18, 114.62],
        [-3.42, 114.48],
        [-3.18, 113.65],
        [-3.05, 113.02],
        [-3.48, 112.16],
        [-2.96, 111.72],
        [-3.02, 110.3],
        [-1.84, 109.96],
        [-1.05, 109.52],
        [-0.02, 109.16],
        [0.92, 108.96],
        [1.52, 109.25]
      ],
      // Pulau Laut (SE Kalimantan)
      [
        [-3.26, 116.12],
        [-3.52, 116.26],
        [-4.06, 116.08],
        [-3.72, 115.96]
      ],
      // Natuna Besar
      [
        [4.12, 108.12],
        [3.85, 108.38],
        [3.68, 108.18],
        [3.92, 107.96]
      ]
    ]
  },
  {
    id: 'id-sulawesi',
    name: 'Sulawesi & Kepulauan',
    region: 'indonesia',
    rings: [
      // Mainland Sulawesi (proportioned 4-peninsula K-silhouette)
      [
        [1.72, 125.16],
        [1.36, 125.2],
        [0.78, 124.64],
        [0.44, 123.74],
        [0.54, 123.02],
        [0.44, 121.65],
        [0.44, 120.66],
        [-0.28, 120.12],
        [-0.92, 120.18],
        [-1.44, 120.76],
        [-1.32, 121.38],
        [-0.84, 121.65],
        [-0.64, 122.72],
        [-0.84, 123.42],
        [-1.12, 123.36],
        [-1.36, 122.64],
        [-1.96, 121.74],
        [-2.08, 121.34],
        [-2.58, 121.98],
        [-3.22, 122.38],
        [-3.96, 122.64],
        [-4.5, 122.88],
        [-4.68, 122.02],
        [-4.06, 121.56],
        [-3.42, 121.12],
        [-2.62, 120.88],
        [-2.99, 120.2],
        [-3.74, 120.42],
        [-4.55, 120.38],
        [-5.56, 120.46],
        [-5.68, 119.52],
        [-5.14, 119.38],
        [-4.55, 119.56],
        [-4.01, 119.62],
        [-3.52, 118.9],
        [-2.66, 118.88],
        [-1.92, 119.26],
        [-0.78, 119.6],
        [-0.88, 119.86],
        [-0.36, 119.8],
        [0.54, 119.96],
        [1.16, 120.78],
        [1.24, 121.52],
        [1.04, 122.88],
        [1.28, 124.25],
        [1.54, 124.8]
      ],
      // Muna & Buton
      [
        [-4.72, 122.42],
        [-5.42, 122.66],
        [-5.26, 122.28]
      ],
      [
        [-4.45, 122.98],
        [-4.96, 123.18],
        [-5.62, 122.72],
        [-5.32, 122.58]
      ],
      // Peleng / Banggai
      [
        [-1.22, 122.82],
        [-1.36, 123.56],
        [-1.64, 123.22]
      ],
      // Selayar
      [
        [-5.82, 120.45],
        [-6.42, 120.52],
        [-6.38, 120.38]
      ]
    ]
  },
  {
    id: 'id-maluku',
    name: 'Maluku & Halmahera',
    region: 'indonesia',
    rings: [
      // Halmahera (well-proportioned K-shape)
      [
        [2.22, 127.94],
        [1.64, 128.1],
        [1.14, 127.94],
        [1.24, 128.56],
        [1.02, 128.76],
        [0.64, 128.2],
        [0.44, 127.96],
        [0.48, 128.62],
        [0.26, 128.94],
        [0.02, 128.34],
        [-0.36, 127.98],
        [-0.86, 128.22],
        [-0.78, 127.76],
        [-0.12, 127.58],
        [0.62, 127.38],
        [1.36, 127.48],
        [1.94, 127.72]
      ],
      // Morotai
      [
        [2.54, 128.42],
        [2.16, 128.66],
        [2.02, 128.26]
      ],
      // Taliabu & Mangole (Sula)
      [
        [-1.72, 124.48],
        [-1.82, 125.44],
        [-1.98, 125.25],
        [-1.94, 124.42]
      ],
      [
        [-1.78, 125.56],
        [-1.84, 126.42],
        [-1.98, 126.28],
        [-1.94, 125.54]
      ],
      // Obi
      [
        [-1.4, 127.36],
        [-1.56, 128.04],
        [-1.74, 127.62]
      ],
      // Buru
      [
        [-3.08, 126.14],
        [-3.18, 127.1],
        [-3.68, 127.18],
        [-3.82, 126.55],
        [-3.48, 126.06]
      ],
      // Seram
      [
        [-2.8, 128.18],
        [-2.86, 129.38],
        [-3.14, 130.55],
        [-3.78, 130.88],
        [-3.52, 129.92],
        [-3.38, 128.95],
        [-3.48, 128.34],
        [-3.22, 127.96]
      ],
      // Ambon Island (organic shape directly south of West Seram)
      [
        [-3.56, 127.94],
        [-3.5, 128.24],
        [-3.62, 128.38],
        [-3.78, 128.26],
        [-3.78, 127.98]
      ],
      // Yamdena (Tanimbar)
      [
        [-7.12, 131.65],
        [-7.48, 131.76],
        [-8.16, 131.12],
        [-7.78, 130.92]
      ]
    ]
  },
  {
    id: 'id-papua',
    name: 'Papua',
    region: 'indonesia',
    rings: [
      // Mainland Papua (Indonesian Western New Guinea)
      [
        [-0.88, 131.24],
        [-0.44, 132.45],
        [-0.84, 134.08],
        [-1.85, 134.18],
        [-2.94, 134.62],
        [-3.35, 135.5],
        [-2.58, 136.12],
        [-2.18, 136.52],
        [-1.46, 137.92],
        [-1.86, 138.76],
        [-2.54, 140.76],
        [-2.6, 141.0],
        [-6.25, 141.0],
        [-6.95, 140.86],
        [-9.12, 141.02],
        [-8.5, 140.4],
        [-8.26, 139.25],
        [-7.55, 138.82],
        [-6.65, 138.62],
        [-5.55, 138.12],
        [-4.86, 136.84],
        [-4.52, 135.72],
        [-4.02, 134.48],
        [-3.66, 133.75],
        [-3.22, 132.72],
        [-2.92, 132.3],
        [-2.22, 132.16],
        [-2.45, 132.95],
        [-2.16, 133.55],
        [-2.12, 132.85],
        [-1.66, 131.76]
      ],
      // Yos Sudarso (Kolepom)
      [
        [-7.35, 138.34],
        [-7.88, 138.94],
        [-8.44, 138.48],
        [-8.12, 137.65]
      ],
      // Waigeo (Raja Ampat)
      [
        [-0.08, 130.22],
        [-0.22, 131.26],
        [-0.45, 130.82],
        [-0.32, 130.18]
      ],
      // Misool
      [
        [-1.78, 129.74],
        [-1.88, 130.48],
        [-2.06, 130.22]
      ],
      // Biak
      [
        [-0.72, 135.88],
        [-1.16, 136.28],
        [-1.22, 135.98],
        [-0.92, 135.68]
      ],
      // Yapen
      [
        [-1.68, 135.56],
        [-1.76, 136.88],
        [-1.92, 136.68],
        [-1.84, 135.58]
      ],
      // Aru Islands
      [
        [-5.45, 134.45],
        [-5.82, 134.82],
        [-6.92, 134.36],
        [-6.48, 134.08]
      ]
    ]
  }
];
