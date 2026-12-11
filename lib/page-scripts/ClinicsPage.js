import { site } from "@/lib/site-config";

/* Interactive behaviour for clinics.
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

const CL=[{"id": "bhandup", "area": "Bhandup West", "name": "Ruby Hospital", "st": 3, "hrs": {"1": [16, 18], "2": [16, 18], "3": [16, 18], "4": [16, 18], "5": [16, 18]}}, {"id": "mulund", "area": "Mulund West", "name": "Sigma Hospital", "st": 1, "hrs": {"1": [12, 14], "2": [12, 14], "3": [12, 14], "4": [12, 14], "5": [12, 14]}}, {"id": "ghatkopar", "area": "Ghatkopar", "name": "Healing Touch clinic", "st": 6, "hrs": {"2": [18, 20], "3": [18, 20], "4": [18, 20], "5": [18, 20]}}];
const ST=["Thane", "Mulund", "Nahur", "Bhandup", "Kanjurmarg", "Vikhroli", "Ghatkopar"],FROM=[["Thane", 0, ""], ["Mulund", 1, ""], ["Airoli", 1, "by road over the Airoli bridge"], ["Nahur", 2, ""], ["Bhandup", 3, ""], ["Powai", 4, "by road via JVLR"], ["Kanjurmarg", 4, ""], ["Vikhroli", 5, ""], ["Ghatkopar", 6, ""], ["Chembur", 7, "by road or the monorail and metro"], ["Kurla", 7, "two stops south of Ghatkopar"], ["Kalyan or Dombivli", -1, "change nothing, stay on the Central line"]];
const D=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
const ist=()=>{const n=new Date(new Date().toLocaleString('en-US',{timeZone:'Asia/Kolkata'}));return{d:n.getDay(),h:n.getHours()+n.getMinutes()/60}};
const fmt=x=>{const h=Math.floor(x);return (h>12?h-12:h)+(h>=12?' pm':' am')};
function status(c){const t=ist();const today=c.hrs[t.d];if(today&&t.h>=today[0]&&t.h<today[1])return{on:1,txt:'Open now, until '+fmt(today[1])};
 if(today&&t.h<today[0])return{on:0,txt:'Opens today at '+fmt(today[0])};
 for(let k=1;k<8;k++){const d=(t.d+k)%7,h=c.hrs[d];if(h)return{on:0,txt:'Opens '+(k===1?'tomorrow':D[d])+' at '+fmt(h[0])}}return{on:0,txt:'Closed'}}
function paint(){CL.forEach(c=>{const s=status(c);$$(`[data-live="${c.id}"]`).forEach(el=>{el.classList.toggle('on',!!s.on);el.querySelector('em').textContent=s.txt})});
 const t=ist();$$('.wk li').forEach(li=>li.classList.toggle('today',+li.dataset.d===t.d));$$('.grow').forEach(g=>g.classList.toggle('today',+g.dataset.d===t.d));
 const gn=$('#gnow'),row=$(`.grow[data-d="${t.d}"]`);if(t.h>=9&&t.h<=21&&row){const tr=row.querySelector('.gtrack'),gr=$('.gantt').getBoundingClientRect(),r=tr.getBoundingClientRect();gn.hidden=false;gn.style.left=(r.left-gr.left+(t.h-9)/12*r.width)+'px'}else gn.hidden=true}
paint();setInterval(paint,60000);addEventListener('resize',paint);
const gIO=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');gIO.unobserve(e.target)}}),{threshold:.3});gIO.observe($('.gantt'));
/* tabs */
const tabs=$$('.ctabs button'),ind=$('.ctind');
const moveInd=b=>{ind.style.left=b.offsetLeft+'px';ind.style.width=b.offsetWidth+'px'};
function pick(id,scroll){tabs.forEach(b=>{const on=b.dataset.c===id;b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1;if(on)moveInd(b)});
 $$('.cpanel').forEach(p=>{const on=p.dataset.c===id;if(on&&p.hidden){p.hidden=false;p.querySelectorAll('.ck').forEach(c=>{c.style.animation='none';c.offsetHeight;c.style.animation=''})}else if(!on)p.hidden=true});
 $$('.rmap .pin').forEach(p=>p.classList.toggle('sel',p.dataset.c===id));
 if(scroll)$('#clinics').scrollIntoView({behavior:reduce?'auto':'smooth'})}
