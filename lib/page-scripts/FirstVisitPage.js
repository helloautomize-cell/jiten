import { site } from "@/lib/site-config";

/* Interactive behaviour for first-visit.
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
requestAnimationFrame(()=>setTimeout(()=>{const t=$('#th');if(t)t.classList.add('go')},60));
$$('a.wa').forEach(a=>{a.href=wa(a.dataset.t);a.target='_blank';a.rel='noopener'});

const SM=[[0, "Arrive and register"], [5, "A short wait"], [10, "Your story, in your words"], [20, "A gentle examination"], [30, "What it is, and what next"], [40, "Home with a clear plan"]];
/* clock steps */
const vs=$$('.vs'),arc=$('.clk .arc'),hand=$('.clk .hand'),cmin=$('#cmin'),cap=$('#ccap');
function setStep(i){vs.forEach((v,k)=>v.classList.toggle('on',k===i));const m=SM[i][0];arc.setAttribute('stroke-dasharray',m+' 60');hand.style.transform=`rotate(${m*6}deg)`;cmin.textContent=m+' min';cap.textContent=SM[i][1];$$('.clk .cm').forEach((c,k)=>c.classList.toggle('on',k<=i))}
const sio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)setStep(+e.target.dataset.i)}),{rootMargin:'-45% 0px -45% 0px'});vs.forEach(v=>sio.observe(v));setStep(0);
/* packing */
const pks=$$('.pk'),ring=$('#ringp'),rn=$('#ringn');
pks.forEach(b=>b.addEventListener('click',()=>{b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');const n=pks.filter(x=>x.getAttribute('aria-pressed')==='true').length;rn.textContent=n;ring.setAttribute('stroke-dasharray',(n/pks.length*100)+' 100');const r=$('.ring');r.classList.toggle('done',n===pks.length);r.querySelector('span').textContent=n===pks.length?'All packed':`of ${pks.length} packed`}));
/* exam tabs */
const etb=$$('.etabs button');
etb.forEach(b=>b.addEventListener('click',()=>{const e=b.dataset.e;etb.forEach(x=>x.setAttribute('aria-selected',x===b));$$('.ef').forEach(g=>g.style.opacity=g.dataset.e===e?1:0);$$('.es').forEach(o=>{o.hidden=o.dataset.e!==e;if(!o.hidden)o.querySelectorAll('li').forEach((li,k)=>{li.style.setProperty('--k',k);li.style.animation='none';li.offsetHeight;li.style.animation=''})})}));
$$('.es li').forEach((li,k)=>li.style.setProperty('--k',k%6));
/* questions */
const ql=$('#qlist'),qn=$('#qn');let Q=[];
const draw=()=>{ql.innerHTML=Q.length?Q.map((q,i)=>`<li${i===Q.length-1?' class="new"':''}>${esc(q)}</li>`).join(''):'<li class="qe">Your questions will appear here.</li>';qn.textContent=Q.length};
$$('.qc').forEach(b=>b.addEventListener('click',()=>{const q=b.textContent,on=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',on);Q=on?[...Q,q]:Q.filter(x=>x!==q);draw()}));
const addQ=()=>{const v=$('#qin').value.trim();if(v){Q.push(v);$('#qin').value='';draw()}};$('#qbtn').addEventListener('click',addQ);$('#qin').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();addQ()}});
$('#qcopy').addEventListener('click',e=>{const t=Q.map((q,i)=>(i+1)+'. '+q).join('\n');if(navigator.clipboard&&t)navigator.clipboard.writeText(t).then(()=>{e.target.textContent='Copied';setTimeout(()=>e.target.textContent='Copy list',1500)})});
$('#qprint').addEventListener('click',()=>print());
/* myth deck */
const mc=$$('.mc');let mi=0;
function deck(){mc.forEach((c,k)=>{const d=(k-mi+mc.length)%mc.length;c.style.zIndex=mc.length-d;c.style.opacity=d>2?0:1;c.style.transform=d===0?'none':`translate(${d*18}px,${d*-14}px) rotate(${d*2.5}deg) scale(${1-d*.04})`;c.setAttribute('aria-hidden',d!==0)});$('#mcount').textContent=(mi+1)+' / '+mc.length}
$('#mnext').addEventListener('click',()=>{mi=(mi+1)%mc.length;deck()});$('#mprev').addEventListener('click',()=>{mi=(mi-1+mc.length)%mc.length;deck()});
mc.forEach(c=>c.addEventListener('click',()=>{mi=(mi+1)%mc.length;deck()}));deck();

const onScroll=()=>{const y=scrollY,h=document.documentElement.scrollHeight-innerHeight;prog.style.width=(y/h*100)+'%';hdr.classList.toggle('sc',y>10);if(window.__onScroll)window.__onScroll(y)};
addEventListener('scroll',()=>requestAnimationFrame(onScroll),{passive:true});addEventListener('resize',onScroll);onScroll();

}
