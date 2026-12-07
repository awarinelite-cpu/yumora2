<script lang="ts">
  import { Mail, Lock, Eye, EyeOff } from 'lucide-svelte';
  import { goto } from '$app/navigation';
  import { page } from '$app/state';
  import Logo from '$lib/components/Logo.svelte';
  import SocialButtons from '$lib/components/SocialButtons.svelte';
  import { authStore, authMessage } from '$lib/stores/auth.svelte';
  let email = $state(''); let password = $state(''); let show = $state(false);
  let notice = $state(''); let ok = $state(false); let busy = $state(false);
  const next = () => { const n = page.url.searchParams.get('next') || '/home'; return n.startsWith('/') && !n.startsWith('//') ? n : '/home'; };
  async function run(fn: () => Promise<void>) {
    notice = ''; ok = false; busy = true;
    try { await fn(); goto(next()); } catch (e) { notice = authMessage(e); }
    busy = false;
  }
  const submit = () => run(() => authStore.signIn(email.trim(), password));
  async function forgot() {
    notice = ''; ok = false;
    if (!email.trim()) { notice = authMessage({ code: 'auth/missing-email' }); return; }
    try { await authStore.resetPassword(email.trim()); ok = true; notice = 'Password reset link sent. Check your email.'; }
    catch (e) { notice = authMessage(e); }
  }
</script>
<svelte:head><title>Sign in · Yumora</title></svelte:head>
<main>
  <div class="logo"><Logo size={64} stacked /></div>
  <h1>Welcome Back!</h1>
  <p class="sub">Sign in to continue</p>
  <label class="sr" for="email">Email address</label>
  <div class="field"><Mail size={18}/><input id="email" type="email" autocomplete="email" placeholder="Email address" bind:value={email}/></div>
  <label class="sr" for="password">Password</label>
  <div class="field"><Lock size={18}/><input id="password" type={show ? 'text' : 'password'} autocomplete="current-password" placeholder="Password" bind:value={password} onkeydown={(e) => e.key === 'Enter' && submit()}/>
    <button type="button" class="eye" aria-label={show ? 'Hide password' : 'Show password'} onclick={() => (show = !show)}>{#if show}<EyeOff size={18}/>{:else}<Eye size={18}/>{/if}</button></div>
  <button type="button" class="forgot" onclick={forgot}>Forgot Password?</button>
  <button class="primary" disabled={busy || !email || !password} onclick={submit}>{busy ? 'Please wait…' : 'Sign In'}</button>
  {#if notice}<p class="notice" class:ok role="alert">{notice}</p>{/if}
  <SocialButtons {busy} onGoogle={() => run(() => authStore.google())} />
  <div class="switch"><span>Don’t have an account?</span><a class="signup" href="/register{page.url.search}">Create an account</a></div>
</main>
<style>
  main{min-height:100vh;max-width:440px;margin:0 auto;padding:44px 26px 30px;background:#fffdf9;display:flex;flex-direction:column}
  .logo{display:flex;justify-content:center;margin-bottom:22px}h1{font:800 25px Manrope;text-align:center;margin:0}.sub{text-align:center;color:var(--muted);font-size:13px;margin:6px 0 26px}
  .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
  .field{display:flex;align-items:center;gap:10px;border:1px solid var(--line);background:#fff;border-radius:12px;padding:0 14px;height:50px;color:#9a928a;margin-bottom:12px}.field:focus-within{border-color:var(--orange)}
  .field input{border:0;outline:0;flex:1;min-width:0;font-size:14px;background:none;color:#252525}.eye{border:0;background:none;color:#8a8a8a;display:grid}
  .forgot{align-self:flex-end;border:0;background:none;color:var(--orange);font-size:12px;font-weight:700;margin:2px 0 14px}
  .primary{border:0;border-radius:13px;background:var(--orange);color:#fff;padding:15px;font:800 15px Manrope}.primary:disabled{opacity:.55}
  .notice{background:#fff0e8;color:#9b4a1e;padding:10px 12px;border-radius:10px;font-size:12px;margin:12px 0 0}.notice.ok{background:#eaf4ec;color:var(--green)}
  .switch{display:grid;gap:10px;text-align:center;font-size:13px;color:#605a54;margin:26px 0 0}.signup{display:block;border:2px solid var(--orange);border-radius:13px;padding:13px;color:var(--orange);font:800 14px Manrope}
</style>
