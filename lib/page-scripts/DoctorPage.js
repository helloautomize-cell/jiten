import { site } from "@/lib/site-config";

/* Interactive behaviour for doctor.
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
/* hero */
requestAnimationFrame(()=>setTimeout(()=>$('#dh').classList.add('go'),60));
const cio=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;cio.unobserve(e.target);const b=e.target,to=+b.dataset.to,fr=+(b.dataset.from||0);if(reduce){b.textContent=to;return}const t0=performance.now(),d=1600;const f=t=>{const k=Math.min(1,(t-t0)/d),v=Math.round(fr+(to-fr)*(1-Math.pow(1-k,3)));b.textContent=v;if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)}),{threshold:.6});
$$('.nums b').forEach(b=>{b.textContent=b.dataset.from||0;cio.observe(b)});

/* pinned horizontal path */
const p2=$('#path'),track=$('#track'),chs=$$('.ch'),yr=$('#yr'),bars=$$('#pbar b');
const pinned=()=>matchMedia('(min-width:901px)').matches;
const chIO=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('in')}),{threshold:.35});
chs.forEach(c=>chIO.observe(c));
const onPath=()=>{if(!pinned()){track.style.transform='';return}
 const r=p2.getBoundingClientRect(),tot=p2.offsetHeight-innerHeight,p=Math.max(0,Math.min(1,-r.top/tot));
 const max=track.scrollWidth-innerWidth;track.style.transform=`translate3d(${-p*max}px,0,0)`;
 const f=p*(chs.length-1),a=Math.round(f);if(yr.textContent!==chs[a].dataset.y)yr.textContent=chs[a].dataset.y;
 bars.forEach((b,i)=>b.style.setProperty('--s',Math.max(0,Math.min(1,f-i+1))));
 chs.forEach((c,i)=>{if(i<=a+1&&r.top<innerHeight*.5)c.classList.add('in')})};

/* fellowships */
$$('#fel button').forEach(b=>b.addEventListener('click',()=>b.classList.toggle('on')));

/* orbit */
const OB=[
 {k:'Laser proctology',ic:'i-piles',h:'Laser <em>proctology</em>',l:[['Laser haemorrhoidoplasty','Piles'],['Laser treatment','Fissure'],['Laser tract closure','Fistula'],['Sphincter saving surgery','Complex fistula'],['Bascom and laser','Pilonidal sinus']]},
 {k:'Laparoscopic',ic:'i-gall',h:'Laparoscopic <em>surgery</em>',l:[['Gallbladder removal','Gallstones'],['Appendix removal','Appendicitis'],['Diagnostic laparoscopy','Abdominal pain']]},
 {k:'Hernia',ic:'i-hernia',h:'Hernia and <em>abdominal wall</em>',l:[['Laparoscopic mesh repair','Groin hernia'],['Umbilical and ventral repair','Navel hernia'],['Incisional hernia repair','After surgery']]},
 {k:'Veins',ic:'i-vein',h:'Varicose <em>veins</em>',l:[['Endovenous laser ablation','Varicose veins'],['Sclerotherapy','Small veins ']]},
 {k:'Endoscopy',ic:'i-scope',h:'Endoscopy',l:[['Upper GI endoscopy','Acidity, bleeding'],['Colonoscopy','Bleeding, bowel change']]},
 {k:'Foot and day care',ic:'i-foot',h:'Diabetic foot and <em>day care</em>',l:[['Diabetic foot wound care','Foot ulcers'],['Circumcision','Phimosis']]}];
