<script lang="ts">
  import { ArrowLeft, Search, MapPin, Crosshair, LocateFixed } from 'lucide-svelte';
  import { goto } from '$app/navigation';
  import { page } from '$app/state';
  import { location, searchPlaces, reverse, mapSrc, type Place } from '$lib/stores/location.svelte';

  // Default view: Lagos, until a place is chosen.
  let selected = $state<Place>(location.place ?? { label: 'Lagos, Nigeria', lat: 6.5244, lon: 3.3792 });
  let q = $state(''); let results = $state<Place[]>([]); let searching = $state(false);
  let locating = $state(false); let error = $state('');
  let timer: ReturnType<typeof setTimeout>; let ctrl: AbortController | undefined;

  function onInput() {
    clearTimeout(timer); ctrl?.abort(); error = '';
    if (q.trim().length < 3) { results = []; return; }
    timer = setTimeout(async () => {
      ctrl = new AbortController(); searching = true;
      try { results = await searchPlaces(q.trim(), ctrl.signal); if (!results.length) error = 'No places found. Try a nearby landmark or area.'; }
      catch (e) { if ((e as Error).name !== 'AbortError') error = 'Could not search right now. Check your connection.'; }
      searching = false;
    }, 600);
  }
  function pick(p: Place) { selected = p; results = []; q = ''; error = ''; }

  function useCurrent() {
    error = '';
    if (!navigator.geolocation) { error = 'Your browser does not support location.'; return; }
    locating = true;
    navigator.geolocation.getCurrentPosition(async (pos) => {
      try { selected = await reverse(pos.coords.latitude, pos.coords.longitude); }
      catch { selected = { label: 'Current location', lat: pos.coords.latitude, lon: pos.coords.longitude }; }
      locating = false;
    }, (err) => {
      locating = false;
      error = err.code === err.PERMISSION_DENIED ? 'Location permission was denied. Search for your address instead.' : 'Could not get your location. Search for your address instead.';
    }, { enableHighAccuracy: true, timeout: 10000 });
  }

  function confirm() {
    location.set(selected);
    const n = page.url.searchParams.get('next') || '/home';
    goto(n.startsWith('/') && !n.startsWith('//') ? n : '/home');
  }
</script>
<svelte:head><title>Select delivery location · Yumora</title></svelte:head>
<main>
  <header><button class="back" aria-label="Back" onclick={() => history.back()}><ArrowLeft size={20}/></button><h1>Select Delivery Location</h1><span></span></header>
  <label class="sr" for="q">Search address</label>
  <div class="search"><Search size={18}/><input id="q" placeholder="Search address…" bind:value={q} oninput={onInput} autocomplete="street-address"/>{#if searching}<i class="spin" aria-label="Searching"></i>{/if}</div>
  {#if results.length}<ul class="results" role="listbox">{#each results as r}<li><button onclick={() => pick(r)}><MapPin size={16}/><span>{r.label}</span></button></li>{/each}</ul>{/if}
  {#if error}<p class="error" role="alert">{error}</p>{/if}
  <div class="map"><iframe title="Map of selected location" src={mapSrc(selected.lat, selected.lon)} loading="lazy"></iframe></div>
  <div class="current"><LocateFixed size={20}/><div><strong>{selected.label.split(',').slice(0, 2).join(',')}</strong><small>{selected.label}</small></div></div>
  <div class="actions">
    <button class="outline" disabled={locating} onclick={useCurrent}><Crosshair size={17}/> {locating ? 'Locating…' : 'Use Current Location'}</button>
    <button class="solid" onclick={confirm}>Select Location</button>
  </div>
  <p class="credit">Map data © OpenStreetMap contributors</p>
</main>
<style>
  main{min-height:100vh;max-width:480px;margin:0 auto;padding:16px 18px 26px;background:#fffdf9;display:flex;flex-direction:column;gap:12px}
  header{display:grid;grid-template-columns:36px 1fr 36px;align-items:center}h1{font:800 16px Manrope;text-align:center;margin:0}.back{border:0;background:none;display:grid;place-items:center;width:36px;height:36px}
  .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
  .search{display:flex;align-items:center;gap:10px;border:1px solid var(--line);background:#fff;border-radius:12px;padding:0 14px;height:48px;color:#9a928a}.search:focus-within{border-color:var(--orange)}.search input{flex:1;border:0;outline:0;min-width:0;font-size:14px;background:none;color:#252525}
  .spin{width:16px;height:16px;border-radius:50%;border:2px solid #eee;border-top-color:var(--orange);animation:s 1s linear infinite}@keyframes s{to{transform:rotate(360deg)}}
  .results{list-style:none;margin:-4px 0 0;padding:4px;background:#fff;border:1px solid var(--line);border-radius:12px;max-height:230px;overflow:auto}.results button{display:flex;gap:9px;align-items:flex-start;width:100%;text-align:left;border:0;background:none;padding:10px;border-radius:8px;font-size:12px;color:#403b36}.results button:hover{background:#fff4ea}.results :global(svg){flex:none;margin-top:2px;color:var(--orange)}
  .error{background:#fff0e8;color:#9b4a1e;padding:10px 12px;border-radius:10px;font-size:12px;margin:0}
  .map{height:230px;border-radius:18px;overflow:hidden;border:1px solid var(--line);background:#e9e3da}.map iframe{width:100%;height:100%;border:0}
  .current{display:flex;gap:12px;align-items:center;background:#fff;border:1px solid var(--line);border-radius:14px;padding:13px;color:var(--orange)}.current strong{display:block;font-size:13px;color:#252525}.current small{display:block;font-size:11px;color:var(--muted);margin-top:2px;line-height:1.4}
  .actions{display:grid;gap:10px;margin-top:auto;padding-top:6px}.actions button{border-radius:13px;padding:14px;font:800 14px Manrope;display:flex;justify-content:center;align-items:center;gap:8px}
  .outline{background:#fff;color:var(--green);border:1.5px solid var(--green)}.outline:disabled{opacity:.6}.solid{border:0;background:var(--orange);color:#fff}
  .credit{text-align:center;font-size:10px;color:#a29b93;margin:0}
</style>
