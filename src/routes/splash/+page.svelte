<script lang="ts">
  import { onMount } from 'svelte';
  import { goto } from '$app/navigation';
  import Logo from '$lib/components/Logo.svelte';
  onMount(() => {
    const seen = (() => { try { return localStorage.getItem('yumora-onboarded') === '1'; } catch { return false; } })();
    const t = setTimeout(() => goto(seen ? '/home' : '/onboarding', { replaceState: true }), 2200);
    return () => clearTimeout(t);
  });
</script>
<svelte:head><title>Yumora</title></svelte:head>
<main>
  <div class="center"><Logo size={92} stacked tagline /></div>
  <div class="spinner" role="status" aria-label="Loading"></div>
  <div class="photo" aria-hidden="true"></div>
</main>
<style>
  main{min-height:100vh;max-width:480px;margin:0 auto;position:relative;overflow:hidden;background:radial-gradient(circle at 50% 18%,#fff,#fff7ee 60%,#ffeedd);display:flex;flex-direction:column;align-items:center}
  .center{margin-top:22vh;z-index:2}
  .photo{position:absolute;inset:auto -10% -6% -10%;height:46%;background:url('https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=1000&q=85') center/cover;border-radius:55% 55% 0 0/22% 22% 0 0;box-shadow:0 -12px 40px #f47b3822}
  .spinner{position:absolute;bottom:9%;z-index:3;width:30px;height:30px;border-radius:50%;border:3px solid #ffffffaa;border-top-color:var(--orange);animation:spin 1s linear infinite}
  @keyframes spin{to{transform:rotate(360deg)}}
  @media(prefers-reduced-motion:reduce){.spinner{animation-duration:3s}}
</style>
