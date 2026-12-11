import { site } from "@/lib/site-config";

/* Interactive behaviour for hernia.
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
const PG={"types": [{"tab": "Groin", "num": "1", "h": "Inguinal <em>hernia</em>", "w": "The most common type, especially in men. A bulge in the groin that may reach the scrotum.", "o": ["Laparoscopic mesh repair", "Open mesh repair", "Watchful waiting if tiny and painless"], "k": 0}, {"tab": "Navel", "num": "2", "h": "Umbilical <em>hernia</em>", "w": "A bulge at or near the belly button. Common after pregnancy or with weight gain.", "o": ["Stitch repair if small", "Mesh repair", "Laparoscopic repair"], "k": 1}, {"tab": "Scar", "num": "3", "h": "Incisional <em>hernia</em>", "w": "A bulge through the scar of an earlier operation.", "o": ["Laparoscopic mesh repair", "Open repair for large ones", "Abdominal wall reconstruction"], "k": 0}, {"tab": "Femoral", "num": "4", "h": "Femoral <em>hernia</em>", "w": "Just below the groin crease, more common in women. These are more likely to get stuck, so repair is usually advised soon.", "o": ["Planned repair, sooner rather than later"], "k": 0}], "cap": ["Under general anaesthesia, a camera and two thin instruments go in through three small cuts.", "The hernia sac is gently pulled back inside, emptying the bulge.", "A mesh is laid over the weak area from inside and fixed in place.", "Over weeks, your own tissue grows into the mesh and makes the wall strong."], "phases": [{"k": "Settle", "a": 1, "b": 3, "t": "Days 1 to 3", "h": "Walk, do not <em>lie</em> still", "l": ["Pain tablets on time", "Short walks every few hours", "Support the wound with a pillow when you cough", "No driving yet"]}, {"k": "Routine", "a": 4, "b": 14, "t": "Days 4 to 14", "h": "Back to <em>routine</em>", "l": ["Desk work usually from 1 to 2 weeks", "Shower with a waterproof dressing", "No lifting anything heavy"]}, {"k": "Building", "a": 15, "b": 35, "t": "Weeks 3 to 5", "h": "Building <em>strength</em>", "l": ["Longer walks, light chores", "Still no heavy lifting", "Drive once you can brake hard without pain"]}, {"k": "Review", "a": 36, "b": 42, "t": "Week 6", "h": "Most activity <em>returns</em>", "l": ["Review visit", "Gradual return to gym and heavy work", "Keep a healthy weight"]}], "days": 42};
requestAnimationFrame(()=>setTimeout(()=>$('#th').classList.add('go'),60));
$$('a.wa').forEach(a=>{a.href=wa(a.dataset.t);a.target='_blank';a.rel='noopener'});

/* story */
const sx=$('#how .xs'),sd=$$('#how .sdots i'),stp=$$('.stp');
const sio=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const s=+e.target.dataset.s;stp.forEach(x=>x.classList.toggle('on',x===e.target));sd.forEach((d,i)=>d.classList.toggle('on',i===s));sx.setAttribute('class','xs s'+s)}),{rootMargin:'-45% 0px -45% 0px'});
stp.forEach(s=>sio.observe(s));

/* explorer */
const gsv=$('.gsv'),ginfo=$('#ginfo'),gnum=$('#gnum'),gb=$$('.gtabs button');
const gSet=g=>{const d=PG.types[g-1];gsv.setAttribute('class','gsv g'+g);gnum.textContent=d.num;gb.forEach(b=>b.setAttribute('aria-pressed',b.dataset.g==g));
 ginfo.innerHTML=`<small class="eye" style="margin-bottom:0">${d.tab}</small><h3>${d.h}</h3><p class="what">${d.w}</p><h4>${d.oh||'Usual options'}</h4><div class="opts">${d.o.map((x,i)=>`<span style="--o:${i}" class="${i===d.k?'k':''}">${x}</span>`).join('')}</div><p class="gnote">${d.note||'Your surgeon confirms this on examination and explains the options that suit you.'}</p><a class="btn b1" style="margin-top:16px;align-self:flex-start" href="${wa(d.wa||d.tab.toLowerCase())}" target="_blank" rel="noopener"><svg><use href="#i-wa"/></svg>Ask about this</a>`};
