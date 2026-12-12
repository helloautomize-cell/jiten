import { site } from "@/lib/site-config";

/* Interactive behaviour for index.
   Ported from the HTML preview as-is. It runs once in the browser after the page renders.
   Refactor into React state and hooks when this page is next changed. */
export default function init() {

const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const WA=site.whatsapp;
const wa=t=>`https://wa.me/${WA}?text=${encodeURIComponent('Hello Dr. Chowdhry\'s clinic, I would like to ask about '+t+'.')}`;

/* hero words */
const h1=$('#h1');let i=0;
h1.innerHTML=h1.innerHTML.replace(/<em>(.*?)<\/em>/g,(m,t)=>t.split(' ').map(w=>'\u0001'+w).join(' ')).split(' ').map(t=>{const e=t.startsWith('\u0001');t=t.replace('\u0001','');const m=t.match(/^(.*?)([,.]?)$/);const w=e?`<em>${m[1]}</em>${m[2]}`:t;return `<span class="w"><span style="--i:${i++}">${w}</span></span>`}).join(' ');
requestAnimationFrame(()=>setTimeout(()=>$('#hero').classList.add('go'),60));

/* text size */
const aN=$('#aN'),aB=$('#aB');
aN.addEventListener('click',()=>{document.body.classList.remove('big');aN.setAttribute('aria-pressed','true');aB.setAttribute('aria-pressed','false')});
aB.addEventListener('click',()=>{document.body.classList.add('big');aB.setAttribute('aria-pressed','true');aN.setAttribute('aria-pressed','false')});

/* clinic hours for the open-now indicator */
const DAYS=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
const CL=[
 {k:'bh',n:'Bhandup West',full:'Ruby Hospital (Healing Touch)',a:'1st Floor, Arunodaya Tower, Jangal Mangal Road, Kokan Nagar, Bhandup West, Mumbai 400078',h:{1:[[16,20]],2:[[16,20]],3:[[16,20]],4:[[16,20]],5:[[16,20]]},x:250,y:150},
 {k:'mu',n:'Mulund West',full:'Healing Touch, Sigma Hospital',a:'2nd Floor, Shankar Smruti Building, MG Road, opposite Bank of Baroda, Mulund West, Mumbai 400080',h:{1:[[12,14]],2:[[12,14]],3:[[12,14]],4:[[12,14]],5:[[12,14]]},x:300,y:70},
 {k:'gh',n:'Ghatkopar',full:'Healing Touch, Ghatkopar',a:'Shop 9A, Bhaveshwar Plaza, LBS Marg, near Nidan Imaging, Ghatkopar West, Mumbai 400086',h:{2:[[18,20]],3:[[18,20]],4:[[18,20]],5:[[18,20]]},x:170,y:340}];
const clinicIds={bh:'bhandup',mu:'mulund',gh:'ghatkopar'};
const dir=k=>site.clinics.find(c=>c.id===clinicIds[k])?.directionsUrl||'/clinics';
const fmt=h=>{const ap=h>=12?'pm':'am',v=h%12||12;return v+' '+ap};
const ist=()=>{const n=new Date();return new Date(n.getTime()+(n.getTimezoneOffset()+330)*60000)};
const now=ist(),today=now.getDay(),hr=now.getHours()+now.getMinutes()/60;
let cur=0;
function renderHours(){const c=CL[cur];
 $('#locs').innerHTML=CL.map((x,j)=>`<button type="button" data-j="${j}" aria-pressed="${j===cur}">${esc(x.n)}</button>`).join('');
 $('#week').innerHTML=[1,2,3,4,5,6,0].map(d=>{const s=c.h[d]||[];return `<div class="day${d===today?' today':''}"><span class="d">${DAYS[d]}</span><span class="tr">${s.map(([a,b])=>`<i style="left:${(a-8)/14*100}%;width:${(b-a)/14*100}%"></i>`).join('')}</span><span class="tm">${s.length?s.map(([a,b])=>fmt(a)+' to '+fmt(b)).join(', '):'Closed'}</span></div>`}).join('');
 $('#hTitle').textContent=c.full;
 $('#addr').innerHTML=esc(c.a)+' ';
}
$('#locs').addEventListener('click',e=>{const b=e.target.closest('button');if(b){cur=+b.dataset.j;renderHours()}});
renderHours();
/* open now status across clinics */
{let open=null,next=null;
 for(const c of CL){for(const [a,b] of (c.h[today]||[])){if(hr>=a&&hr<b)open={c,b};else if(hr<a&&(!next||a<next.a))next={c,a}}}
 const st=$('#status'),t=$('#statusT');
 if(open)t.textContent=`Open now in ${open.c.n}, until ${fmt(open.b)}`;
 else{st.classList.add('closed');t.textContent=next?`Opens today at ${fmt(next.a)}, ${next.c.n}`:'Closed now. Book on WhatsApp any time'}}

/* visit list + pins */
$('#vlist').innerHTML=CL.map(c=>`<div class="vc rv"><h3>${esc(c.n)}</h3><p>${esc(c.full)}<br>${esc(c.a)}</p><a href="${dir(c.k)}" target="_blank" rel="noopener">Get directions</a></div>`).join('');
$('#pins').innerHTML=CL.map(c=>`<g transform="translate(${c.x} ${c.y})"><circle r="26" fill="#0A7A45" opacity=".15"/><path d="M0 8c-10-12-14-17-14-24a14 14 0 0 1 28 0c0 7-4 12-14 24z" fill="#0A7A45"/><circle cy="-16" r="5" fill="#fff"/><text x="20" y="-12" font-family="Manrope" font-weight="700" font-size="15" fill="#17262E">${esc(c.n)}</text></g>`).join('');

/* finder + body map + services */
const RG={anus:{p:[[320,310]],l:'Anal area',side:-1},tail:{p:[[320,284]],l:'Tailbone',side:-1},groin:{p:[[100,242],[140,242]],l:'Groin',side:1},legs:{p:[[100,396],[140,396]],l:'Leg veins',side:1},stomach:{p:[[126,136]],l:'Food pipe and stomach',side:1},gall:{p:[[104,154]],l:'Gallbladder',side:-1},foot:{p:[[96,458]],l:'Foot',side:1}};
const SV=[
 {k:'piles',g:'Anorectal',t:'Piles',d:'Swollen cushions inside the anal canal that may bleed or come out.',art:['100 285 400 250','xsPiles']},
 {k:'fissure',g:'Anorectal',t:'Fissure',d:'A small tear at the opening that makes passing stool painful.',art:['150 290 400 250','xsFissure']},
 {k:'fistula',g:'Anorectal',t:'Fistula and abscess',d:'A tunnel to the skin, usually after a pus-filled swelling.',art:['70 300 360 225','xsFistula']},
 {k:'pilonidal',g:'Anorectal',t:'Pilonidal sinus',d:'A painful swelling or discharge near the tailbone.',body:['20 175 160 100',[[100,252]],1,'<circle cx="100" cy="252" r="4" fill="#C8DD4F" stroke="#0A7A45" vector-effect="non-scaling-stroke" stroke-width="1.5"/><path vector-effect="non-scaling-stroke" d="M97 246 l-3 -6 M100 245 v-7 M103 246 l3 -6" stroke="#17262E" stroke-width="1.2"/>']},
 {k:'hernia',g:'Abdominal wall',t:'Hernia',d:'A bulge in the groin, navel or an old scar, from a weak spot in the muscle.',body:['20 150 160 100',[[80,234]],0,'<path vector-effect="non-scaling-stroke" d="M68 238 C68 222 92 222 92 238" fill="#C8DD4F" fill-opacity=".7" stroke="#0A7A45" stroke-width="2"/><path vector-effect="non-scaling-stroke" d="M80 212 v8 M76 216 l4 4 4 -4" stroke="#0A7A45" stroke-width="1.6" fill="none"/>']},
 {k:'gall',g:'Laparoscopic',t:'Gallbladder and appendix',d:'Keyhole surgery for gallstones and appendicitis.',body:['30 100 140 87.5',[[84,148]],0,'<ellipse cx="84" cy="149" rx="7" ry="9" fill="#C8DD4F" stroke="#0A7A45" vector-effect="non-scaling-stroke" stroke-width="2" transform="rotate(-20 84 149)"/><circle cx="82" cy="151" r="1.8" fill="#0F3B35"/><circle cx="86" cy="147" r="1.4" fill="#0F3B35"/><circle cx="85" cy="153" r="1.2" fill="#0F3B35"/>']},
 {k:'vein',g:'Veins',t:'Varicose veins',d:'Swollen, twisted leg veins that ache, itch or cause swelling.',body:['10 290 180 112.5',[[80,370],[120,390]],0,'<path vector-effect="non-scaling-stroke" d="M80 322 c-5 8 5 12 0 20 s5 12 0 20 s5 12 0 20 s5 10 0 18" stroke="#0A7A45" stroke-width="3" fill="none"/><path vector-effect="non-scaling-stroke" d="M120 340 c5 8 -5 12 0 20 s-5 12 0 20 s-5 12 0 20" stroke="#0A7A45" stroke-width="3" fill="none"/>']},
 {k:'scope',g:'Gut',t:'Endoscopy and colonoscopy',d:'A camera test to look inside the food pipe, stomach or large bowel.',body:['30 72 140 87.5',[[112,138]],0,'<path vector-effect="non-scaling-stroke" d="M100 50 C100 70 101 96 104 116 C107 128 114 134 116 140" stroke="#17262E" stroke-width="2.2" fill="none"/><circle cx="116" cy="141" r="3.5" fill="#C8DD4F" stroke="#0A7A45" vector-effect="non-scaling-stroke" stroke-width="1.5"/>']},
 {k:'foot',g:'Diabetes',t:'Diabetic foot care',d:'Wounds, infections and ulcers on the feet of people with diabetes.',body:['10 370 180 112.5',[[74,450]],0,'<ellipse cx="74" cy="451" rx="5" ry="3" fill="#C48C78" stroke="#0A7A45" vector-effect="non-scaling-stroke" stroke-width="1.5"/>']}];
const FD=[
 {q:'Bleeding when I pass stool',r:'anus',s:['piles','fissure'],a:'Bright red blood is most often from piles or a fissure. It should always be examined, especially if you are over 40 or the bleeding is new.'},
 {q:'Sharp pain after stool',r:'anus',s:['fissure'],a:'A cutting pain that lingers after stool often points to a fissure. Most heal with simple care when treated early.'},
 {q:'A lump near the anus',r:'anus',s:['piles','fistula'],a:'A soft lump that comes and goes is often a pile. A tender, hot lump may be an abscess and needs to be seen soon.'},
 {q:'Pus or discharge near the anus',r:'anus',s:['fistula','pilonidal'],a:'Recurring discharge near the anus usually means a fistula. Near the tailbone, it may be a pilonidal sinus.'},
 {q:'Pain or a swelling near the tailbone',r:'tail',s:['pilonidal'],a:'A painful swelling or a small opening that leaks near the tailbone is often a pilonidal sinus.'},
 {q:'A bulge in the groin or belly',r:'groin',s:['hernia'],a:'A bulge that grows when you cough or stand is often a hernia. If it becomes painful and will not go back in, seek urgent care.'},
 {q:'Swollen, twisted leg veins',r:'legs',s:['vein'],a:'Visible, aching veins are usually varicose veins. A simple Doppler scan shows which veins are affected.'},
 {q:'Acidity or trouble swallowing',r:'stomach',s:['scope'],a:'Burning that does not settle with medicines, or food sticking, may need an endoscopy to look inside.'},
 {q:'Pain under the right ribs after meals',r:'gall',s:['gall'],a:'Pain after fatty meals is often from gallstones. An ultrasound usually confirms it.'},
 {q:'A wound on the foot with diabetes',r:'foot',s:['foot'],a:'Foot wounds in diabetes can worsen quickly. Please have them seen within a day or two.'}];
const ns='http://www.w3.org/2000/svg';
$('#zones').innerHTML=Object.entries(RG).map(([k,z])=>`<g class="zone" data-r="${k}">${z.p.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="24" fill="#C8DD4F" opacity=".85" filter="url(#blur8)"/><circle cx="${x}" cy="${y}" r="13" fill="none" stroke="#0A7A45" stroke-width="2"/>`).join('')}${(()=>{const [x,y]=z.p[z.p.length-1];const lx=z.side>0?x+26:x-26;return `<path d="M${x+(z.side>0?13:-13)} ${y} H${lx}" stroke="#0A7A45" stroke-width="1.5"/><rect x="${z.side>0?lx:lx-z.l.length*7.2-16}" y="${y-13}" width="${z.l.length*7.2+16}" height="26" rx="13" fill="#17262E"/><text x="${z.side>0?lx+8:lx-8}" y="${y+4.5}" text-anchor="${z.side>0?'start':'end'}" font-family="Manrope" font-weight="700" font-size="12.5" fill="#fff">${esc(z.l)}</text>`})()}</g>`).join('');
$('#hots').innerHTML=Object.entries(RG).map(([k,z])=>z.p.map(([x,y])=>`<g class="hs" data-r="${k}" role="button" tabindex="-1" aria-label="${esc(z.l)}"><circle class="r" cx="${x}" cy="${y}" r="9" fill="none" stroke="#0A7A45" stroke-width="2"/><circle cx="${x}" cy="${y}" r="5" fill="#0A7A45"/><circle cx="${x}" cy="${y}" r="18" fill="transparent"/></g>`).join('')).join('');
const arrow='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
$('#syms').innerHTML=FD.map((f,j)=>`<button type="button" aria-pressed="false" data-j="${j}"><span>${String(j+1).padStart(2,'0')}</span>${esc(f.q)}${arrow}</button>`).join('');
const art=s=>{if(s.art)return `<svg viewBox="${s.art[0]}" aria-hidden="true" preserveAspectRatio="xMidYMid slice"><rect x="0" y="0" width="600" height="600" fill="#164640"/><use href="#xsBase"/><use href="#${s.art[1]}"/></svg>`;
 const [vb,pts,back,ov]=s.body;const bg=['#ECF2E8','#E3EEDB','#F1EBDD'][SV.indexOf(s)%3];
 return `<svg viewBox="${vb}" aria-hidden="true" preserveAspectRatio="xMidYMid slice"><rect x="-50" y="-50" width="400" height="600" fill="${bg}"/><use href="#bodyG" fill="#fff" stroke="#17262E" stroke-width="1.6"/>${back?'<use href="#backMarks"/>':'<use href="#organs"/>'}${pts.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="14" fill="#C8DD4F" opacity=".45" filter="url(#blur8)"/>`).join('')}${ov||''}</svg>`};
