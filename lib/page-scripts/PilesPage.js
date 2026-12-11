import { site } from "@/lib/site-config";

/* Interactive behaviour for piles.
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

/* story */
const sx=$('#how .xs'),sd=$$('#sdots i'),stp=$$('.stp');
const sio=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const s=+e.target.dataset.s;stp.forEach(x=>x.classList.toggle('on',x===e.target));sd.forEach((d,i)=>d.classList.toggle('on',i===s));sx.setAttribute('class','xs s'+s)}),{rootMargin:'-45% 0px -45% 0px'});
stp.forEach(s=>sio.observe(s));

/* grades */
const GR={1:{t:'Grade 1',h:'Inside, <em>not</em> coming out',w:'Swollen cushions stay inside. You may notice bright red blood or itching, but no lump.',o:['More fibre and water','Stool softener','Soothing creams','Banding or injection if bleeding continues'],k:0,tr:'translate(0px,0px) scale(1.15)'},
2:{t:'Grade 2',h:'Comes out, goes back <em>by itself</em>',w:'A lump appears when you pass stool and slips back in on its own afterwards.',o:['Diet and medicines first','Banding','Laser haemorrhoidoplasty'],k:2,tr:'translate(0px,78px) scale(1.25)'},
3:{t:'Grade 3',h:'Has to be <em>pushed</em> back',w:'The lump comes out and stays out until you push it back with a finger.',o:['Laser haemorrhoidoplasty','Stapler surgery','Open haemorrhoidectomy'],k:0,tr:'translate(0px,96px) scale(1.35)'},
4:{t:'Grade 4',h:'Stays <em>outside</em>',w:'The piles stay out all the time and cannot be pushed back. They can become painful if a clot forms.',o:['Open haemorrhoidectomy','Stapler surgery in selected cases','Laser in selected cases'],k:0,tr:'translate(0px,104px) scale(1.45)'}};
const gviz=$('#gviz'),gc=$('#gc'),ginfo=$('#ginfo'),gnum=$('#gnum');
gc.style.transformBox='fill-box';gc.style.transformOrigin='center';
const gSet=g=>{const d=GR[g];gviz.dataset.g=g;gnum.textContent=g;gc.style.transform=d.tr;$$('.gtabs button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.g==g));
 ginfo.innerHTML=`<small class="eye" style="margin-bottom:0">${d.t}</small><h3>${d.h}</h3><p class="what">${d.w}</p><h4>Usual options</h4><div class="opts">${d.o.map((x,i)=>`<span style="--o:${i}" class="${i===d.k?'k':''}">${x}</span>`).join('')}</div><p class="gnote">The grade is confirmed on examination. Your symptoms matter as much as the grade when choosing treatment.</p><a class="btn b1" style="margin-top:16px;align-self:flex-start" href="${wa('grade '+g+' piles')}" target="_blank" rel="noopener"><svg><use href="#i-wa"/></svg>Ask about grade ${g}</a>`};
$$('.gtabs button').forEach(b=>b.addEventListener('click',()=>gSet(b.dataset.g)));gSet(1);

/* myths */
$$('#myth button').forEach(b=>b.addEventListener('click',()=>b.classList.toggle('on')));

/* LHP player */
const LC=['You are under anaesthesia. The surgeon examines the swollen cushions and plans where to treat.','A thin laser fibre is passed into the pile through a tiny opening, with no cut through the skin.','Controlled laser energy heats the tissue from inside and seals the vessels that feed the pile.','Over the next weeks the pile shrinks and scars down to the wall, so it is less likely to slip out.'];
const lv=$('#lv'),lp=$('#lplay'),lcap=$('#lcap'),lb=$$('#lsteps button');let lf=0,lT=null,lUser=false;
const lSet=f=>{lf=f;lv.setAttribute('class','lv f'+f);lb.forEach(b=>b.setAttribute('aria-pressed','false'));void lp.offsetWidth;lb[f].setAttribute('aria-pressed','true');lcap.textContent=LC[f]};
const lRun=()=>{clearInterval(lT);lp.classList.remove('paused');lT=setInterval(()=>lSet((lf+1)%4),4000)};
lb.forEach(b=>b.addEventListener('click',()=>{lUser=true;clearInterval(lT);lp.classList.add('paused');lSet(+b.dataset.f)}));
lSet(0);
if(reduce){lp.classList.add('paused')}else new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting&&!lUser)lRun();else clearInterval(lT)}),{threshold:.4}).observe(lp);