const rot=$('#rot'),opan=$('#opan');
rot.innerHTML=OB.map((o,i)=>{const a=(i/OB.length)*Math.PI*2-Math.PI/2;return `<div class="nd" style="transform:translate(${Math.cos(a)*41}cqw,${Math.sin(a)*41}cqw)"><button type="button" aria-pressed="false" data-i="${i}"><span><svg><use href="#${o.ic}"/></svg>${esc(o.k)}</span></button></div>`}).join('');
const obSel=i=>{$$('#rot button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.i==i));const o=OB[i];opan.innerHTML=`<h3>${o.h}</h3><ul>${o.l.map((x,j)=>`<li style="--o:${j}"><span>${x[0]}</span><small>${x[1]}</small></li>`).join('')}</ul><a class="btn b1" style="margin-top:22px" href="${wa(o.k.toLowerCase())}" target="_blank" rel="noopener"><svg><use href="#i-wa"/></svg>Ask about ${esc(o.k.toLowerCase())}</a>`};
rot.addEventListener('click',e=>{const b=e.target.closest('button');if(b)obSel(b.dataset.i)});obSel(0);

/* podium route */
const RT=[
 {c:'Varanasi',y:'BHU',img:'talk-bhu.webp',k:'Banaras Hindu University',h:'Back where he trained',p:'Invited to speak at the institute where he earned his MBBS and MS.',alt:'Dr. Chowdhry at a BHU lectern'},
 {c:'Mumbai',y:'CME',img:'godrej-cme.webp',k:'Godrej Memorial Hospital',h:'Teaching local doctors',p:'Continuing medical education talks for family doctors and surgeons in Mumbai.',alt:'Dr. Chowdhry giving a CME talk at Godrej Memorial Hospital'},
 {c:'Kolkata',y:'2018',img:'acrsicon-2018.webp',k:'ACRSICON 2018',h:'Colorectal surgeons of India',p:'Faculty at the national meeting of the Association of Colon and Rectal Surgeons of India.',alt:'Dr. Chowdhry at ACRSICON 2018 in Kolkata'},
 {c:'Jabalpur',y:'2023',img:'iscp-2023.webp',k:'ISCP 2023',h:'International Society of Coloproctology',p:'Speaker at the society\'s annual conference.',alt:'Dr. Chowdhry at the ISCP 2023 conference in Jabalpur'},
 {c:'Jaipur',y:'2024',img:'proctocure-2024.webp',k:'Proctocure 2024',h:'A meeting about proctology',p:'Faculty for sessions on piles, fissure and fistula care.',alt:'Dr. Chowdhry at Proctocure 2024 in Jaipur'},
 {c:'Kochi',y:'2025',img:'talk-worldcon-2025.webp',k:'WORLDCON 2025',h:'An international stage',p:'Presented and joined a debate panel at WORLDCON 2025.',alt:'Dr. Chowdhry presenting at WORLDCON 2025'}];
const stops=$('#stops'),rbig=$('#rbig'),rlive=$('#rlive');
stops.innerHTML=RT.map((r,i)=>`<button type="button" aria-pressed="false" data-i="${i}"><i></i><b>${r.c}</b><small>${r.y}</small></button>`).join('');
rbig.innerHTML=RT.map((r,i)=>`<img src="img/${r.img}" alt="${esc(r.alt)}" loading="lazy" data-i="${i}">`).join('');
let ri=0,rTimer=null,rUser=false;
const rSet=i=>{ri=i;$$('#stops button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.i==i));$$('#rbig img').forEach(m=>m.classList.toggle('on',m.dataset.i==i));const r=RT[i];$('#rk').textContent=r.k;$('#rh').textContent=r.h;$('#rp').textContent=r.p;$('#rc').textContent=String(i+1).padStart(2,'0');rlive.style.strokeDashoffset=100-i/(RT.length-1)*100};
stops.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;rUser=true;clearInterval(rTimer);rSet(+b.dataset.i)});
rSet(0);
if(!reduce)new IntersectionObserver(es=>es.forEach(e=>{clearInterval(rTimer);if(e.isIntersecting&&!rUser)rTimer=setInterval(()=>rSet((ri+1)%RT.length),3800)}),{threshold:.4}).observe(rbig);

/* award tilt */
if(!reduce&&matchMedia('(hover:hover)').matches)$$('.awc').forEach(c=>{
 c.addEventListener('mousemove',e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;c.style.transform=`perspective(900px) rotateY(${(x-.5)*8}deg) rotateX(${(.5-y)*8}deg) translateY(-4px)`;c.style.setProperty('--mx',x*100+'%');c.style.setProperty('--my',y*100+'%')});
 c.addEventListener('mouseleave',()=>{c.style.transform=''})});

$('#ctaWa').href=wa('a consultation');$('#ctaWa').target='_blank';

const onScroll=()=>{const y=scrollY,h=document.documentElement.scrollHeight-innerHeight;prog.style.width=(y/h*100)+'%';hdr.classList.toggle('sc',y>10);onPath()};
addEventListener('scroll',()=>requestAnimationFrame(onScroll),{passive:true});addEventListener('resize',onScroll);onScroll();

}