const PG_URL={piles:'piles',fissure:'fissure',fistula:'fistula',pilonidal:'pilonidal-sinus',hernia:'hernia',gall:'gallstones',vein:'varicose-veins',scope:'endoscopy',foot:'diabetic-foot'};
$('#services').innerHTML=SV.map((s,j)=>`<article class="card2 rv" id="svc-${s.k}" style="--d:${(j%3)*.08}s" data-k="${s.k}"><div class="art">${art(s)}<span class="tag">${esc(s.g)}</span></div><div class="bd"><h3>${esc(s.t)}</h3><p>${esc(s.d)}</p><div class="act"><a class="more" href="${PG_URL[s.k]||'treatments'}">Read more<span class="sr-only"> about ${esc(s.t)}</span></a><a class="ask" href="${wa(s.t)}" target="_blank" rel="noopener"><svg><use href="#i-wa"/></svg>Ask about this</a></div></div></article>`).join('');
const ans=$('#ans');
const pick=j=>{const f=FD[j];
 $$('#syms button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.j===j));
 $$('#zones .zone').forEach(z=>z.classList.toggle('on',z.dataset.r===f.r));
 $$('.card2').forEach(c=>c.classList.toggle('lit',f.s.includes(c.dataset.k)));
 ans.innerHTML=`<b>${esc(f.q)}</b><p>${esc(f.a)}</p><div class="row"><div class="chipz">${f.s.map(k=>`<a href="#svc-${k}">${esc(SV.find(x=>x.k===k).t)}</a>`).join('')}</div><a class="btn b1" href="${wa(f.q.toLowerCase())}" target="_blank" rel="noopener"><svg><use href="#i-wa"/></svg>Ask about this</a></div>`};
$('#syms').addEventListener('click',e=>{const b=e.target.closest('button');if(b)pick(+b.dataset.j)});
$('#hots').addEventListener('click',e=>{const g=e.target.closest('.hs');if(g)pick(FD.findIndex(f=>f.r===g.dataset.r))});
pick(0);

/* explainer tabs */
const MT={piles:{b:3,p:1,d:1,tb:'Common, bright red',tp:'Often painless',td:'Rare'},fissure:{b:2,p:3,d:1,tb:'A streak',tp:'Sharp, after stool',td:'Rare'},fistula:{b:1,p:2,d:3,tb:'Sometimes',tp:'Comes and goes',td:'Common'}};
const meter=k=>{const m=MT[k];['b','p','d'].forEach(x=>{$$(`[data-m=${x}] i`).forEach((i,j)=>i.classList.toggle('on',j<m[x]));$('#m'+x).textContent=m['t'+x]})};meter('piles');
const fig=$('#fig'),tabs=$$('.tabs [role=tab]');
const sel=t=>{tabs.forEach(x=>{const on=x===t;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;const p=$('#'+x.getAttribute('aria-controls'));p.hidden=!on;p.classList.toggle('on',on)});fig.dataset.k=t.dataset.k;meter(t.dataset.k)};
tabs.forEach((t,j)=>{t.addEventListener('click',()=>sel(t));t.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){const n=tabs[(j+(e.key==='ArrowRight'?1:tabs.length-1))%tabs.length];sel(n);n.focus()}})});

