import { Painting } from '../lib/types';

const PAINT_BASE = '/images/paintings';

/** Geo Graphics dual-quality helper */
function geo(subfolder: string, filename: string, options: { t?: string; f?: string } = {}) {
  const tExt = options.t || 'jpg';
  const fExt = options.f || 'png';
  return {
    image: `${PAINT_BASE}/Geo Graphics/No Watermarks/${subfolder}/${filename}.${tExt}`,
    highResImage: `${PAINT_BASE}/Geo Graphics/Watermarks/${subfolder}/${filename}.${fExt}`,
  };
}

/** Excess Paint dual-quality helper */
function ep(filename: string, options: { t?: string; f?: string } = {}) {
  const tExt = options.t || 'jpg';
  const fExt = options.f || 'png';
  return {
    image: `${PAINT_BASE}/Excess Paint/No Watermarks/${filename}.${tExt}`,
    highResImage: `${PAINT_BASE}/Excess Paint/Watermarks/${filename}.${fExt}`,
  };
}

/** Rusted Roams helper (uses fast web thumbnails + 2200px HD JPEGs; pristine originals live in Rusted Roams/Originals/) */
function rusted(stem: string) {
  return {
    image: `${PAINT_BASE}/Rusted Roams/Web/${stem}.jpg`,
    highResImage: `${PAINT_BASE}/Rusted Roams/Web/${stem}_hd.jpg`,
  };
}

/** Commissions helper */
function comm(filename: string) {
  return {
    image: `${PAINT_BASE}/Commissions/No Watermarks/${filename}.jpg`,
    highResImage: `${PAINT_BASE}/Commissions/Watermarks/${filename}.png`,
  };
}

