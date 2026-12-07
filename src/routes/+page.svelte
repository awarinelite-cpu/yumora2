<script lang="ts">
  import Logo from '$lib/components/Logo.svelte';
  import { UtensilsCrossed, Bike, ShieldCheck, Smile, ArrowRight } from 'lucide-svelte';

  // Scale a real page preview (rendered at its design width) to fit its device frame.
  function fit(node: HTMLElement, baseWidth: number) {
    const frame = node.querySelector('iframe');
    const apply = () => { if (frame) frame.style.transform = `scale(${node.clientWidth / baseWidth})`; };
    const ro = new ResizeObserver(apply);
    ro.observe(node); apply();
    return { destroy: () => ro.disconnect() };
  }

  const features = [
    { label: 'Discover Delicious Food', icon: UtensilsCrossed, tone: 'green' },
    { label: 'Fast & Reliable Delivery', icon: Bike, tone: 'orange' },
    { label: 'Secure Payments', icon: ShieldCheck, tone: 'green' },
    { label: 'Enjoy Your Meal', icon: Smile, tone: 'orange' }
  ];

  type Screen = { name: string; href: string; src?: string; mock?: 'splash' | 'orders' | 'track' | 'profile'; wide?: boolean };

  const rows: Screen[][] = [
    [
      { name: 'Splash', href: '/splash', mock: 'splash' },
      { name: 'Onboarding', href: '/onboarding', src: '/onboarding' },
      { name: 'Login', href: '/login', src: '/login' },
      { name: 'Register', href: '/register', src: '/register' },
      { name: 'Location', href: '/location', src: '/location' },
      { name: 'Home', href: '/home', src: '/home' },
      { name: 'Explore', href: '/explore', src: '/explore' }
    ],
    [
      { name: 'Restaurant Details', href: '/restaurant/mama-t', src: '/restaurant/mama-t' },
      { name: 'Food Details', href: '/food/jollof', src: '/food/jollof' },
      { name: 'Cart', href: '/cart', src: '/cart' },
      { name: 'Checkout', href: '/checkout', src: '/checkout' },
      { name: 'Order Tracking', href: '/orders', mock: 'track' },
      { name: 'My Orders', href: '/orders', mock: 'orders' },
      { name: 'Profile', href: '/profile', mock: 'profile' }
    ],
    [
      { name: 'Vendor Registration', href: '/vendor/register', src: '/vendor/register' },
      { name: 'Vendor Dashboard', href: '/vendor/dashboard', src: '/vendor/dashboard' },
      { name: 'Vendor Orders', href: '/vendor/orders', src: '/vendor/orders' },
      { name: 'Rider Dashboard', href: '/rider/dashboard', src: '/rider/dashboard' },
      { name: 'Delivery Navigation', href: '/rider/tasks', src: '/rider/tasks' },
      { name: 'Admin Dashboard', href: '/admin/dashboard', src: '/admin/dashboard', wide: true }
    ]
  ];
</script>