/* carousel */
const PH=[
 ['talk-worldcon-2025.jpg','WORLDCON 2025, Kochi','Talk on core surgical skills in haemorrhoid surgery, 10th World Congress of Coloproctology',''],
 ['debate-worldcon-2025.jpg','WORLDCON 2025, Kochi','Debate on approaches to surgery for pilonidal sinus',''],
 ['iscp-2023.jpg','ISCP 2023, Jabalpur','International Society of Coloproctology live operative workshop','tall'],
 ['proctocure-2024.jpg','Proctocure 2024, Jaipur','Talk on repairing the surgical defect after pilonidal sinus excision',''],
 ['award-times-2020.jpg','Times Group, February 2020','Recognised for work in laser treatment of piles and fistula',''],
 ['award-midday-2020.jpg','Mid-day, December 2020','Award presented by Shri Devendra Fadnavis ',''],
 ['acrsicon-2018.jpg','ACRSICON 2018, Kolkata','41st national conference of the Association of Colon and Rectal Surgeons of India','tall'],
 ['award-certificate.jpg','International Health Care Award','Award ceremony ','']];
$('#car').innerHTML=PH.map(p=>`<figure class="slide ${p[3]}"><div class="im"><img src="img/${p[0]}" alt="${esc(p[2].replace(/<[^>]+>/g,''))}" loading="lazy"></div><figcaption><small>${esc(p[1])}</small>${p[2]}</figcaption></figure>`).join('');
$('#dots').innerHTML=PH.map(()=>'<i></i>').join('');
const car=$('#car'),slides=$$('.slide'),dots=$$('#dots i');
const idx=()=>{let b=0,m=1e9;slides.forEach((s,j)=>{const d=Math.abs(s.offsetLeft-car.scrollLeft-parseFloat(getComputedStyle(car).scrollPaddingLeft||0));if(d<m){m=d;b=j}});return b};
const go=j=>{j=Math.max(0,Math.min(slides.length-1,j));car.scrollTo({left:slides[j].offsetLeft-parseFloat(getComputedStyle(car).scrollPaddingLeft||0),behavior:'smooth'})};
$('#prev').addEventListener('click',()=>go(idx()-1));$('#next').addEventListener('click',()=>go(idx()+1));
car.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();go(idx()+1)}if(e.key==='ArrowLeft'){e.preventDefault();go(idx()-1)}});
const upd=()=>{const k=idx();dots.forEach((d,j)=>d.classList.toggle('on',j===k))};car.addEventListener('scroll',()=>requestAnimationFrame(upd),{passive:true});upd();

