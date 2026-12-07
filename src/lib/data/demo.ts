import type { FoodCategory, FoodItem, Vendor } from '$lib/types';

export const categories: FoodCategory[] = [
  { id: 'rice', name: 'Rice dishes', emoji: '🍚' },
  { id: 'swallow', name: 'Swallow', emoji: '🥣' },
  { id: 'grills', name: 'Grills', emoji: '🍗' },
  { id: 'pastries', name: 'Pastries', emoji: '🥐' },
  { id: 'healthy', name: 'Healthy', emoji: '🥗' },
  { id: 'drinks', name: 'Drinks', emoji: '🧃' }
];

export const foodItems: FoodItem[] = [
  {
    id: 'jollof',
    name: 'Party jollof rice',
    description: 'Smoky Nigerian jollof with ripe plantain and a choice of protein.',
    price: 4200,
    image: 'https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=900&q=85',
    category: 'Rice dishes',
    vendorName: 'Mama T’s Kitchen',
    rating: 4.9,
    prepMinutes: 25,
    badge: 'Popular'
  },
  {
    id: 'chicken',
    name: 'Grilled chicken bowl',
    description: 'Juicy grilled chicken, seasoned rice and fresh vegetables.',
    price: 6500,
    image: 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=900&q=85',
    category: 'Grills',
    vendorName: 'The Good Plate',
    rating: 4.8,
    prepMinutes: 20
  },
  {
    id: 'pasta',
    name: 'Creamy tomato pasta',
    description: 'Comforting pasta tossed in a rich tomato and herb sauce.',
    price: 5800,
    image: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=900&q=85',
    category: 'International',
    vendorName: 'Olive & Thyme',
    rating: 4.7,
    prepMinutes: 18,
    badge: 'Chef’s pick'
  },
  {
    id: 'pastry',
    name: 'Butter croissant',
    description: 'Flaky, golden layers baked fresh every morning.',
    price: 1800,
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=900&q=85',
    category: 'Pastries',
    vendorName: 'Crumb & Co.',
    rating: 4.9,
    prepMinutes: 8
  }
];

export const vendors: Vendor[] = [
  {
    id: 'mama-t',
    name: 'Mama T’s Kitchen',
    kind: 'Home cook',
    description: 'Homestyle Nigerian favourites, made with love.',
    rating: 4.9,
    deliveryMinutes: '25–35 min',
    deliveryFee: 800,
    image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=900&q=85',
    verified: true,
    isOpen: true
  },
  {
    id: 'good-plate',
    name: 'The Good Plate',
    kind: 'Restaurant',
    description: 'Fresh bowls and satisfying everyday meals.',
    rating: 4.8,
    deliveryMinutes: '20–30 min',
    deliveryFee: 1000,
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=900&q=85',
    verified: true,
    isOpen: true
  },
  {
    id: 'crumb',
    name: 'Crumb & Co.',
    kind: 'Bakery',
    description: 'Small-batch bakes, pastries and sweet treats.',
    rating: 4.7,
    deliveryMinutes: '30–40 min',
    deliveryFee: 700,
    image: 'https://images.unsplash.com/photo-1608198093002-ad4e005484df?w=900&q=85',
    verified: true,
    isOpen: true
  }
];
