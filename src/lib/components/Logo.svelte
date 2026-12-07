<script lang="ts">
  let { size = 56, wordmark = true, stacked = false, tagline = false }: { size?: number; wordmark?: boolean; stacked?: boolean; tagline?: boolean } = $props();
</script>
<div class="logo" class:stacked aria-label="Yumora">
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
    <path d="M18 40c-6.5-1-11-6-11-12 0-6.4 5.2-11.5 11.6-11.5 1.3 0 2.5.2 3.6.6C23.700 11.100 27.600 8 32.500 8c4.600 0 8.600 2.900 10.200 7.100.9-.4 1.900-.6 3-.6C52.200 14.500 57 19.300 57 25.200c0 6.300-4.800 11.500-11 12.200" stroke="#f47b38" stroke-width="4.200" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M17 38.500V52a3 3 0 0 0 3 3h25a3 3 0 0 0 3-3V38.500" stroke="#f47b38" stroke-width="4.200" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M24 38.500c0 4.700 3.800 8.500 8.500 8.500s8.500-3.800 8.500-8.500" stroke="#f47b38" stroke-width="4.200" stroke-linecap="round"/>
    <path d="M28 41.500l3.200 3.200 5.600-6.200" stroke="#f47b38" stroke-width="3.200" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>
  {#if wordmark}
    <div class="text">
      <span class="word" style="font-size:{size * 0.82}px"><span class="yum">Yum</span><span class="ora">ora</span></span>
      {#if tagline}<span class="tag">Good food. Good mood. Every day.</span>{/if}
    </div>
  {/if}
</div>
<style>
  .logo{display:inline-flex;align-items:center;gap:10px}.logo.stacked{flex-direction:column;text-align:center}.text{display:grid;gap:2px}
  .word{font-family:Manrope,sans-serif;font-weight:800;letter-spacing:-.04em;line-height:1}.yum{color:var(--green)}.ora{color:var(--orange)}
  .tag{font-size:12px;color:#4d4a45;font-weight:500}
</style>
