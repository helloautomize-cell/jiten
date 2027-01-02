import { site } from "@/lib/site-config";

/* Interactive behaviour for book.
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

const f=$("#book"),ds=$('#bkds'),msg=$('#bkmsg'),send=$('#bksend'),nm=$('#bkname');
const DN=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'],MN=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const ist=()=>new Date(new Date().toLocaleString('en-US',{timeZone:'Asia/Kolkata'}));
const val=n=>{const x=f.querySelector(`input[name="${n}"]:checked`);return x?x.value:''};
function days(){const c=f.querySelector('input[name="clinic"]:checked'),ok=(c.dataset.days||'').split(',').map(Number),cur=val('day');
 const end=+(c.dataset.end||20),out=[];let d=ist();for(let k=0;k<21&&out.length<6;k++){if(ok.includes(d.getDay())&&!(k===0&&d.getHours()>=end-1)){const lab=k===0?'Today':k===1?'Tomorrow':DN[d.getDay()];out.push([`${DN[d.getDay()]} ${d.getDate()} ${MN[d.getMonth()]}`,lab,`${d.getDate()} ${MN[d.getMonth()]}`])}d=new Date(d.getTime()+864e5)}
 out.push(['Any day this week','Any day','']);
 ds.innerHTML=out.map((o,i)=>`<label class="bkr"><input type="radio" name="day" value="${esc(o[0])}"${(cur?o[0]===cur:i===0)?' checked':''}><span>${esc(o[1])}${o[2]?`<small>${esc(o[2])}</small>`:''}</span></label>`).join('');
 if(!f.querySelector('input[name="day"]:checked'))ds.querySelector('input').checked=true}
function build(){const n=nm.value.trim();
 const t=`Hello Dr. Chowdhry's clinic, I would like to book an appointment.\n${n?`Name: ${n}\n`:''}Clinic: ${val('clinic')}\nAbout: ${val('reason')}\nPreferred day: ${val('day')}\nVisit: ${val('visit')}`;
 msg.textContent=t;send.href=`https://wa.me/${WA}?text=${encodeURIComponent(t)}`}
f.addEventListener('change',e=>{if(e.target.name==='clinic')days();build()});nm.addEventListener('input',build);
f.addEventListener('submit',e=>e.preventDefault());
days();build();
const er=$('#bkerr');send.addEventListener('click',e=>{if(!navigator.onLine){e.preventDefault();er.hidden=false}else er.hidden=true});addEventListener('online',()=>{er.hidden=true});

const onScroll=()=>{const y=scrollY,h=document.documentElement.scrollHeight-innerHeight;prog.style.width=(y/h*100)+'%';hdr.classList.toggle('sc',y>10);if(window.__onScroll)window.__onScroll(y)};
addEventListener('scroll',()=>requestAnimationFrame(onScroll),{passive:true});addEventListener('resize',onScroll);onScroll();

}
