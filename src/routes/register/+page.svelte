<script lang="ts">
  import { User, Mail, Phone, Lock, Eye, EyeOff } from 'lucide-svelte';
  import { goto } from '$app/navigation';
  import { page } from '$app/state';
  import Logo from '$lib/components/Logo.svelte';
  import SocialButtons from '$lib/components/SocialButtons.svelte';
  import { authStore, authMessage } from '$lib/stores/auth.svelte';
  let name = $state(''); let email = $state(''); let phone = $state(''); let password = $state(''); let confirm = $state('');
  let show = $state(false); let notice = $state(''); let busy = $state(false);
  const next = () => { const n = page.url.searchParams.get('next') || '/home'; return n.startsWith('/') && !n.startsWith('//') ? n : '/home'; };
  const ready = $derived(!!name.trim() && !!email.trim() && !!password && !!confirm);
  async function run(fn: () => Promise<void>) {
    busy = true; notice = '';
    try { await fn(); goto(next()); } catch (e) { notice = authMessage(e); }
    busy = false;
  }
  function submit() {
    if (password.length < 6) { notice = authMessage({ code: 'auth/weak-password' }); return; }
    if (password !== confirm) { notice = 'Passwords do not match.'; return; }
    return run(() => authStore.signUp(email.trim(), password, name.trim(), phone.trim()));
  }
</script>
<svelte:head><title>Create account · Yumora</title></svelte:head>
<main>
  <div class="logo"><Logo size={56} stacked /></div>
  <h1>Create Account</h1>
  <p class="sub">Join the Yumora family</p>
  <label class="sr" for="name">Full name</label>
  <div class="field"><User size={18}/><input id="name" autocomplete="name" placeholder="Full name" bind:value={name}/></div>
  <label class="sr" for="email">Email address</label>
  <div class="field"><Mail size={18}/><input id="email" type="email" autocomplete="email" placeholder="Email address" bind:value={email}/></div>
  <label class="sr" for="phone">Phone number</label>
  <div class="field"><Phone size={18}/><input id="phone" type="tel" autocomplete="tel" placeholder="Phone number (optional)" bind:value={phone}/></div>
  <label class="sr" for="password">Password</label>
  <div class="field"><Lock size={18}/><input id="password" type={show ? 'text' : 'password'} autocomplete="new-password" placeholder="Password" bind:value={password}/>
    <button type="button" class="eye" aria-label={show ? 'Hide password' : 'Show password'} onclick={() => (show = !show)}>{#if show}<EyeOff size={18}/>{:else}<Eye size={18}/>{/if}</button></div>
  <label class="sr" for="confirm">Confirm password</label>
  <div class="field"><Lock size={18}/><input id="confirm" type={show ? 'text' : 'password'} autocomplete="new-password" placeholder="Confirm password" bind:value={confirm} onkeydown={(e) => e.key === 'Enter' && submit()}/></div>
  <button class="primary" disabled={busy || !ready} onclick={submit}>{busy ? 'Please wait…' : 'Sign Up'}</button>
  {#if notice}<p class="notice" role="alert">{notice}</p>{/if}
  <SocialButtons label="Or sign up with" {busy} onGoogle={() => run(() => authStore.google())} />
  <p class="switch">Already have an account? <a href="/login{page.url.search}">Sign In</a></p>
</main>
<style>
  main{min-height:100vh;max-width:440px;margin:0 auto;padding:34px 26px 30px;background:#fffdf9;display:flex;flex-direction:column}
  .logo{display:flex;justify-content:center;margin-bottom:14px}h1{font:800 24px Manrope;text-align:center;margin:0}.sub{text-align:center;color:var(--muted);font-size:13px;margin:6px 0 22px}
  .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
  .field{display:flex;align-items:center;gap:10px;border:1px solid var(--line);background:#fff;border-radius:12px;padding:0 14px;height:48px;color:#9a928a;margin-bottom:11px}.field:focus-within{border-color:var(--orange)}
  .field input{border:0;outline:0;flex:1;min-width:0;font-size:14px;background:none;color:#252525}.eye{border:0;background:none;color:#8a8a8a;display:grid}
  .primary{margin-top:8px;border:0;border-radius:13px;background:var(--orange);color:#fff;padding:15px;font:800 15px Manrope}.primary:disabled{opacity:.55}
  .notice{background:#fff0e8;color:#9b4a1e;padding:10px 12px;border-radius:10px;font-size:12px;margin:12px 0 0}
  .switch{text-align:center;font-size:13px;color:#605a54;margin:auto 0 0;padding-top:22px}.switch a{color:var(--orange);font-weight:800}
</style>
