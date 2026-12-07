export type CategorySlug = 'ALL' | 'OUTERWEAR' | 'KNITWEAR' | 'BOTTOMS' | 'ACCESSORIES';

export interface Product {
  id: string;
  name: string;
  category: Exclude<CategorySlug, 'ALL'>;
  price: number;
  materialNote: string;
  description: string;
  sizes: string[];
  image: string;
  imageClassName?: string;
  isNewArrival?: boolean;
  isBestSeller?: boolean;
}

export interface CategoryStripItem {
  id: Exclude<CategorySlug, 'ALL'>;
  name: string;
  blurb: string;
  cta: string;
  image: string;
  imageClassName?: string;
}

export interface TrustBadge {
  id: string;
  title: string;
  sub: string;
  icon: 'truck' | 'package' | 'quality' | 'lock';
}

export interface CartItem {
  productId: string;
  size: string;
  quantity: number;
}

export interface OrderRecord {
  orderNumber: string;
  placedAt: string;
  status: string;
  eta: string;
  itemsSummary: string;
  total: number;
}

export const HERO_IMAGE = '/src/assets/images/hero_winter_model_1796653500443.jpg';
export const WARM_VIBES_IMAGE = '/src/assets/images/warm_vibes_banner_1796653501533.jpg';

export const HEADER_NAV_CATEGORIES: Exclude<CategorySlug, 'ALL'>[] = [
  'OUTERWEAR',
  'KNITWEAR',
  'BOTTOMS',
  'ACCESSORIES',
];

export const CATEGORY_STRIP_ITEMS: CategoryStripItem[] = [
  {
    id: 'OUTERWEAR',
    name: 'OUTERWEAR',
    blurb: 'Wool coats built to hold the day’s warmth.',
    cta: 'SHOP OUTERWEAR',
    image: '/src/assets/images/alpine_wool_coat_1796653502379.jpg',
    imageClassName: 'object-cover object-[50%_18%]',
  },
  {
    id: 'KNITWEAR',
    name: 'KNITWEAR',
    blurb: 'Merino and cable knits, soft against skin.',
    cta: 'SHOP KNITWEAR',
    image: '/src/assets/images/hollow_cable_knit_1796653502668.jpg',
    imageClassName: 'object-cover object-[50%_16%]',
  },
  {
    id: 'ACCESSORIES',
    name: 'ACCESSORIES',
    blurb: 'Scarves and beanies for the last mile home.',
    cta: 'SHOP ACCESSORIES',
    image: '/src/assets/images/drift_wool_scarf_1796653502246.jpg',
    imageClassName: 'object-cover object-[50%_18%]',
  },
];

