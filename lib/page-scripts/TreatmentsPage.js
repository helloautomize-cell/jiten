import { site } from "@/lib/site-config";

/* Interactive behaviour for treatments.
   Ported from the HTML preview as-is. It runs once in the browser after the page renders.
   Refactor into React state and hooks when this page is next changed. */
export default function init() {

const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const WA=site.whatsapp;
const wa=t=>`https://wa.me/${WA}?text=${encodeURIComponent('Hello Dr. Chowdhry\'s clinic, I would like to ask about '+t+'.')}`;

/* text size */
const aN=$('#aN'),aB=$('#aB');
aN.addEventListener('click',()=>{document.body.classList.remove('big');aN.setAttribute('aria-pressed','true');aB.setAttribute('aria-pressed','false')});
aB.addEventListener('click',()=>{document.body.classList.add('big');aB.setAttribute('aria-pressed','true');aN.setAttribute('aria-pressed','false')});
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const prog=$('#prog'),hdr=$('#hdr');
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px',threshold:.08});
$$('.rv,.wipe').forEach(el=>io.observe(el));

requestAnimationFrame(()=>setTimeout(()=>$('#th').classList.add('go'),60));
$$('a.wa').forEach(a=>{a.href=wa(a.dataset.t);a.target='_blank';a.rel='noopener'});
const cards=$$('#hlist .hc'),groups=$$('.hgroup'),q=$('#hq'),none=$('#hnone');let F='all';
const apply=()=>{const v=q.value.trim().toLowerCase();let n=0;
 groups.forEach(g=>{let gn=0;g.querySelectorAll('.hc').forEach(c=>{const ok=(F==='all'||g.dataset.g===F)&&(!v||v.split(/\s+/).every(w=>c.dataset.k.includes(w)));c.hidden=!ok;if(ok){gn++;n++}});g.hidden=!gn});
 none.hidden=!!n};
$$('.hchips button').forEach(b=>b.addEventListener('click',()=>{$$('.hchips button').forEach(x=>x.classList.toggle('on',x===b));F=b.dataset.f;apply();
 const top=$('#hlist').getBoundingClientRect().top+scrollY-160;if(scrollY>top)scrollTo({top,behavior:reduce?'auto':'smooth'})}));
q.addEventListener('input',apply);
q.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();const c=cards.find(c=>!c.hidden);if(c)c.scrollIntoView({behavior:reduce?'auto':'smooth',block:'center'})}});
const lit=(s,on)=>$$(`[data-s="${s}"]`).forEach(el=>el.classList.toggle('lit',on));
$$('.bmap .hot').forEach(h=>{const s=h.dataset.s;['mouseenter','focus'].forEach(e=>h.addEventListener(e,()=>lit(s,true)));['mouseleave','blur'].forEach(e=>h.addEventListener(e,()=>lit(s,false)))});
const onScroll=()=>{const y=scrollY,h=document.documentElement.scrollHeight-innerHeight;prog.style.width=(y/h*100)+'%';hdr.classList.toggle('sc',y>10)};
addEventListener('scroll',()=>requestAnimationFrame(onScroll),{passive:true});onScroll();


}
