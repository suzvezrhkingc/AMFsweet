export interface Product {
  id: string;
  name: string;
  category: 'cakepops' | 'magnumcakes' | 'signature';
  priceRange: string;
  unitPrice: number;
  minOrder: number;
  description: string;
  image: string;
  badge?: string;
  popular?: boolean;
  flavorsAvailable: string[];
  variants: {
    name: string;
    description: string;
    price: number;
  }[];
}

export interface Pack {
  id: string;
  title: string;
  category: 'surprise' | 'buffet' | 'corporate';
  pieces: number | string;
  price: number;
  originalPrice?: number;
  description: string;
  includes: string[];
  recommendedFor: string;
  badge?: string;
  popular?: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  occasion: string;
  rating: number;
  comment: string;
  date: string;
  avatarInitials: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'mariage' | 'anniversaire' | 'babyshower' | 'corporate' | 'cadeaux';
  categoryLabel: string;
  image: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
  category: string;
}

export interface DeliveryZone {
  name: string;
  sectors: string[];
  fee: number;
  estimatedTime: string;
}