export const TRUST_BADGES: TrustBadge[] = [
  {
    id: 'delivery',
    title: 'FAST DELIVERY',
    sub: 'Quick and safe delivery',
    icon: 'truck',
  },
  {
    id: 'returns',
    title: 'EASY RETURNS',
    sub: 'Within 30 days',
    icon: 'package',
  },
  {
    id: 'quality',
    title: 'QUALITY ASSURED',
    sub: 'Natural wool and merino',
    icon: 'quality',
  },
  {
    id: 'payment',
    title: 'SECURE PAYMENT',
    sub: '100% secure checkout',
    icon: 'lock',
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'alpine-wool-coat',
    name: 'Alpine Wool Coat',
    category: 'OUTERWEAR',
    price: 289,
    materialNote: 'Brushed wool',
    description:
      'Double-faced brushed virgin wool overcoat cut with structured shoulders, storm welt pockets, and a full Bemberg lining built for sub-zero city commutes.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    image: '/src/assets/images/alpine_wool_coat_1796653502379.jpg',
    imageClassName: 'object-cover object-top',
    isBestSeller: true,
    isNewArrival: true,
  },
  {
    id: 'hollow-cable-knit',
    name: 'Hollow Cable Knit',
    category: 'KNITWEAR',
    price: 128,
    materialNote: 'Heavyweight merino',
    description:
      'Architectural 5-gauge fisherman cable knit spun from 100% extra-fine Australian merino wool with lofty thermal structure and ribbed cuffs.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    image: '/src/assets/images/hollow_cable_knit_1796653502668.jpg',
    imageClassName: 'object-cover object-top',
    isBestSeller: true,
    isNewArrival: true,
  },
  {
    id: 'drift-wool-scarf',
    name: 'Drift Wool Scarf',
    category: 'ACCESSORIES',
    price: 62,
    materialNote: 'Brushed lambswool',
    description:
      'Generously proportioned winter scarf woven from Scottish brushed lambswool for cloud-soft insulation against biting wind.',
    sizes: ['One Size'],
    image: '/src/assets/images/drift_wool_scarf_1796653502246.jpg',
    imageClassName: 'object-cover object-top',
    isBestSeller: true,
    isNewArrival: false,
  },
  {
    id: 'ember-pom-beanie',
    name: 'Ember Pom Beanie',
    category: 'ACCESSORIES',
    price: 44,
    materialNote: 'Fleece lined',
    description:
      'Deep ribbed merino wool turn-up beanie finished with an internal micro-fleece ear band for windproof warmth without itch.',
    sizes: ['One Size'],
    image: '/src/assets/images/ember_wool_beanie_1796653502947.jpg',
    imageClassName: 'object-cover object-top',
    isBestSeller: true,
    isNewArrival: true,
  },
  {
    id: 'field-wool-overshirt',
    name: 'Field Wool Overshirt',
    category: 'OUTERWEAR',
    price: 210,
    materialNote: 'Milled wool twill',
    description:
      'Heavy 480gsm milled wool overshirt designed to layer effortlessly over chunky winter knits or sit cleanly beneath a trench coat.',
    sizes: ['S', 'M', 'L', 'XL'],
    image: '/src/assets/images/warm_vibes_banner_1796653501533.jpg',
    imageClassName: 'object-cover object-[76%_24%]',
    isBestSeller: false,
    isNewArrival: true,
  },
  {
    id: 'merino-crew-pullover',
    name: 'Obsidian Merino Crew',
    category: 'KNITWEAR',
    price: 145,
    materialNote: 'Combed merino knit',
    description:
      'Dense-knit charcoal merino crewneck with saddle shoulder construction and reinforced collar ribbing for everyday winter layering.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    image: '/src/assets/images/ember_wool_beanie_1796653502947.jpg',
    imageClassName: 'object-cover object-[50%_82%] scale-125',
    isBestSeller: false,
    isNewArrival: true,
  },
  {
    id: 'wide-leg-wool-trousers',
    name: 'Wide-Leg Wool Trousers',
    category: 'BOTTOMS',
    price: 178,
    materialNote: 'Double-pleat melton',
    description:
      'Full-length tailored winter trousers cut in heavy brushed black wool melton with deep front pleats and clean drape over boots or sneakers.',
    sizes: ['28', '30', '32', '34', '36'],
    image: '/src/assets/images/hero_winter_model_1796653500443.jpg',
    imageClassName: 'object-cover object-[52%_78%] scale-[1.55]',
    isBestSeller: false,
    isNewArrival: true,
  },
  {
    id: 'monolith-long-overcoat',
    name: 'Monolith Long Overcoat',
    category: 'OUTERWEAR',
    price: 340,
    materialNote: 'Heavy melton wool',
    description:
      'Ankle-grazing winter silhouette tailored from heavyweight Italian wool melton with horn buttons and sharp storm lapels.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    image: '/src/assets/images/hero_winter_model_1796653500443.jpg',
    imageClassName: 'object-cover object-[48%_32%] scale-[1.35]',
    isBestSeller: false,
    isNewArrival: true,
  },
];

export const INITIAL_ORDERS: OrderRecord[] = [
  {
    orderNumber: 'HH-2026-841',
    placedAt: 'Dec 04, 2026',
    status: 'In Transit — Out for Delivery',
    eta: 'Arriving Tomorrow by 6:00 PM',
    itemsSummary: 'Alpine Wool Coat (M), Drift Wool Scarf (One Size)',
    total: 351,
  },
];

export const FREE_DELIVERY_THRESHOLD = 250;
