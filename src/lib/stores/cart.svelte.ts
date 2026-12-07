import { browser } from '$app/environment';

export interface CartLine {
  id: string; name: string; price: number; image: string; vendorName: string; qty: number; note?: string;
}

export const DELIVERY_FEE = 1000;
export const SERVICE_FEE = 250;
const KEY = 'yumora-cart-v1';

class CartStore {
  lines = $state<CartLine[]>([]);
  constructor() {
    if (browser) {
      try {
        const raw = localStorage.getItem(KEY);
        const parsed = raw ? JSON.parse(raw) : [];
        if (Array.isArray(parsed)) this.lines = parsed.filter((l) => l && l.id && l.qty > 0);
      } catch { /* ignore */ }
    }
  }
  private save() {
    if (!browser) return;
    try { localStorage.setItem(KEY, JSON.stringify(this.lines)); } catch { /* ignore */ }
  }
  get count() { return this.lines.reduce((s, l) => s + l.qty, 0); }
  get subtotal() { return this.lines.reduce((s, l) => s + l.price * l.qty, 0); }
  get delivery() { return this.lines.length ? DELIVERY_FEE : 0; }
  get service() { return this.lines.length ? SERVICE_FEE : 0; }
  get total() { return this.subtotal + this.delivery + this.service; }

  add(item: Omit<CartLine, 'qty'>, qty = 1) {
    const found = this.lines.find((l) => l.id === item.id);
    if (found) { found.qty += qty; if (item.note) found.note = item.note; }
    else this.lines.push({ ...item, qty });
    this.save();
  }
  setQty(id: string, qty: number) {
    if (qty <= 0) return this.remove(id);
    const l = this.lines.find((x) => x.id === id);
    if (l) { l.qty = qty; this.save(); }
  }
  remove(id: string) { this.lines = this.lines.filter((l) => l.id !== id); this.save(); }
  clear() { this.lines = []; this.save(); }
}

export const cart = new CartStore();
export const money = (n: number) => `₦${n.toLocaleString('en-NG')}`;