tabs.forEach((b,i)=>{b.addEventListener('click',()=>pick(b.dataset.c));b.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){const n=tabs[(i+(e.key==='ArrowRight'?1:tabs.length-1))%tabs.length];n.focus();pick(n.dataset.c)}})});
$$('.rmap .pin,.hst').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();pick(a.dataset.c,true)}));
requestAnimationFrame(()=>moveInd(tabs[0]));addEventListener('resize',()=>moveInd(tabs.find(b=>b.getAttribute('aria-selected')==='true')));
$$('.cp').forEach(b=>b.addEventListener('click',()=>{navigator.clipboard&&navigator.clipboard.writeText(b.dataset.a).then(()=>{b.textContent='Copied';setTimeout(()=>b.textContent='Copy address',1600)})}));
/* coming from */
function mini(from,to){const y=i=>14+i*24;let s='<svg viewBox="0 0 80 200" aria-hidden="true"><path d="M40 6V190" stroke="#F4F1E6" stroke-opacity=".25" stroke-width="4" stroke-linecap="round"/>';
 if(from>=0&&from<=6){const a=Math.min(from,to),b=Math.max(from,to);s+=`<path d="M40 ${y(a)}V${y(b)}" stroke="#C8DD4F" stroke-width="5" stroke-linecap="round"/>`}
 ST.forEach((n,i)=>{const c=CL.find(c=>c.st===i);s+=`<circle cx="40" cy="${y(i)}" r="${c?7:4}" fill="${i===to?'#C8DD4F':c?'#F4F1E6':'#0F3B35'}" stroke="#F4F1E6" stroke-width="2"/>`});
 if(from>=0&&from<=6)s+=`<circle cx="40" cy="${y(from)}" r="10" fill="none" stroke="#fff" stroke-width="2"/><text x="56" y="${y(from)+4}" fill="#fff" font-size="9" font-family="IBM Plex Mono">YOU</text>`;
 return s+'</svg>'}
$$('.fchips button').forEach(b=>b.addEventListener('click',()=>{$$('.fchips button').forEach(x=>x.classList.toggle('on',x===b));
 const [n,s,note]=FROM[+b.dataset.i];const pos=s<0?0:s>6?6:s;const sorted=[...CL].sort((a,c)=>Math.abs(a.st-pos)-Math.abs(c.st-pos));const best=sorted[0],nxt=sorted[1];
 const stops=Math.abs(best.st-pos);const how=s<0||s>6?note:(stops===0?'It is in your own area.':stops+' stop'+(stops>1?'s':'')+' on the Central line'+(note?', or '+note:'')+'.');
 const st=status(best);
 $('#fmini').innerHTML=mini(s>=0&&s<=6?s:-1,best.st);
 $('#ftxt').innerHTML=`<small>Closest to ${esc(n)}</small><h3>${esc(best.area)}</h3><p>${esc(best.name)}. ${esc(how)}</p><span class="live ${st.on?'on':''}"><i></i><em>${esc(st.txt)}</em></span><p class="alt2">Also within reach: ${esc(nxt.area)}, ${Math.abs(nxt.st-pos)} stop${Math.abs(nxt.st-pos)===1?'':'s'} away.</p><a class="btn bl" href="#c-${best.id}" data-go="${best.id}">See this clinic</a>`;
 $('#ftxt [data-go]').addEventListener('click',e=>{e.preventDefault();pick(best.id,true)})}));
/* carousel */
const car=$('#car'),bar=$('#cbar');const step=()=>car.querySelector('.sl').offsetWidth+18;
$('.cnext').addEventListener('click',()=>car.scrollBy({left:step(),behavior:'smooth'}));$('.cprev').addEventListener('click',()=>car.scrollBy({left:-step(),behavior:'smooth'}));
car.addEventListener('scroll',()=>{const m=car.scrollWidth-car.clientWidth;const f=car.clientWidth/car.scrollWidth;bar.style.width=(f*100)+'%';bar.style.transform=`translateX(${m?car.scrollLeft/m*(1/f-1)*100:0}%)`},{passive:true});car.dispatchEvent(new Event('scroll'));
let dx=null,sl0=0;car.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')return;dx=e.clientX;sl0=car.scrollLeft;car.classList.add('drag')});
addEventListener('pointermove',e=>{if(dx!==null)car.scrollLeft=sl0-(e.clientX-dx)});addEventListener('pointerup',()=>{if(dx!==null){dx=null;car.classList.remove('drag')}});
car.addEventListener('keydown',e=>{if(e.key==='ArrowRight')car.scrollBy({left:step(),behavior:'smooth'});if(e.key==='ArrowLeft')car.scrollBy({left:-step(),behavior:'smooth'})});

const onScroll=()=>{const y=scrollY,h=document.documentElement.scrollHeight-innerHeight;prog.style.width=(y/h*100)+'%';hdr.classList.toggle('sc',y>10);if(window.__onScroll)window.__onScroll(y)};
addEventListener('scroll',()=>requestAnimationFrame(onScroll),{passive:true});addEventListener('resize',onScroll);onScroll();

}