gb.forEach(b=>b.addEventListener('click',()=>gSet(+b.dataset.g)));gSet(1);

/* myths */
$$('#myth button').forEach(b=>b.addEventListener('click',()=>b.classList.toggle('on')));

/* procedure player */
const lv=$('.lv'),lp=$('#lplay'),lcap=$('#lcap'),lb=$$('#lsteps button');let lf=0,lT=null,lUser=false;
const lSet=f=>{lf=f;lv.setAttribute('class','lv f'+f);lb.forEach(b=>b.setAttribute('aria-pressed','false'));void lp.offsetWidth;lb[f].setAttribute('aria-pressed','true');lcap.textContent=PG.cap[f]};
const lRun=()=>{clearInterval(lT);lp.classList.remove('paused');lT=setInterval(()=>lSet((lf+1)%lb.length),4000)};
lb.forEach(b=>b.addEventListener('click',()=>{lUser=true;clearInterval(lT);lp.classList.add('paused');lSet(+b.dataset.f)}));
lSet(0);
if(reduce){lp.classList.add('paused')}else new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting&&!lUser)lRun();else clearInterval(lT)}),{threshold:.4}).observe(lp);

/* day of */
const dsec=$('#day'),dl=$('.dline'),ds=$$('.dstep');
const onDay=()=>{const r=dsec.getBoundingClientRect();const p=Math.max(0,Math.min(1,(innerHeight*.75-r.top)/(r.height*.8)));dl.style.setProperty('--p',p);ds.forEach((s,i)=>s.classList.toggle('on',p>=i/(ds.length-1)-.02))};

/* recovery */
const PH=PG.phases,ND=PG.days,NW=Math.ceil(ND/7);
const cal=$('#cal'),rg=$('#dayr'),dv=$('#dayv'),tips=$('#tips');let lastP=-1;
cal.innerHTML=[...Array(NW).keys()].map(w=>`<div class="wk"><small>Wk ${w+1}</small>${[1,2,3,4,5,6,7].map(d=>{const n=w*7+d;if(n>ND)return '<i style="visibility:hidden"></i>';const p=PH.findIndex(x=>n>=x.a&&n<=x.b);return `<i class="p${p}" data-n="${n}" title="Day ${n}"></i>`}).join('')}</div>`).join('');
const cells=$$('#cal i[data-n]');
const rSet=n=>{dv.textContent=n;cells.forEach(c=>{const k=+c.dataset.n;c.classList.toggle('cur',k===n);c.classList.toggle('fut',k>n)});const p=PH.findIndex(x=>n>=x.a&&n<=x.b);if(p!==lastP){lastP=p;const d=PH[p];tips.innerHTML=`<small>${d.t}</small><h3>${d.h}</h3><ul>${d.l.map((x,i)=>`<li style="--o:${i}">${x}</li>`).join('')}</ul><p class="call">${d.c||'Call the clinic at once for fever, heavy bleeding, or pain that keeps getting worse.'}</p>`}};
rg.addEventListener('input',()=>rSet(+rg.value));cells.forEach(c=>c.addEventListener('click',()=>{rg.value=c.dataset.n;rSet(+c.dataset.n)}));rSet(1);

(()=>{const ls=[...document.querySelectorAll('.gdtoc a')];if(!ls.length)return;const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){ls.forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+e.target.id))}}),{rootMargin:'-30% 0px -60% 0px'});document.querySelectorAll('.gdart section').forEach(s=>o.observe(s))})();

const onScroll=()=>{const y=scrollY,h=document.documentElement.scrollHeight-innerHeight;prog.style.width=(y/h*100)+'%';hdr.classList.toggle('sc',y>10);onDay()};
addEventListener('scroll',()=>requestAnimationFrame(onScroll),{passive:true});addEventListener('resize',onScroll);onScroll();

}
