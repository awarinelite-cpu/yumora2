<script lang="ts">
  let { label = 'Or continue with', busy = false, onGoogle }: { label?: string; busy?: boolean; onGoogle: () => void } = $props();
</script>
<div class="or"><span>{label}</span></div>
<div class="social">
  <button type="button" aria-label="Continue with Google" disabled={busy} onclick={onGoogle}>
    <svg width="22" height="22" viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.500c3.500 0 6.600 1.200 9.100 3.600l6.800-6.800C35.800 2.400 30.300 0 24 0 14.600 0 6.500 5.400 2.600 13.200l7.900 6.100C12.400 13.600 17.700 9.500 24 9.500z"/><path fill="#4285F4" d="M46.500 24.500c0-1.600-.1-3.100-.4-4.500H24v9h12.700c-.6 3-2.300 5.500-4.800 7.200l7.500 5.800c4.400-4.100 7.100-10.100 7.100-17.500z"/><path fill="#FBBC05" d="M10.500 28.700c-.5-1.400-.8-3-.8-4.700s.3-3.200.8-4.700l-7.900-6.100C.9 16.400 0 20.100 0 24s.9 7.600 2.600 10.800l7.900-6.100z"/><path fill="#34A853" d="M24 48c6.500 0 11.900-2.100 15.900-5.800l-7.500-5.800c-2.100 1.400-4.800 2.300-8.400 2.300-6.300 0-11.600-4.100-13.500-9.800l-7.900 6.100C6.500 42.600 14.600 48 24 48z"/></svg>
  </button>
  <button type="button" aria-label="Apple sign-in coming soon" disabled title="Coming soon">
    <svg width="22" height="22" viewBox="0 0 384 512" aria-hidden="true"><path fill="#111" d="M318.700 268.700c-.2-36.700 16.400-64.400 50-84.800-18.800-26.900-47.200-41.700-84.700-44.600-35.500-2.800-74.300 20.700-88.500 20.700-15 0-49.400-19.700-76.400-19.700C63.300 141.200 4 184.800 4 273.500c0 26.200 4.800 53.300 14.400 81.200 12.800 36.700 59 126.700 107.200 125.200 25.200-.6 43-17.900 75.800-17.900 31.800 0 48.300 17.900 76.400 17.900 48.600-.7 90.400-82.500 102.600-119.300-65.200-30.700-61.700-90-61.700-91.900zm-56.600-164.200c27.300-32.400 24.800-61.900 24-72.500-24.100 1.400-52 16.400-67.900 34.900-17.500 19.800-27.800 44.300-25.600 71.900 26.100 2 49.900-11.400 69.500-34.300z"/></svg>
  </button>
</div>
<style>
  .or{display:flex;align-items:center;gap:12px;margin:20px 0 14px;color:#8d867f;font-size:12px}.or:before,.or:after{content:'';flex:1;height:1px;background:var(--line)}
  .social{display:flex;justify-content:center;gap:16px}.social button{width:52px;height:52px;border-radius:50%;border:1px solid var(--line);background:#fff;display:grid;place-items:center}.social button:disabled{opacity:.45;cursor:not-allowed}
</style>
