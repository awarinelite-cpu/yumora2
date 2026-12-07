<script lang="ts">
  import { Search, MapPin, Bell, ChevronDown, ArrowRight, Star, Clock3, Heart, ShoppingBag, Home, Compass, ClipboardList, UserRound, SlidersHorizontal, Plus, Menu, BadgeCheck, Bike } from 'lucide-svelte';
  import { onMount } from 'svelte';
  import { getCatalog } from '$lib/data/catalog';
  import { categories as demoCats, foodItems as demoFoods, vendors as demoVendors } from '$lib/data/demo';
  import { cart } from '$lib/stores/cart.svelte';
  import { authStore } from '$lib/stores/auth.svelte';
  import { location } from '$lib/stores/location.svelte';

  let categories = $state(demoCats);
  let foodItems = $state(demoFoods);
  let vendors = $state(demoVendors);
  onMount(async () => { const c = await getCatalog(); categories = c.categories; foodItems = c.foods; vendors = c.vendors; });

  let searchTerm = $state('');
  let selectedCategory = $state('All');
  let saved = $state<string[]>([]);
  let activeTab = $state('Home');

  const filteredFoods = $derived(foodItems.filter((food) => {
    const matchesCategory = selectedCategory === 'All' || food.category === selectedCategory;
    const query = searchTerm.trim().toLowerCase();
    const matchesSearch = !query || `${food.name} ${food.vendorName} ${food.category}`.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  }));

  const money = (amount: number) => `₦${amount.toLocaleString('en-NG')}`;
  function toggleSaved(id: string) {
    saved = saved.includes(id) ? saved.filter((item) => item !== id) : [...saved, id];
  }
</script>

<svelte:head>
  <title>Yumora — Good food. Good mood.</title>
  <meta name="description" content="Discover meals and food vendors around you with Yumora." />
</svelte:head>

