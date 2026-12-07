export type VendorKind =
  | 'Restaurant'
  | 'Home cook'
  | 'Bakery'
  | 'Cafe'
  | 'Fast food';

export interface FoodCategory {
  id: string;
  name: string;
  emoji: string;
}

export interface FoodItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  vendorName: string;
  rating: number;
  prepMinutes: number;
  badge?: string;
}

export interface Vendor {
  id: string;
  name: string;
  kind: VendorKind;
  description: string;
  rating: number;
  deliveryMinutes: string;
  deliveryFee: number;
  image: string;
  verified: boolean;
  isOpen: boolean;
}