/* faq */
const FQ=[
 ['Is laser surgery right for my piles?','It depends on the size and type of piles, which can only be judged after an examination. Small piles often settle with diet and medicines. For larger piles, Dr. Chowdhry explains the laser and other options, what each involves, and how long recovery usually takes, so you can decide together.'],
 ['Will the examination be embarrassing?','The examination is short and done in a private room behind a curtain. Dr. Chowdhry explains each step before he begins, and you can ask for a staff member of your choice to be present. Most patients say it was far easier than they feared.'],
 ['How soon can I go back to work?','This depends on the procedure and on your work. After many day-care procedures people return to desk work within a few days, while heavy lifting needs longer. You get a personal estimate at your consultation, before you decide anything.'],
 ['Can a hernia go away without surgery?','A hernia does not close on its own, though a small one that causes no trouble can sometimes be watched. A hernia that becomes painful, hard or will not go back in needs urgent care. Dr. Chowdhry will tell you which applies to you.'],
 ['Do you accept health insurance?','Many insurance policies cover surgical procedures. The clinic team can explain the paperwork for your policy when you book. Consultation fees are shared at the time of booking. '],
 ['When should I go to an emergency department instead?','Go to the nearest emergency department or call 108 or 112 for heavy bleeding, fainting, a hernia that is suddenly very painful and will not go back in, or high fever with severe pain near the anus.']];