export const paintings: Painting[] = [
  // ═════════════════════════════════════════════════════════════════
  //  PRIMARY SERIES 1 — RUSTED ROAMS (2026)
  // ═════════════════════════════════════════════════════════════════
  {
    id: 'rr1',
    title: 'National Gallery',
    year: '2026',
    medium: 'Acrylic on canvas',
    description:
      'Saturated burnt rust and sunlit terracotta roofs rise against a tranquil eucalyptus sky, capturing the timeless architectural silhouette of Phnom Penh’s National Museum.',
    series: 'Rusted Roams',
    collection: 'Cambodia',
    ...rusted('national_gallery'),
    status: 'Available',
  },
  {
    id: 'rr2',
    title: 'Royal Palace',
    year: '2026',
    medium: 'Acrylic on canvas',
    description:
      'Golden ochre and iron-oxide tones warm the tiered spires and colonnades of the Royal Palace against an expansive sunlit sky.',
    series: 'Rusted Roams',
    collection: 'Cambodia',
    ...rusted('royal_palace'),
    status: 'Available',
  },
  {
    id: 'rr3',
    title: 'Angkor Wat',
    year: '2026',
    medium: 'Acrylic on canvas',
    description:
      'Bold impasto palette-knife textures in vermilion, rust, and deep shadow distill the iconic stone towers of Angkor Wat against a vivid turquoise-mint atmosphere.',
    series: 'Rusted Roams',
    collection: 'Cambodia',
    ...rusted('angkor_wat'),
    status: 'Available',
  },
  {
    id: 'rr4',
    title: 'Bayon',
    year: '2026',
    medium: 'Acrylic on canvas',
    description:
      'Expressive layered brushwork and subtle circular motifs bring the serene stone face of Bayon into vibrant contrast with an electric blue sky.',
    series: 'Rusted Roams',
    collection: 'Cambodia',
    ...rusted('bayon'),
    status: 'Available',
  },
  {
    id: 'rr5',
    title: 'Central Market',
    year: '2026',
    medium: 'Acrylic on canvas',
    description:
      'Art Deco geometry meets lively street-level energy inside Phnom Penh’s Phsar Thmei, rendered in radiant ochre, crimson-rust, and cool sky blues.',
    series: 'Rusted Roams',
    collection: 'Cambodia',
    ...rusted('central_market'),
    status: 'Available',
  },

  // ═════════════════════════════════════════════════════════════════
  //  PRIMARY SERIES 2 — GEO GRAPHICS (Cambodia, Korea, Other Countries)
  // ═════════════════════════════════════════════════════════════════
  {
    id: 'c1',
    title: 'Russian Market 26',
    year: '2026',
    medium: 'Acrylic on canvas',
    dimensions: '40x40cm',
    description:
      'This rendition of the Russian Market scene captures the energy and rhythm that takes place below the vibrant roof tops. This piece emphasizes movement, liveliness and the flow of daily life in Cambodia. The translucent frame and the textured, stylized imagery allows the scene to pulse with activity and vibrancy.',
    series: 'Geo Graphics',
    collection: 'Cambodia',
    subCollection: 'Main Series',
    image: `${PAINT_BASE}/Geo Graphics/Web/cambodia/russian_market_ii.jpg`,
    highResImage: `${PAINT_BASE}/Geo Graphics/Watermarks/cambodia/russian_market_ii.png`,
    status: 'Available',
  },
  {
    id: 'c2',
    title: 'Koh Rong',
    year: '2025',
    medium: 'Acrylic on canvas',
    dimensions: '50x60cm',
    description:
      'Koh Rong is a quiet, calming place. It has the rustic charm of a beach town, removed from the busyness of modern city life. Yet parts of the beach town have evolved in other ways. This piece evokes the spirit of the community that flows through Koh Rong, while the shapes suggest spontaneity, memories, and the liberating energy of travelers and their celebrations.',
    series: 'Geo Graphics',
    collection: 'Cambodia',
    subCollection: 'Main Series',
    ...geo('cambodia', 'koh_rong'),
    status: 'Available',
  },
  {
    id: 'c3',
    title: 'Daun Penh',
    year: '2025',
    medium: 'Acrylic on canvas',
    dimensions: '50x60cm',
    description:
      'Taking place in the old neighborhood of Daun Penh, this piece reflects the charm and character of the worn streets. Rustic textures and weathered surfaces are juxtaposed with delicate, light shapes creating a contrast between polished order and textured imperfection.',
    series: 'Geo Graphics',
    collection: 'Cambodia',
    subCollection: 'Main Series',
    ...geo('cambodia', 'daun_penh'),
    status: 'Available',
  },
  {
    id: 'c4',
    title: 'Russian Market 25',
    year: '2025',
    medium: 'Acrylic on canvas',
    dimensions: '40x40cm',
    description:
      'Russian market is a vibrant, traditional marketplace where local daily life and tourism intersect. The opaque circle isolates a moment of calmness above the chaotic energy of the busy streets, while the surrounding geometric forms create order and structure.',
    series: 'Geo Graphics',
    collection: 'Cambodia',
    subCollection: 'Main Series',
    ...geo('cambodia', 'russian_market'),
    status: 'Available',
  },
  {
    id: 'c5',
    title: 'Phnom Aoral',
    year: '2025',
    medium: 'Acrylic on canvas',
    dimensions: '91x122cm',
    description:
      'This piece uses geometric shapes to frame and enhance the natural scene. The shapes are carefully balanced to coexist with the landscape, to create structure and modernization without overpowering the organic qualities of the environment.',
    series: 'Geo Graphics',
    collection: 'Cambodia',
    subCollection: 'Main Series',
    ...geo('cambodia', 'phnom_aoral'),
    status: 'Available',
  },
  {
    id: 'c6',
    title: 'Independence Monument',
    year: '2025',
    medium: 'Acrylic on canvas',
    dimensions: '60x50cm',
    description:
      'This piece reflects Cambodian identity through familiar symbols. While the recognizable elements take center stage, the modern, non-Khmer skyline sits behind, setting a contemporary backdrop to the enduring staples of Khmer culture.',
    series: 'Geo Graphics',
    collection: 'Cambodia',
    subCollection: 'Main Series',
    ...geo('cambodia', 'independence'),
    status: 'Available',
  },
  {
    id: 'c8',
    title: 'Phnom Penh 2026',
    year: '2026',
    medium: 'Mixed Media on Canvas',
    description:
      'This piece explores the coexistence of tradition and modern life through moments of visual and symbolic tension. The honor of a monk, yet absorbed by a phone; a traditional building against a modern skyscraper.',
    series: 'Geo Graphics',
    collection: 'Cambodia',
    subCollection: 'Main Series',
    image: `${PAINT_BASE}/Geo Graphics/Web/cambodia/phnom_penh.jpg`,
    highResImage: `${PAINT_BASE}/Geo Graphics/Watermarks/cambodia/Phnom Penh.png`,
    status: 'Available',
  },

  // Geo Graphics — South Korea
  {
    id: 'k1',
    title: 'Jeju ii',
    year: '2025',
    medium: 'Acrylic on canvas',
    dimensions: '45.5x53cm',
    description:
      'Temples once so grounded and balanced within natural landscapes of South Korea now recomposed by rigid, rectangular shapes. This piece explores the point when interaction and fusion shift into obstruction and constraint.',
    series: 'Geo Graphics',
    collection: 'Korea',
    ...geo('korea', 'jeju_ii'),
    status: 'Available',
  },
  {
    id: 'k2',
    title: 'Namhansanseong',
    year: '2024',
    medium: 'Acrylic on Canvas',
    dimensions: '45.5x53cm',
    series: 'Geo Graphics',
    collection: 'Korea',
    ...geo('korea', 'namhansanseong'),
    status: 'Sold',
  },
  {
    id: 'k3',
    title: 'Jeju',
    year: '2024',
    medium: 'Acrylic on canvas',
    dimensions: '53x45.5cm',
    description:
      "Inspired by the vibrant and delicate Joseon Dynasty temples — designed to be integrated into the natural surroundings and now framed by the perfectly constructed skyscrapers of modern times — this piece represents Korea's ongoing fusion of tradition and contemporary.",
    series: 'Geo Graphics',
    collection: 'Korea',
    ...geo('korea', 'jeju'),
    status: 'Available',
  },
  {
    id: 'k4',
    title: 'Nami Island',
    year: '2023',
    medium: 'Acrylic on canvas',
    dimensions: '72.5x60.5cm',
    description:
      'Namisan is romantic, energetic, and youthful. This piece captures the fluidity, energy, and artistic spirit of the island, reflecting the reality of lived moments and curated beauty.',
    series: 'Geo Graphics',
    collection: 'Korea',
    ...geo('korea', 'nami_island', { t: 'jpg', f: 'png' }),
    status: 'Available',
  },
  {
    id: 'k5',
    title: 'Nowon-Gu',
    year: '2023',
    medium: 'Acrylic on canvas',
    dimensions: '45.5x53cm',
    series: 'Geo Graphics',
    collection: 'Korea',
    ...geo('korea', 'nowon_gu'),
    status: 'Available',
  },
  {
    id: 'k6',
    title: 'Dobongsan',
    year: '2023',
    medium: 'Acrylic on canvas',
    dimensions: '45.5x53cm',
    series: 'Geo Graphics',
    collection: 'Korea',
    ...geo('korea', 'dobongsan'),
    status: 'Available',
  },
  {
    id: 'k7',
    title: 'Myeongdong',
    year: '2024',
    medium: 'Acrylic on canvas',
    series: 'Geo Graphics',
    collection: 'Korea',
    image: `${PAINT_BASE}/Geo Graphics/Web/korea/myeongdong.jpg`,
    highResImage: `${PAINT_BASE}/Geo Graphics/Watermarks/korea/Myeongdong.png`,
    status: 'Available',
  },

  // Geo Graphics — Other Countries
  {
    id: 'oc1',
    title: 'Golden Ganesha',
    year: '2025',
    medium: 'Acrylic on Canvas',
    dimensions: '90x60cm',
    series: 'Geo Graphics',
    collection: 'Other Countries',
    ...geo('other-countries', 'golden_ganesha'),
    status: 'Available',
  },
  {
    id: 'oc2',
    title: 'Bangkok',
    year: '2024',
    medium: 'Acrylic on Paper',
    dimensions: '52x38cm',
    series: 'Geo Graphics',
    collection: 'Other Countries',
    ...geo('other-countries', 'bangkok', { f: 'jpg' }),
    status: 'Available',
  },
  {
    id: 'oc3',
    title: 'Rocky Mountains',
    year: '2024',
    medium: 'Acrylic on Panel',
    dimensions: '24x33cm',
    series: 'Geo Graphics',
    collection: 'Other Countries',
    ...geo('other-countries', 'rocky_mountain'),
    status: 'Available',
  },

  // ═════════════════════════════════════════════════════════════════
  //  SECONDARY SERIES — EXCESS PAINT (8)
  // ═════════════════════════════════════════════════════════════════
  {
    id: 'ep1',
    title: 'Russian Market 26 EP',
    year: '2026',
    medium: 'Acrylic on canvas',
    dimensions: '20x20cm',
    description:
      'The excess paint from the palette found a new purpose in this piece, maintaining the layers of textures to reflect a familiar look of weathered liveliness and rich vibrancy.',
    series: 'Excess Paint',
    collection: 'Cambodia',
    subCollection: 'Excess Paint',
    ...ep('russian_market_ii_ep'),
    status: 'Available',
  },
  {
    id: 'ep2',
    title: 'Koh Rong EP i',
    year: '2025',
    medium: 'Acrylic on canvas',
    dimensions: '30.5x40.6cm',
    description:
      'The leftover paint from Koh Rong went into this continuation of flow, free spirit and spontaneity.',
    series: 'Excess Paint',
    collection: 'Cambodia',
    subCollection: 'Excess Paint',
    image: `${PAINT_BASE}/Excess Paint/Web/koh_rong_ep.jpg`,
    highResImage: `${PAINT_BASE}/Excess Paint/Watermarks/koh_rong_ep.png`,
    status: 'Available',
  },
  {
    id: 'ep8',
    title: 'Koh Rong EP ii',
    year: '2025',
    medium: 'Acrylic on panel',
    dimensions: '30cm diameter',
    description:
      'The leftover paint from Koh Rong went into this continuation of flow, free spirit and spontaneity.',
    series: 'Excess Paint',
    collection: 'Cambodia',
    subCollection: 'Excess Paint',
    ...ep('koh_rong_ep_2'),
    status: 'Available',
  },
  {
    id: 'ep3',
    title: 'Daun Penh EP',
    year: '2025',
    medium: 'Acrylic on panel',
    dimensions: '33x41cm',
    description:
      'The excess paint on the palette allowed for a light and textured artwork that explores a layering of imperfect and polished patterns.',
    series: 'Excess Paint',
    collection: 'Cambodia',
    subCollection: 'Excess Paint',
    ...ep('daun_penh_ep'),
    status: 'Available',
  },
  {
    id: 'ep4',
    title: 'Russian Market 25 EP',
    year: '2025',
    medium: 'Acrylic on panel',
    dimensions: '15.2x20.3cm',
    description:
      'This excess paint artwork revisits a captured calmness among what is known to be dynamic and energizing.',
    series: 'Excess Paint',
    collection: 'Cambodia',
    subCollection: 'Excess Paint',
    ...ep('russian_market_ep'),
    status: 'Sold',
  },
  {
    id: 'ep5',
    title: 'Independence Monument EP',
    year: '2025',
    medium: 'Acrylic on panel',
    dimensions: '30cm diameter',
    description:
      'The excess paint in this piece was left mostly as is to enhance its connection to the otherwise unique piece.',
    series: 'Excess Paint',
    collection: 'Cambodia',
    subCollection: 'Excess Paint',
    image: `${PAINT_BASE}/Excess Paint/Web/independence_ep.jpg`,
    highResImage: `${PAINT_BASE}/Excess Paint/Watermarks/independence_ep.png`,
    status: 'Sold',
  },
  {
    id: 'ep6',
    title: 'Battambang EP',
    year: '2026',
    medium: 'Acrylic on canvas',
    description:
      'Light and dark can be seen in this piece where paint has been repurposed with the goal of blurring dusk into dawn.',
    series: 'Excess Paint',
    collection: 'Cambodia',
    subCollection: 'Excess Paint',
    ...ep('battambang_ep'),
    status: 'Sold',
  },
  {
    id: 'ep7',
    title: 'Phnom Aoral EP',
    year: '2025',
    medium: 'Acrylic on panel',
    dimensions: '41x33cm',
    description:
      'The renewed paint in this piece explores a balance and coexistence of organic and carefully placed strokes.',
    series: 'Excess Paint',
    collection: 'Cambodia',
    subCollection: 'Excess Paint',
    ...ep('phnom_aoral_ep'),
    status: 'Available',
  },

  // ═════════════════════════════════════════════════════════════════
  //  COMMISSIONS (2)
  // ═════════════════════════════════════════════════════════════════
  {
    id: 'com1',
    title: 'Odaesan',
    year: '2024',
    medium: 'Acrylic on Panel',
    dimensions: '30x45cm',
    series: 'Commissions',
    collection: 'Commissions',
    ...comm('odaesan'),
    status: 'Commissioned',
  },
  {
    id: 'com2',
    title: 'Banchan',
    year: '2025',
    medium: 'Acrylic on Canvas',
    dimensions: '90x60cm',
    series: 'Commissions',
    collection: 'Commissions',
    ...comm('banchan'),
    status: 'Commissioned',
  },
];