<div class="app-shell">
  <header class="topbar">
    <a class="brand" href="/home" aria-label="Yumora home">
      <span class="brand-mark">y</span>
      <span>yumora<span class="brand-dot">.</span></span>
    </a>
    <div class="top-actions">
      <a class="icon-button notification" href="/notifications" aria-label="Notifications"><Bell size={19}/><i></i></a><a class="icon-button" href="/cart" aria-label="Your basket"><ShoppingBag size={19}/></a>
      <a class="avatar" href={authStore.user?'/profile':'/login'} aria-label={authStore.user?'Your profile':'Sign in'}>{authStore.initial}</a>
    </div>
  </header>

  <main>
    <section class="location-row">
      <div class="location-icon"><MapPin size={17}/></div>
      <a class="location-copy" href="/location" aria-label="Change delivery location"><span>Delivering to</span><strong>{location.short} <ChevronDown size={14}/></strong></a>
      <span class="open-pill"><i></i> Delivering now</span>
    </section>

    <section class="welcome">
      <p class="eyebrow">A little joy, served fresh</p>
      <h1>Good food.<br/><em>Good mood.</em></h1>
      <p class="welcome-sub">What are you craving today?</p>
    </section>

    <label class="search-box">
      <Search size={20}/>
      <input bind:value={searchTerm} placeholder="Search meals, restaurants, cuisines..." aria-label="Search meals and vendors"/>
      <button class="filter-button" aria-label="Filters"><SlidersHorizontal size={18}/></button>
    </label>

    <section class="promo">
      <div class="promo-copy">
        <span class="promo-tag">YOUR FIRST BITE</span>
        <h2>Something delicious<br/>is on the way.</h2>
        <p>Enjoy ₦1,500 off your first order.</p>
        <button class="promo-cta" onclick={() => selectedCategory = 'All'}>Explore meals <ArrowRight size={15}/></button>
      </div>
      <div class="promo-art">
        <img src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=700&q=90" alt="Freshly prepared pizza" />
        <span class="promo-sticker">YUM<br/>DEAL</span>
      </div>
      <div class="promo-dots"><b></b><i></i><i></i></div>
    </section>

    <section class="section">
      <div class="section-heading">
        <div><p class="eyebrow">Find your favourite</p><h2>Explore categories</h2></div>
        <button class="text-link" onclick={() => selectedCategory = 'All'}>See all <ArrowRight size={15}/></button>
      </div>
      <div class="category-list">
        {#each categories as category}
          <button class:active={selectedCategory === category.name} class="category" onclick={() => selectedCategory = selectedCategory === category.name ? 'All' : category.name}>
            <span class="category-emoji">{category.emoji}</span>
            <span>{category.name}</span>
          </button>
        {/each}
      </div>
    </section>

    <section class="section food-section">
      <div class="section-heading">
        <div><p class="eyebrow">Made for your cravings</p><h2>{selectedCategory === 'All' ? 'Popular near you' : selectedCategory}</h2></div>
        <button class="text-link" onclick={() => selectedCategory = 'All'}>View all <ArrowRight size={15}/></button>
      </div>
      {#if filteredFoods.length}
        <div class="food-grid">
          {#each filteredFoods as food}
            <article class="food-card">
              <div class="food-image-wrap">
                <img src={food.image} alt={food.name} class="food-image"/>
                {#if food.badge}<span class="food-badge">{food.badge}</span>{/if}
                <button class:saved={saved.includes(food.id)} class="save-button" aria-label="Save {food.name}" onclick={() => toggleSaved(food.id)}><Heart size={17} fill={saved.includes(food.id) ? 'currentColor' : 'none'}/></button>
              </div>
              <div class="food-info">
                <div class="food-title-row"><h3>{food.name}</h3><span class="rating"><Star size={13} fill="currentColor"/>{food.rating}</span></div>
                <p>{food.vendorName}</p>
                <div class="food-meta"><strong>{money(food.price)}</strong><span><Clock3 size={13}/>{food.prepMinutes} min</span></div>
                <button class="add-button" aria-label="Add {food.name} to basket" onclick={() => cart.add({ id: food.id, name: food.name, price: food.price, image: food.image, vendorName: food.vendorName })}><Plus size={17}/></button>
              </div>
            </article>
          {/each}
        </div>
      {:else}
        <div class="empty-state"><span>🍽️</span><strong>No meals found just yet</strong><p>Try another search or explore all our delicious picks.</p><button onclick={() => { searchTerm = ''; selectedCategory = 'All'; }}>Show all meals</button></div>
      {/if}
    </section>

    <section class="section vendors-section">
      <div class="section-heading">
        <div><p class="eyebrow">Good people, great food</p><h2>Loved by foodies</h2></div>
        <button class="text-link">All vendors <ArrowRight size={15}/></button>
      </div>
      <div class="vendor-list">
        {#each vendors as vendor}
          <article class="vendor-card">
            <img src={vendor.image} alt={vendor.name}/>
            <div class="vendor-details">
              <div class="vendor-name">{vendor.name} {#if vendor.verified}<BadgeCheck size={15} class="verified"/>{/if}</div>
              <span>{vendor.kind} · {vendor.deliveryMinutes}</span>
              <div class="vendor-bottom"><span class="rating"><Star size={13} fill="currentColor"/>{vendor.rating}</span><span class="delivery-fee">{money(vendor.deliveryFee)} delivery</span></div>
            </div>
            <ArrowRight size={17} class="vendor-arrow"/>
          </article>
        {/each}
      </div>
    </section>

    <section class="become-vendor">
      <div class="vendor-icon"><Bike size={22}/></div>
      <div><strong>Have a food business?</strong><p>Bring your flavour to Yumora.</p></div>
      <a href="/vendor/register" aria-label="Learn about selling on Yumora"><ArrowRight size={19}/></a>
    </section>
  </main>

  <nav class="bottom-nav" aria-label="Main navigation">
    {#each [{name:'Home',icon:Home,href:'/home'},{name:'Explore',icon:Compass,href:'/explore'},{name:'Orders',icon:ClipboardList,href:'/orders'},{name:'Saved',icon:Heart,href:'/saved'},{name:'Profile',icon:UserRound,href:'/profile'}] as tab}
      <a class:current={tab.name === 'Home'} href={tab.href}>
        <span class="nav-icon"><tab.icon size={20}/>{#if tab.name === 'Orders' && cart.count}<i>{cart.count}</i>{/if}</span>
        <small>{tab.name}</small>
      </a>
    {/each}
  </nav>
</div>