$('#faq').innerHTML=FQ.map(f=>`<details><summary>${esc(f[0])}<i aria-hidden="true"></i></summary><p>${f[1]}</p></details>`).join('');

/* reveal */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px',threshold:.08});
$$('.rv,.wipe').forEach(el=>io.observe(el));

/* consultation journey */
{
const jr=$('#jr'),jt=$$('#jr [role=tab]'),jp=$$('#jr .jp'),clk=['Minute 0 to 8','Minute 8 to 13','Minute 13 to 20'];
let k=0,user=false,vis=false;
const set=n=>{k=n;jr.dataset.k=n;jt.forEach((t,j)=>{t.setAttribute('aria-selected',j===n);t.tabIndex=j===n?0:-1;t.classList.toggle('done',j<n)});
 jp.forEach((p,j)=>{p.hidden=j!==n;p.classList.toggle('on',j===n)});
 $('#jclock').textContent=clk[n];$('#hand').style.transform=`rotate(${(n+1)*110}deg)`;$('#jtl').style.setProperty('--w',[33,66,100][n]+'%')};
const pause=v=>{jr.classList.toggle('paused',v);$('#jplay').textContent=v?'Play':'Pause';$('#jplay').setAttribute('aria-pressed',v)};
jt.forEach((t,j)=>{t.addEventListener('click',()=>set(j));t.addEventListener('animationend',()=>{if(t.getAttribute('aria-selected')==='true')set((k+1)%3)});
 t.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){const n=(j+(e.key==='ArrowRight'?1:2))%3;set(n);jt[n].focus()}})});