<svelte:head>
  <title>Yumora — Good food. Good mood. Every day.</title>
  <meta name="description" content="Yumora is a complete food marketplace for Nigerian and international meals. Order, sell and deliver good food." />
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

  <div class="cta">
    <a class="btn primary" href="/home">Order food <ArrowRight size={17} /></a>
    <a class="btn ghost" href="/vendor/register">Become a vendor</a>
    <a class="btn ghost" href="/rider/dashboard">Ride with us</a>
  </div>

  <section class="gallery" aria-label="Yumora app screens">
    {#each rows as row}
      <div class="row">
        {#each row as s}
          <a class="item" class:wide={s.wide} href={s.href} aria-label="Open {s.name}">
            <div class="device" class:wide={s.wide} use:fit={s.wide ? 1200 : 390}>
              {#if s.src}
                <iframe title="{s.name} preview" src={s.src} loading="lazy" tabindex="-1" aria-hidden="true"></iframe>
              {:else if s.mock === 'splash'}
                <div class="mock splash"><Logo size={54} stacked tagline /><div class="photo"></div></div>
              {:else if s.mock === 'orders'}
                <div class="mock list"><b>My Orders</b><div class="tabs"><i class="on">Active</i><i>History</i></div><div class="card"><b>#YMR2487</b><small>Jollof Rice + Chicken</small><em>Out for Delivery</em></div><div class="card"><b>#YMR2486</b><small>Grilled Fish + Plantain</small><em class="g">Delivered</em></div></div>
              {:else if s.mock === 'track'}
                <div class="mock list"><b>Track Order</b>{#each ['Order Placed', 'Preparing Your Food', 'Out for Delivery', 'Arriving Soon'] as t}<div class="step"><span></span>{t}</div>{/each}<div class="map"></div></div>
              {:else}
                <div class="mock list center"><div class="av">HA</div><b>Hannatu Adamu</b>{#each ['My Addresses', 'Favourites', 'Wallet', 'Notifications', 'Help & Support', 'Settings'] as t}<div class="line">{t}</div>{/each}</div>
              {/if}
            </div>
            <span class="caption">{s.name}</span>
          </a>
        {/each}
      </div>
    {/each}
  </section>

  <footer class="foot"><Logo size={30} /><small>Good food. Good mood. Every day.</small></footer>
</div>

<style>
  .landing { max-width: 1320px; margin: 0 auto; padding: 22px 24px 60px; background: radial-gradient(circle at 20% 0%, #fff 0, var(--cream) 55%); }
  .top { display: flex; align-items: center; gap: 28px; flex-wrap: wrap; justify-content: space-between; padding-bottom: 8px; }
  .logo-link { display: inline-block; }
  .pill { flex: 1 1 340px; max-width: 420px; text-align: center; color: #fff; background: var(--orange); border-radius: 60px; padding: 18px 28px; display: grid; gap: 3px; box-shadow: 0 10px 28px #f47b3833; }
  .pill strong { font: 800 21px Manrope, sans-serif; letter-spacing: -.4px; }
  .pill span { font-size: 15px; opacity: .95; }
  .features { display: flex; gap: 26px; list-style: none; margin: 0; padding: 0; flex-wrap: wrap; }
  .features li { display: grid; justify-items: center; gap: 7px; width: 96px; text-align: center; }
  .features small { font: 600 12px/1.25 'DM Sans', sans-serif; color: #3a3733; }
  .badge { width: 52px; height: 52px; display: grid; place-items: center; border-radius: 50%; color: #fff; box-shadow: 0 6px 16px #0002; }
  .badge.green { background: var(--green); }
  .badge.orange { background: var(--orange); }

  .cta { display: flex; gap: 12px; flex-wrap: wrap; margin: 26px 0 34px; }
  .btn { display: inline-flex; align-items: center; gap: 8px; padding: 13px 20px; border-radius: 13px; font: 800 14px Manrope, sans-serif; }
  .btn.primary { background: var(--orange); color: #fff; box-shadow: 0 8px 20px #f47b3840; }
  .btn.ghost { background: #fff; color: var(--green); border: 1.5px solid #cfe0d6; }

  .gallery { display: grid; gap: 30px; }
  .row { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 18px; }
  .item { display: grid; gap: 9px; justify-items: center; color: inherit; transition: transform .2s; }
  .item:hover { transform: translateY(-4px); }
  .item.wide { grid-column: span 2; }
  .caption { font: 700 13px Manrope, sans-serif; color: #2b2925; text-align: center; }

  .device { position: relative; width: 100%; aspect-ratio: 9 / 18; border: 3px solid #26231f; border-radius: 22px; overflow: hidden; background: #fff; box-shadow: 0 14px 30px #4a30142b; }
    .device iframe { position: absolute; top: 0; left: 0; width: 390px; height: 780px; border: 0; transform-origin: 0 0; pointer-events: none; }

  .device.wide { aspect-ratio: 16 / 11; align-self: start; }
  .device.wide iframe { width: 1200px; height: 825px; }

  .mock { position: absolute; inset: 0; padding: 12px; display: grid; align-content: start; gap: 8px; font-size: 10px; background: #fffdf9; overflow: hidden; }
  .mock.splash { place-items: center; align-content: center; background: radial-gradient(circle at 50% 20%, #fff, #ffeedd); }
  .mock .photo { position: absolute; left: -10%; right: -10%; bottom: -4%; height: 42%; background: url('https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=500&q=80') center/cover; border-radius: 55% 55% 0 0/22% 22% 0 0; }
  .mock b { font: 800 11px Manrope, sans-serif; }
  .tabs { display: flex; gap: 6px; } .tabs i { flex: 1; text-align: center; padding: 4px 0; border-bottom: 2px solid #eee; font-style: normal; color: #999; } .tabs i.on { color: var(--orange); border-color: var(--orange); }
  .card { background: #fff; border: 1px solid var(--line); border-radius: 9px; padding: 7px; display: grid; gap: 2px; } .card small { color: #999; } .card em { font-style: normal; color: var(--orange); font-weight: 700; } .card em.g { color: var(--green); }
  .step { display: flex; align-items: center; gap: 7px; } .step span { width: 11px; height: 11px; border-radius: 50%; background: var(--green); flex: none; }
  .map { height: 70px; border-radius: 9px; background: linear-gradient(135deg, #e7eee3, #d3e3cd); }
  .center { justify-items: center; text-align: center; } .av { width: 44px; height: 44px; border-radius: 50%; background: #f8dfce; color: #9a4c26; display: grid; place-items: center; font-weight: 800; }
  .line { width: 100%; text-align: left; padding: 7px 4px; border-bottom: 1px solid var(--line); color: #4b4640; }

  .foot { display: flex; align-items: center; justify-content: center; gap: 14px; margin-top: 46px; color: #6d675f; }

  @media (max-width: 1100px) { .row { grid-template-columns: repeat(4, minmax(0, 1fr)); } }
  @media (max-width: 700px) {
    .landing { padding: 16px 16px 48px; }
    .top { justify-content: center; text-align: center; }
    .features { justify-content: center; gap: 14px; }
    .row { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; }
    .item.wide { grid-column: 1 / -1; }
  }
  @media (prefers-reduced-motion: reduce) { .item { transition: none; } }
</style>
