<script lang="ts">
  import { goto } from '$app/navigation';
  import { ArrowRight } from 'lucide-svelte';
  const slides = [
    { title: 'Discover Delicious Food', text: 'Explore amazing meals from vendors around you.', img: 'https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=1000&q=85' },
    { title: 'Fast & Reliable Delivery', text: 'Hot food at your door, tracked every step of the way.', img: 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=1000&q=85' },
    { title: 'Secure Payments', text: 'Pay your way with confidence, every time.', img: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=1000&q=85' },
    { title: 'Enjoy Your Meal', text: 'Good food. Good mood. Every day.', img: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=1000&q=85' }
  ];
  let i = $state(0);
  const last = $derived(i === slides.length - 1);
  function finish() {
    try { localStorage.setItem('yumora-onboarded', '1'); } catch { /* ignore */ }
    goto('/login');
  }
  const next = () => (last ? finish() : (i += 1));
</script>
<svelte:head><title>Welcome · Yumora</title></svelte:head>
<main>
  <div class="hero" style="background-image:url('{slides[i].img}')">
    <button class="skip" onclick={finish}>Skip</button>
  </div>
  <section class="sheet">
    <h1>{slides[i].title}</h1>
    <p>{slides[i].text}</p>
    <div class="dots" aria-hidden="true">{#each slides as _, n}<i class:on={n === i}></i>{/each}</div>
    <button class="next" onclick={next}>{last ? 'Get Started' : 'Next'} <ArrowRight size={18}/></button>
  </section>
</main>
<style>
  main{min-height:100vh;max-width:480px;margin:0 auto;position:relative;background:#fff9f2;display:flex;flex-direction:column}
  .hero{flex:1;min-height:58vh;background-size:cover;background-position:center;position:relative;transition:background-image .3s}
  .skip{position:absolute;top:18px;right:16px;border:0;background:#ffffffcc;border-radius:20px;padding:7px 14px;font-size:12px;font-weight:700;color:#444}
  .sheet{margin-top:-34px;background:#fffdf9;border-radius:32px 32px 0 0;padding:30px 26px 34px;text-align:center;box-shadow:0 -14px 40px #3d28100f;z-index:1}
  h1{font:800 26px Manrope;margin:0 0 10px;color:#252525}p{margin:0 auto;max-width:300px;font-size:13px;color:#77706a;line-height:1.55}
  .dots{display:flex;gap:6px;justify-content:center;margin:22px 0}.dots i{width:7px;height:7px;border-radius:7px;background:#e6dcd1;transition:.25s}.dots i.on{width:22px;background:var(--orange)}
  .next{width:100%;border:0;border-radius:14px;background:var(--orange);color:#fff;padding:15px;font:800 14px Manrope;display:flex;justify-content:center;align-items:center;gap:8px}
</style>
