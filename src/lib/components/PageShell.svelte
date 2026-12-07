<script lang="ts">
  import type { Snippet } from 'svelte';
  import { Home, Compass, ClipboardList, Heart, UserRound, Bell, ShoppingBag } from 'lucide-svelte';
  let { title = 'Yumora', active = 'Home', children }: { title?: string; active?: string; children: Snippet } = $props();
  const nav = [{name:'Home',href:'/',icon:Home},{name:'Explore',href:'/explore',icon:Compass},{name:'Orders',href:'/orders/demo',icon:ClipboardList},{name:'Saved',href:'/saved',icon:Heart},{name:'Profile',href:'/profile',icon:UserRound}];
</script>
<svelte:head><title>{title} · Yumora</title><meta name="theme-color" content="#fff9f2"/></svelte:head>
<div class="page-shell">
  <header class="page-topbar"><a class="brand" href="/"><span class="brand-mark">y</span><span>yumora<span class="brand-dot">.</span></span></a><div class="top-actions"><a class="icon-button" href="/orders/demo" aria-label="Notifications"><Bell size={19}/></a><a class="icon-button basket" href="/cart" aria-label="Basket"><ShoppingBag size={19}/></a><a class="avatar" href="/profile">D</a></div></header>
  <main class="page-content">{@render children()}</main>
  <nav class="bottom-nav" aria-label="Main navigation">{#each nav as item}<a class:current={active===item.name} href={item.href}><span class="nav-icon"><item.icon size={20}/></span><small>{item.name}</small></a>{/each}</nav>
</div>
<style>
  .page-shell{max-width:1160px;margin:auto;min-height:100vh;padding:0 34px 110px}.page-topbar{height:72px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid var(--line)}.page-content{max-width:1000px;margin:0 auto;padding:25px 0}.bottom-nav a{display:grid;justify-items:center;gap:4px;min-width:48px;color:#9a938b}.bottom-nav a.current{color:var(--green)}.bottom-nav small{font-size:9px;font-weight:600}@media(max-width:700px){.page-shell{padding:0 17px 100px}.page-topbar{height:65px}.page-content{padding-top:20px}}
</style>
