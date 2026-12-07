<script lang="ts">
  import {onMount} from 'svelte'; import {goto} from '$app/navigation'; import {page} from '$app/state';
  import {authStore} from '$lib/stores/auth.svelte';
  let {children} = $props();
  const need = $derived(page.url.pathname.startsWith('/admin') ? ['admin'] : (page.url.pathname==='/rider/register') ? null : page.url.pathname.startsWith('/rider') ? ['rider','admin'] : (page.url.pathname==='/vendor/register' || page.url.pathname==='/rider/register') ? null : ['vendor','admin']);
  const allowed = $derived(authStore.ready && !!authStore.user && (need===null || need.includes(authStore.role)));
  onMount(()=>{const t=setInterval(()=>{ if(!authStore.ready)return; clearInterval(t); if(!authStore.user) goto('/login?next='+encodeURIComponent(page.url.pathname)); },100);return()=>clearInterval(t);});
</script>
{#if allowed}{@render children()}{:else if authStore.ready && authStore.user}
<div class="blocked"><h1>Access restricted</h1><p>Your account doesn’t have permission to view this area.</p><a href="/home">Back to Yumora</a>{#if page.url.pathname.startsWith('/vendor')}<a href="/vendor/register">Apply to become a vendor</a>{/if}</div>
{:else}<div class="blocked"><p>Loading…</p></div>{/if}
<style>.blocked{max-width:420px;margin:18vh auto;padding:0 20px;text-align:center;display:grid;gap:12px}.blocked h1{font:800 24px Manrope}.blocked p{color:var(--muted);font-size:13px;margin:0}.blocked a{color:var(--green);font-weight:800;font-size:13px;text-decoration:underline}</style>
