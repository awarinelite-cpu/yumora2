import { collection, getDocs, query, where } from 'firebase/firestore';
import { db } from '$lib/firebase/client';
import { categories as demoCats, foodItems as demoFoods, vendors as demoVendors } from '$lib/data/demo';
import type { FoodCategory, FoodItem, Vendor } from '$lib/types';

export interface Catalog { categories: FoodCategory[]; foods: FoodItem[]; vendors: Vendor[]; live: boolean }

let cached: Promise<Catalog> | null = null;

async function fetchLive(): Promise<Catalog> {
  // Queries must mirror firestore.rules: only approved vendors / available food are readable.
  const [c, f, v] = await Promise.all([
    getDocs(collection(db, 'foodCategories')),
    getDocs(query(collection(db, 'foodItems'), where('isAvailable', '==', true))),
    getDocs(query(collection(db, 'vendors'), where('status', '==', 'approved')))
  ]);
  const categories = c.docs.map((d) => ({ id: d.id, name: d.data().name ?? d.id, emoji: d.data().emoji ?? '🍽️' }) as FoodCategory);
  const foods = f.docs.map((d) => {
    const x = d.data();
    return {
      id: d.id, name: x.name ?? 'Meal', description: x.description ?? '', price: Number(x.price) || 0,
      image: x.image ?? '', category: x.category ?? '', vendorName: x.vendorName ?? '',
      rating: Number(x.rating) || 0, prepMinutes: Number(x.prepMinutes) || 20, badge: x.badge
    } as FoodItem;
  });
  const vendors = v.docs.map((d) => {
    const x = d.data();
    return {
      id: d.id, name: x.name ?? 'Vendor', kind: x.kind ?? 'Restaurant', description: x.description ?? '',
      rating: Number(x.rating) || 0, deliveryMinutes: x.deliveryMinutes ?? '30–40 min',
      deliveryFee: Number(x.deliveryFee) || 0, image: x.image ?? '', verified: true, isOpen: x.isOpen !== false
    } as Vendor;
  });
  return { categories, foods, vendors, live: true };
}

/** Live Firestore data when it exists, otherwise the built-in demo catalogue. */
export function getCatalog(): Promise<Catalog> {
  if (!cached) {
    cached = fetchLive()
      .then((c) => (c.foods.length ? { ...c, categories: c.categories.length ? c.categories : demoCats, vendors: c.vendors.length ? c.vendors : demoVendors } : demo()))
      .catch(() => demo());
  }
  return cached;
}
const demo = (): Catalog => ({ categories: demoCats, foods: demoFoods, vendors: demoVendors, live: false });