$('#jplay').addEventListener('click',()=>{user=!jr.classList.contains('paused');pause(user)});
jr.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')pause(true)});jr.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'&&!user&&vis)pause(false)});
pause(true);set(0);
new IntersectionObserver(es=>es.forEach(e=>{vis=e.isIntersecting;if(!user)pause(!vis)}),{threshold:.45}).observe(jr);
if(matchMedia('(prefers-reduced-motion: reduce)').matches){user=true;pause(true)}
}
/* plan your visit: phone demo */
{
const pv=$('#pv'),chat=$('#chat'),bs=$$('#pst button'),stat=$('#pstat');
const B=(cls,html,t)=>`<div class="bub ${cls}">${html}<span class="t">${t}</span></div>`;
const MSG=[
 ()=>B('out','Hello Dr. Chowdhry\'s clinic, I would like to request an appointment.\n<b>Name:</b> Rahul M.\n<b>Age:</b> 42 years\n<b>Reason:</b> Piles\n<b>Clinic:</b> Ghatkopar\n<b>Preferred date:</b> Thursday, 10 December\n<b>Time:</b> Evening','9:41 am'),
 ()=>B('in','Thank you. Your appointment with Dr. Chowdhry is confirmed for <b>Thursday, 10 December at 6:30 pm</b> at the Ghatkopar clinic. Please bring any earlier reports.','10:05 am'),
 ()=>`<div class="bub in card"><div class="mapmini"></div><div class="ct"><b>Healing Touch, Ghatkopar</b><br>Shop 9A, Bhaveshwar Plaza, LBS Marg<span class="t">6:02 pm</span></div></div>`+B('out','Reached, thank you.','6:21 pm'),
 ()=>B('in','Your review with Dr. Chowdhry is due on <b>Thursday, 24 December</b>. Reply here if you have any questions before then.','Fri 9:30 am')];
let tm=[],k=0,user=false,vis=false;
const clear=()=>{tm.forEach(clearTimeout);tm=[]};
const set=n=>{clear();k=n;bs.forEach((b,j)=>b.setAttribute('aria-pressed',j===n));
 chat.innerHTML=MSG.slice(0,n).map(f=>f()).join('').replace(/class="bub /g,'style="animation:none" class="bub ');
 if(n===1||n===3){stat.textContent='typing...';chat.insertAdjacentHTML('beforeend','<div class="typing" id="typ"><i class="tdot"></i><i class="tdot"></i><i class="tdot"></i></div>');
  tm.push(setTimeout(()=>{$('#typ')?.remove();stat.textContent='online';chat.insertAdjacentHTML('beforeend',MSG[n]())},1300))}
 else{stat.textContent='online';tm.push(setTimeout(()=>chat.insertAdjacentHTML('beforeend',MSG[n]()),250))}};
const pause=v=>pv.classList.toggle('paused',v);
bs.forEach((b,j)=>{b.addEventListener('click',()=>{set(j)});b.querySelector('.bar3').addEventListener('animationend',()=>{if(b.getAttribute('aria-pressed')==='true')set((k+1)%4)})});
pv.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')pause(true)});pv.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'&&vis)pause(false)});
pause(true);
new IntersectionObserver(es=>es.forEach(e=>{const was=vis;vis=e.isIntersecting;pause(!vis);if(vis&&!was&&!user){user=true;set(0)}}),{threshold:.4}).observe(pv);
if(matchMedia('(prefers-reduced-motion: reduce)').matches)pv.classList.add('paused');
const kit=$$('#kit button'),kc=$('#kitc');
kit.forEach(b=>b.addEventListener('click',()=>{b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');const c=kit.filter(x=>x.getAttribute('aria-pressed')==='true').length;kc.textContent=c===4?'All packed':`${c} of 4 packed`}));
set(0);
}
/* scroll effects: progress, header, parallax, timeline */
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const prog=$('#prog'),hdr=$('#hdr'),par=$('#par'),path=$('#path');
const onScroll=()=>{const y=scrollY,h=document.documentElement.scrollHeight-innerHeight;prog.style.width=(y/h*100)+'%';hdr.classList.toggle('sc',y>10);
 if(!reduce){const r=par.parentElement.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight){par.style.transform=`translateY(${Math.max(-1,Math.min(1,(r.top+r.height/2-innerHeight/2)/innerHeight))*-30}px)`}}
 const pr=path.getBoundingClientRect();const p=Math.max(0,Math.min(1,(innerHeight*.6-pr.top)/pr.height));path.style.setProperty('--p',(p*100)+'%')};
addEventListener('scroll',()=>requestAnimationFrame(onScroll),{passive:true});onScroll();

}
