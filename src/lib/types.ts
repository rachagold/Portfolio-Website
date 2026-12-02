export type SeriesName = 'Geo Graphics' | 'Rusted Roams' | 'Excess Paint' | 'Commissions';

export interface Product {
  id: string;
  slug: string;
  name: string;
  price: number;
  category: 'Prints' | 'T-shirts' | 'Totes' | 'Originals' | 'Accessories' | 'Postcards';
  collection: 'Cambodia' | 'Korea' | 'Other';
  series?: SeriesName;
  image: string;
  hoverImage?: string;
  images: string[];
  colorImages?: Record<string, string>;
  description: string;
  colors?: string[];
  sizes?: string[];
  sizePrice?: Record<string, number>;
  sizeImages?: Record<string, string>;
  inStock: boolean;
  /** Optional Cambodia-local price override (USD). */
  cambodiaPrice?: number;
}

export interface Painting {
  id: string;
  title: string;
  year: string;
  medium: string;
  dimensions?: string;
  description?: string;
  series: SeriesName;
  collection: 'Cambodia' | 'Korea' | 'Commissions' | 'Other Countries' | 'Other';
  subCollection?: 'Main Series' | 'Excess Paint';
  image: string; // Web-optimized thumbnail
  highResImage: string; // High-res image for Lightbox
  price?: number;
  status: 'Available' | 'Sold' | 'Commissioned';
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor?: string;
  selectedSize?: string;
  unitPrice: number;
}
