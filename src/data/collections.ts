/**
 * collections.ts
 * Source of truth for Shop collections organized by series:
 *  - Geo Graphics
 *  - Excess Paint
 *  - Rusted Roams (Coming Soon placeholders ready to populate)
 */

const PROD_BASE = '/images/products';
const PAINT_BASE = '/images/paintings';

const geoAsset = (folder: string, file: string) => `${PROD_BASE}/Geo Graphics/${folder}/${file}`;
const epAsset = (folder: string, file: string) => `${PROD_BASE}/Excess Paint/${folder}/${file}`;
const geoPainting = (sub: string, file: string) =>
  `${PAINT_BASE}/Geo Graphics/No Watermarks/${sub}/${file.replace('.png', '.jpg')}`;
const epPainting = (file: string) =>
  `${PAINT_BASE}/Excess Paint/No Watermarks/${file.replace('.png', '.jpg')}`;

export interface CollectionTileDef {
  thumbnail: string | null;
  slug: string;
}

export interface CollectionDef {
  name: string;
  displayName: string;
  slug: string;
  series: 'Geo Graphics' | 'Excess Paint';
  coverImage: string | null;
  tiles: {
    prints: CollectionTileDef;
    postcards: CollectionTileDef;
    tees: CollectionTileDef;
    totes: CollectionTileDef;
    original: CollectionTileDef;
  };
}

export interface UpcomingCollectionDef {
  name: string;
  displayName: string;
  series: 'Rusted Roams';
  previewImage: string;
  folderHint: string;
}

export const RUSTED_ROAMS_COMING_SOON: UpcomingCollectionDef[] = [
  {
    name: 'National Gallery',
    displayName: 'National Gallery',
    series: 'Rusted Roams',
    previewImage: `${PAINT_BASE}/Rusted Roams/Web/national_gallery.jpg`,
    folderHint: 'products/Rusted Roams/National Gallery',
  },
  {
    name: 'Royal Palace',
    displayName: 'Royal Palace',
    series: 'Rusted Roams',
    previewImage: `${PAINT_BASE}/Rusted Roams/Web/royal_palace.jpg`,
    folderHint: 'products/Rusted Roams/Royal Palace',
  },
  {
    name: 'Angkor Wat',
    displayName: 'Angkor Wat',
    series: 'Rusted Roams',
    previewImage: `${PAINT_BASE}/Rusted Roams/Web/angkor_wat.jpg`,
    folderHint: 'products/Rusted Roams/Angkor Wat',
  },
  {
    name: 'Bayon',
    displayName: 'Bayon',
    series: 'Rusted Roams',
    previewImage: `${PAINT_BASE}/Rusted Roams/Web/bayon.jpg`,
    folderHint: 'products/Rusted Roams/Bayon',
  },
  {
    name: 'Central Market',
    displayName: 'Central Market',
    series: 'Rusted Roams',
    previewImage: `${PAINT_BASE}/Rusted Roams/Web/central_market.jpg`,
    folderHint: 'products/Rusted Roams/Central Market',
  },
];

