<script lang="ts">
  import Logo from '$lib/components/Logo.svelte';
  import { UtensilsCrossed, Bike, ShieldCheck, Smile, ArrowRight } from 'lucide-svelte';

  const features = [
    { label: 'Discover Delicious Food', icon: UtensilsCrossed, tone: 'green' },
    { label: 'Fast & Reliable Delivery', icon: Bike, tone: 'orange' },
    { label: 'Secure Payments', icon: ShieldCheck, tone: 'green' },
    { label: 'Enjoy Your Meal', icon: Smile, tone: 'orange' }
  ];
</script>

<svelte:head>
  <title>Yumora — Good food. Good mood. Every day.</title>
  <meta name="description" content="Yumora is a complete food marketplace for Nigerian and international meals." />
</svelte:head>

<div class="landing">
  <header class="top">
    <a class="logo-link" href="/" aria-label="Yumora"><Logo size={84} tagline /></a>
    <div class="pill"><strong>A Complete Food Marketplace</strong><span>for Nigerian and International Meals</span></div>
    <ul class="features">
      {#each features as f}
        <li><span class="badge {f.tone}"><f.icon size={26} /></span><small>{f.label}</small></li>
      {/each}
    </ul>
  </header>

  <section class="hero">
    <h1>Good food.<br /><em>Good mood.</em><br />Every day.</h1>
    <p>Order from restaurants, home cooks and bakeries near you, with fast delivery and secure payments.</p>
    <div class="cta">
      <a class="btn primary" href="/splash">Get started <ArrowRight size={17} /></a>
      <a class="btn ghost" href="/register">Create account</a>
      <a class="btn ghost" href="/login">Sign in</a>
    </div>
    <div class="cta small">
      <a href="/vendor/register">Become a vendor</a><span>·</span><a href="/rider/register">Ride with us</a>
    </div>
  </section>
</div>

<style>
  .landing { max-width: 1320px; margin: 0 auto; padding: 22px 24px 60px; min-height: 100vh; background: radial-gradient(circle at 20% 0%, #fff 0, var(--cream) 55%); }
  .top { display: flex; align-items: center; gap: 28px; flex-wrap: wrap; justify-content: space-between; }
  .pill { flex: 1 1 340px; max-width: 420px; text-align: center; color: #fff; background: var(--orange); border-radius: 60px; padding: 18px 28px; display: grid; gap: 3px; box-shadow: 0 10px 28px #f47b3833; }
  .pill strong { font: 800 21px Manrope, sans-serif; letter-spacing: -.4px; }
  .pill span { font-size: 15px; opacity: .95; }
  .features { display: flex; gap: 26px; list-style: none; margin: 0; padding: 0; flex-wrap: wrap; }
  .features li { display: grid; justify-items: center; gap: 7px; width: 96px; text-align: center; }
  .features small { font: 600 12px/1.25 'DM Sans', sans-serif; color: #3a3733; }
  .badge { width: 52px; height: 52px; display: grid; place-items: center; border-radius: 50%; color: #fff; box-shadow: 0 6px 16px #0002; }
  .badge.green { background: var(--green); }
  .badge.orange { background: var(--orange); }

  .hero { max-width: 640px; margin: 9vh auto 0; text-align: center; }
  .hero h1 { margin: 0; font: 800 clamp(40px, 7vw, 68px)/1.05 Manrope, sans-serif; letter-spacing: -2.5px; color: var(--green); }
  .hero em { color: var(--orange); font-style: normal; }
  .hero p { margin: 20px auto 0; max-width: 460px; color: #6d675f; font-size: 16px; line-height: 1.55; }
  .cta { display: flex; gap: 12px; justify-content: center; flex-wrap: wrap; margin-top: 28px; }
  .btn { display: inline-flex; align-items: center; gap: 8px; padding: 14px 24px; border-radius: 13px; font: 800 14px Manrope, sans-serif; }
  .btn.primary { background: var(--orange); color: #fff; box-shadow: 0 8px 20px #f47b3840; }
  .btn.ghost { background: #fff; color: var(--green); border: 1.5px solid #cfe0d6; }
  .cta.small { gap: 10px; margin-top: 22px; font-size: 13px; font-weight: 600; color: var(--green); }
  .cta.small a { text-decoration: underline; text-underline-offset: 3px; }
  .cta.small span { color: #b8b0a6; }

  @media (max-width: 700px) {
    .landing { padding: 16px 16px 48px; }
    .top { justify-content: center; text-align: center; }
    .features { justify-content: center; gap: 14px; }
  }
</style>