/* day of */
const dsec=$('#day'),dl=$('.dline'),ds=$$('.dstep');
const onDay=()=>{const r=dsec.getBoundingClientRect();const p=Math.max(0,Math.min(1,(innerHeight*.75-r.top)/(r.height*.8)));dl.style.setProperty('--p',p);ds.forEach((s,i)=>s.classList.toggle('on',p>=i/(ds.length-1)-.02))};

/* recovery */
const PH=[{a:1,b:3,t:'Days 1 to 3',h:'Rest and <em>settle</em>',l:['Take the pain tablets on time, not only when it hurts','Warm sitz bath 2 to 3 times a day, 10 minutes each','Soft food, plenty of fluids, stool softener as prescribed','Walk around the house; avoid long sitting','A little spotting with motions can be normal']},
{a:4,b:14,t:'Days 4 to 14',h:'Back to <em>routine</em>',l:['Many people return to desk work in this window','Keep the stool soft: do not strain','Continue sitz baths after each motion','Short walks are good; skip the gym for now']},
{a:15,b:28,t:'Weeks 3 and 4',h:'Most activity <em>returns</em>',l:['Normal diet with high fibre','Light exercise is usually fine','Avoid heavy lifting until your review','Any discomfort should be fading steadily']},
{a:29,b:42,t:'Weeks 5 and 6',h:'Review and <em>habits</em>',l:['Follow up visit with Dr. Chowdhry','Fibre, water and short toilet visits for life','Raise your feet on a small stool','Book an earlier check if bleeding returns']}];
const cal=$('#cal'),rg=$('#dayr'),dv=$('#dayv'),tips=$('#tips');let lastP=-1;
cal.innerHTML=[0,1,2,3,4,5].map(w=>`<div class="wk"><small>Wk ${w+1}</small>${[1,2,3,4,5,6,7].map(d=>{const n=w*7+d,p=PH.findIndex(x=>n>=x.a&&n<=x.b);return `<i class="p${p}" data-n="${n}" title="Day ${n}"></i>`}).join('')}</div>`).join('');
const cells=$$('#cal i');
const rSet=n=>{dv.textContent=n;cells.forEach(c=>{const k=+c.dataset.n;c.classList.toggle('cur',k===n);c.classList.toggle('fut',k>n)});const p=PH.findIndex(x=>n>=x.a&&n<=x.b);if(p!==lastP){lastP=p;const d=PH[p];tips.innerHTML=`<small>${d.t}</small><h3>${d.h}</h3><ul>${d.l.map((x,i)=>`<li style="--o:${i}">${x}</li>`).join('')}</ul><p class="call">Call the clinic at once for heavy bleeding, fever, or if you cannot pass urine.</p>`}};
rg.addEventListener('input',()=>rSet(+rg.value));cells.forEach(c=>c.addEventListener('click',()=>{rg.value=c.dataset.n;rSet(+c.dataset.n)}));rSet(1);

(()=>{const ls=[...document.querySelectorAll('.gdtoc a')];if(!ls.length)return;const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){ls.forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+e.target.id))}}),{rootMargin:'-30% 0px -60% 0px'});document.querySelectorAll('.gdart section').forEach(s=>o.observe(s))})();

const onScroll=()=>{const y=scrollY,h=document.documentElement.scrollHeight-innerHeight;prog.style.width=(y/h*100)+'%';hdr.classList.toggle('sc',y>10);onDay()};
addEventListener('scroll',()=>requestAnimationFrame(onScroll),{passive:true});addEventListener('resize',onScroll);onScroll();

}