export const COLLECTIONS: CollectionDef[] = [
  {
    name: 'Russian Market',
    displayName: 'Russian Market Collection',
    slug: 'russian-market',
    series: 'Geo Graphics',
    coverImage: geoAsset('Russian Market', 'Russian Market - All.png'),
    tiles: {
      prints: {
        thumbnail: geoAsset('Russian Market', 'Russian Market - All.png'),
        slug: 'russian-market-prints',
      },
      postcards: {
        thumbnail: geoAsset('Russian Market', 'Russian Market - Post Card.png'),
        slug: 'russian-market-postcards',
      },
      tees: {
        thumbnail: geoAsset('Russian Market', 'Russian Market - Tee White.png'),
        slug: 'russian-market-tees',
      },
      totes: {
        thumbnail: geoAsset('Russian Market', 'Russian Market - Tote beige.png'),
        slug: 'russian-market-totes',
      },
      original: {
        thumbnail: geoPainting('cambodia', 'russian_market.png'),
        slug: 'original-russian-market-25',
      },
    },
  },
  {
    name: 'Phnom Aoral',
    displayName: 'Phnom Aoral Collection',
    slug: 'phnom-aoral',
    series: 'Geo Graphics',
    coverImage: geoAsset('Phnom Aoral', 'Phnom Aoral - All.png'),
    tiles: {
      prints: {
        thumbnail: geoAsset('Phnom Aoral', 'Phnom Aoral - All.png'),
        slug: 'phnom-aoral-prints',
      },
      postcards: {
        thumbnail: geoAsset('Phnom Aoral', 'Phnom Aoral - Postcard.png'),
        slug: 'phnom-aoral-postcards',
      },
      tees: {
        thumbnail: geoAsset('Phnom Aoral', 'Phnom Aoral - Tee Black.png'),
        slug: 'phnom-aoral-tees',
      },
      totes: {
        thumbnail: geoAsset('Phnom Aoral', 'Phnom Aoral - Tote Beige.png'),
        slug: 'phnom-aoral-totes',
      },
      original: {
        thumbnail: geoPainting('cambodia', 'phnom_aoral.png'),
        slug: 'original-phnom-aoral',
      },
    },
  },
  {
    name: 'Jeju',
    displayName: 'Jeju Collection',
    slug: 'jeju',
    series: 'Geo Graphics',
    coverImage: geoAsset('Jeju', 'Jeju - All.png'),
    tiles: {
      prints: {
        thumbnail: geoAsset('Jeju', 'Jeju - All Prints.png'),
        slug: 'jeju-prints',
      },
      postcards: {
        thumbnail: geoAsset('Jeju', 'Jeju - Post card.png'),
        slug: 'jeju-postcards',
      },
      tees: {
        thumbnail: geoAsset('Jeju', 'Jeju - Tee White.png'),
        slug: 'jeju-tees',
      },
      totes: {
        thumbnail: geoAsset('Jeju', 'Jeju - Tote Beige.png'),
        slug: 'jeju-totes',
      },
      original: {
        thumbnail: geoPainting('korea', 'jeju.png'),
        slug: 'original-jeju-ii',
      },
    },
  },
  {
    name: 'Koh Rong EP',
    displayName: 'Koh Rong EP Collection',
    slug: 'koh-rong-ep',
    series: 'Excess Paint',
    coverImage: epAsset('Koh Rong EP', 'Koh Rong EP - All.png'),
    tiles: {
      prints: {
        thumbnail: epAsset('Koh Rong EP', 'Koh Rong EP - All Prints.png'),
        slug: 'koh-rong-ep-prints',
      },
      postcards: {
        thumbnail: epAsset('Koh Rong EP', 'Koh Rong EP - Postcard.png'),
        slug: 'koh-rong-ep-postcards',
      },
      tees: {
        thumbnail: epAsset('Koh Rong EP', 'Koh Rong EP - Tee white.png'),
        slug: 'koh-rong-ep-tees',
      },
      totes: {
        thumbnail: epAsset('Koh Rong EP', 'Koh Rong EP - Tote Beige.png'),
        slug: 'koh-rong-ep-totes',
      },
      original: {
        thumbnail: epPainting('koh_rong_ep.png'),
        slug: 'original-koh-rong-ep-i',
      },
    },
  },
  {
    name: 'Phnom Aoral EP',
    displayName: 'Phnom Aoral EP Collection',
    slug: 'phnom-aoral-ep',
    series: 'Excess Paint',
    coverImage: epAsset('Phnom Aoral EP', 'Phnom Aoral EP - All.png'),
    tiles: {
      prints: {
        thumbnail: epAsset('Phnom Aoral EP', 'Phnom Aoral EP - All prints.png'),
        slug: 'phnom-aoral-ep-prints',
      },
      postcards: {
        thumbnail: epAsset('Phnom Aoral EP', 'Phnom Aoral EP - Post Card.png'),
        slug: 'phnom-aoral-ep-postcards',
      },
      tees: {
        thumbnail: epAsset('Phnom Aoral EP', 'Phnom Aoral EP - Tee White.png'),
        slug: 'phnom-aoral-ep-tees',
      },
      totes: {
        thumbnail: epAsset('Phnom Aoral EP', 'Phnom Aoral EP - Tote beige.png'),
        slug: 'phnom-aoral-ep-totes',
      },
      original: {
        thumbnail: epPainting('phnom_aoral_ep.png'),
        slug: 'original-phnom-aoral-ep',
      },
    },
  },
  {
    name: 'Independence',
    displayName: 'Independence Collection',
    slug: 'independence',
    series: 'Geo Graphics',
    coverImage: geoAsset('Independence', 'Independence - All.png'),
    tiles: {
      prints: {
        thumbnail: geoAsset('Independence', 'Independence - All.png'),
        slug: 'independence-prints',
      },
      postcards: {
        thumbnail: geoAsset('Independence', 'Independence - Post card.png'),
        slug: 'independence-postcards',
      },
      tees: {
        thumbnail: geoAsset('Independence', 'Independence - Tee white.png'),
        slug: 'independence-tees',
      },
      totes: {
        thumbnail: geoAsset('Independence', 'Independence - Tote beige 2.png'),
        slug: 'independence-totes',
      },
      original: {
        thumbnail: geoPainting('cambodia', 'independence.png'),
        slug: 'original-independence-monument',
      },
    },
  },
  {
    name: 'Phnom Penh',
    displayName: 'Phnom Penh Collection',
    slug: 'phnom-penh',
    series: 'Geo Graphics',
    coverImage: geoAsset('Phnom Penh', 'Phnom Penh - A4.png'),
    tiles: {
      prints: {
        thumbnail: geoAsset('Phnom Penh', 'Phnom Penh - A4.png'),
        slug: 'phnom-penh-prints',
      },
      postcards: {
        thumbnail: geoAsset('Phnom Penh', 'Phnom Penh - Post card.png'),
        slug: 'phnom-penh-postcards',
      },
      tees: {
        thumbnail: geoAsset('Phnom Penh', 'Phnom Penh - Tee White.png'),
        slug: 'phnom-penh-tees',
      },
      totes: {
        thumbnail: geoAsset('Phnom Penh', 'Phnom Penh - Tote beige.png'),
        slug: 'phnom-penh-totes',
      },
      original: {
        thumbnail: `${PAINT_BASE}/Geo Graphics/Web/cambodia/phnom_penh.jpg`,
        slug: 'original-phnom-penh-2026',
      },
    },
  },
  {
    name: 'Russian Market 26',
    displayName: 'Russian Market 26 Collection',
    slug: 'russian-market-26',
    series: 'Geo Graphics',
    coverImage: geoAsset('Russian Market 26', 'Russian Market 26 - All.png'),
    tiles: {
      prints: {
        thumbnail: geoAsset('Russian Market 26', 'Russian Market 26 - All Prints.png'),
        slug: 'russian-market-26-prints',
      },
      postcards: {
        thumbnail: geoAsset('Russian Market 26', 'Russian Market 26 - Post Card.png'),
        slug: 'russian-market-26-postcards',
      },
      tees: {
        thumbnail: geoAsset('Russian Market 26', 'Russian Market 26 - Tee White.png'),
        slug: 'russian-market-26-tees',
      },
      totes: {
        thumbnail: geoAsset('Russian Market 26', 'Russian Market 26 - Tote Beige.png'),
        slug: 'russian-market-26-totes',
      },
      original: {
        thumbnail: `${PAINT_BASE}/Geo Graphics/Web/cambodia/russian_market_ii.jpg`,
        slug: 'original-russian-market-26',
      },
    },
  },
];

export const ORIGINALS_BOX = {
  thumbnail: `${PAINT_BASE}/Geo Graphics/No Watermarks/cambodia/daun_penh.jpg`,
  href: '/shop/originals',
};
