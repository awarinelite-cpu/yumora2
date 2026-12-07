<script lang="ts">
 import PageShell from '$lib/components/PageShell.svelte'; import {onMount} from 'svelte'; import {goto} from '$app/navigation';
 import {collection,getDocs,query,where} from 'firebase/firestore'; import {db} from '$lib/firebase/client'; import {authStore} from '$lib/stores/auth.svelte'; import {money} from '$lib/stores/cart.svelte';
 interface Row{id:string;total:number;status:string;count:number;when:string}
 let rows=$state<Row[]>([]); let tab=$state<'Active'|'History'>('Active'); const shown=$derived(rows.filter(r=>(r.status==='delivered'||r.status==='cancelled')===(tab==='History'))); let loading=$state(true); let error=$state('');
 const label:Record<string,string>={pending:'Awaiting confirmation',confirmed:'Confirmed',preparing:'Preparing',on_the_way:'On the way',delivered:'Delivered',cancelled:'Cancelled'};
 async function load(){
  const u=authStore.user; if(!u){goto('/login?next=/orders');return;}
  try{
   const snap=await getDocs(query(collection(db,'orders'),where('customerId','==',u.uid)));
   rows=snap.docs.map(d=>{const x=d.data();const t=x.createdAt?.toDate?.();return{id:d.id,total:x.total||0,status:x.status||'pending',count:(x.items||[]).reduce((s:number,i:{qty:number})=>s+i.qty,0),when:t?t.toLocaleString('en-NG',{dateStyle:'medium',timeStyle:'short'}):'',t:t?.getTime?.()||0} as Row&{t:number};}).sort((a:any,b:any)=>b.t-a.t);
  }catch{error='Could not load your orders.';}
  loading=false;
 }
 onMount(()=>{const t=setInterval(()=>{if(authStore.ready){clearInterval(t);load();}},100);return()=>clearInterval(t);});
</script>
<PageShell title="Your orders" active="Orders"><div class="eyebrow">ORDER HISTORY</div><h1>Your orders</h1><div class="tabs" role="tablist">{#each (['Active','History'] as const) as t}<button role="tab" aria-selected={tab===t} class:on={tab===t} onclick={()=>tab=t}>{t}</button>{/each}</div>
{#if loading}<p class="muted">Loading…</p>{:else if error}<p class="muted" role="alert">{error}</p>{:else if shown.length===0}<div class="empty"><span>🧾</span><strong>{tab==='Active'?'No active orders':'No past orders yet'}</strong><p>Your orders will show up here.</p><a class="go" href="/explore">Explore meals</a></div>{:else}<div class="list">{#each shown as r}<a class="row" href="/orders/{r.id}"><div><strong>Order #{r.id.slice(0,6).toUpperCase()}</strong><small>{r.count} item{r.count===1?'':'s'} · {r.when}</small></div><div class="right"><b>{money(r.total)}</b><span>{label[r.status]||r.status}</span></div></a>{/each}</div>{/if}</PageShell>
<style>.tabs{display:flex;margin-bottom:16px;border-bottom:1px solid var(--line)}.tabs button{flex:1;border:0;background:none;padding:11px 0;font:700 13px Manrope;color:var(--muted);border-bottom:2px solid transparent}.tabs button.on{color:var(--orange);border-color:var(--orange)}h1{font:800 29px Manrope;margin:4px 0 18px}.muted{color:var(--muted);font-size:12px}.list{display:grid;gap:10px}.row{display:flex;justify-content:space-between;align-items:center;padding:15px;background:#fff;border:1px solid var(--line);border-radius:14px;color:inherit}.row strong{display:block;font:800 13px Manrope}.row small{font-size:10px;color:var(--muted)}.right{text-align:right}.right b{display:block;color:var(--green);font-size:13px}.right span{font-size:10px;color:var(--orange);font-weight:700}.empty{display:grid;justify-items:center;gap:8px;padding:50px 10px;text-align:center}.empty span{font-size:46px}.empty p{color:var(--muted);font-size:12px;margin:0}.go{margin-top:8px;padding:11px 16px;background:var(--orange);color:#fff;border-radius:10px;font-size:12px;font-weight:800}</style>
