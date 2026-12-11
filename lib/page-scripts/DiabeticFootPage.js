import { site } from "@/lib/site-config";

/* Interactive behaviour for diabetic-foot.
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
const PG={"types": [{"tab": "Low", "num": "L", "h": "Feeling and pulses <em>normal</em>", "w": "No loss of feeling, good pulses, no past ulcer.", "oh": "What to do", "o": ["Daily foot checks", "Yearly foot review", "Good shoes"], "k": 0}, {"tab": "Moderate", "num": "M", "h": "One risk <em>factor</em>", "w": "Some loss of feeling, weaker pulses, or a foot shape change.", "oh": "What to do", "o": ["Daily checks", "Regular foot reviews", "Proper footwear"], "k": 0}, {"tab": "High", "num": "H", "h": "Several risk <em>factors</em>", "w": "Loss of feeling with calluses or poor blood flow, or a past ulcer.", "oh": "What to do", "o": ["Specialist foot care", "Custom footwear", "Check twice a day"], "k": 0}, {"tab": "Active", "num": "!", "h": "A wound or <em>infection</em>", "w": "An open wound, swelling, heat, colour change or discharge.", "oh": "What to do", "o": ["See a doctor within a day", "Wound cleaning", "Antibiotics if infected", "Offloading"], "k": 0, "note": "Do not wait for your next appointment."}], "cap": ["Feeling, pulses and the depth of the wound are checked, sometimes with an X-ray or scan.", "Dead and hard tissue around the wound is carefully removed so healthy tissue can grow.", "A suitable dressing is applied and changed regularly.", "Pressure is taken off the wound with a boot or footwear while it heals."], "phases": [{"k": "Control", "a": 1, "b": 7, "t": "Week 1", "h": "Control the <em>infection</em>", "l": ["Dressings as advised", "Antibiotics if prescribed", "Keep weight off the foot", "Tight sugar control"]}, {"k": "Clean", "a": 8, "b": 21, "t": "Weeks 2 and 3", "h": "Clean and <em>protect</em>", "l": ["Regular wound reviews", "Offloading boot or footwear", "Report any new redness"]}, {"k": "Healing", "a": 22, "b": 42, "t": "Weeks 4 to 6", "h": "The wound <em>shrinks</em>", "l": ["Healthy pink tissue appears", "Continue offloading", "Check the other foot too"]}, {"k": "Protect", "a": 43, "b": 56, "t": "Weeks 7 and 8", "h": "Prevent the <em>next</em> one", "l": ["Proper footwear", "Daily checks for life", "Regular foot reviews"], "c": "Seek help at once for spreading redness, fever, or black skin."}], "days": 56};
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
