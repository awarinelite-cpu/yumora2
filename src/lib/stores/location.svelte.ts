import { browser } from '$app/environment';

export interface Place { label: string; lat: number; lon: number }
const KEY = 'yumora-location-v1';

class LocationStore {
  place = $state<Place | null>(null);
  constructor() {
    if (browser) {
      try {
        const p = JSON.parse(localStorage.getItem(KEY) || 'null');
        if (p && typeof p.label === 'string' && typeof p.lat === 'number' && typeof p.lon === 'number') this.place = p;
      } catch { /* ignore */ }
    }
  }
  set(p: Place) {
    this.place = p;
    if (browser) try { localStorage.setItem(KEY, JSON.stringify(p)); } catch { /* ignore */ }
  }
  get short() { return this.place ? this.place.label.split(',').slice(0, 2).join(',').trim() : 'Choose location'; }
}
export const location = new LocationStore();

const NOMINATIM = 'https://nominatim.openstreetmap.org';
const tidy = (r: any): Place => ({ label: r.display_name as string, lat: Number(r.lat), lon: Number(r.lon) });

export async function searchPlaces(q: string, signal?: AbortSignal): Promise<Place[]> {
  const res = await fetch(`${NOMINATIM}/search?format=jsonv2&limit=6&countrycodes=ng&q=${encodeURIComponent(q)}`, { signal, headers: { 'Accept-Language': 'en' } });
  if (!res.ok) throw new Error('search failed');
  return (await res.json()).map(tidy);
}

export async function reverse(lat: number, lon: number): Promise<Place> {
  const res = await fetch(`${NOMINATIM}/reverse?format=jsonv2&lat=${lat}&lon=${lon}`, { headers: { 'Accept-Language': 'en' } });
  if (!res.ok) throw new Error('reverse failed');
  const r = await res.json();
  return { label: r.display_name || `${lat.toFixed(4)}, ${lon.toFixed(4)}`, lat, lon };
}

export function mapSrc(lat: number, lon: number) {
  const d = 0.006;
  return `https://www.openstreetmap.org/export/embed.html?bbox=${lon - d},${lat - d},${lon + d},${lat + d}&layer=mapnik&marker=${lat},${lon}`;
}
