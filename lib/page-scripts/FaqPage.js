import { site } from "@/lib/site-config";

/* Interactive behaviour for the questions hub: shared shell bits plus the live question search. */
export default function init() {

const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const WA=site.whatsapp;
const wa=t=>`https://wa.me/${WA}?text=${encodeURIComponent('Hello Dr. Chowdhry\'s clinic, I would like to ask about '+t+'.')}`;

/* text size */
const aN=$('#aN'),aB=$('#aB');
aN.addEventListener('click',()=>{document.body.classList.remove('big');aN.setAttribute('aria-pressed','true');aB.setAttribute('aria-pressed','false')});
aB.addEventListener('click',()=>{document.body.classList.add('big');aB.setAttribute('aria-pressed','true');aN.setAttribute('aria-pressed','false')});

const prog=$('#prog'),hdr=$('#hdr');
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px',threshold:.08});
$$('.rv,.wipe').forEach(el=>io.observe(el));
requestAnimationFrame(()=>setTimeout(()=>$('#th').classList.add('go'),60));
$$('a.wa').forEach(a=>{a.href=wa(a.dataset.t);a.target='_blank';a.rel='noopener'});

/* live search across all questions */
const q=$('#fq-q'),none=$('#fnone'),groups=$$('.fgroup');
const norm=s=>s.toLowerCase().trim();
if(q)q.addEventListener('input',()=>{
  const needle=norm(q.value);let hits=0;
  groups.forEach(g=>{
    let gh=0;
    g.querySelectorAll('details').forEach(d=>{
      const text=norm(d.textContent);
      const show=!needle||text.includes(needle);
      d.classList.toggle('fhide',!show);
      if(show){gh++;if(needle)hits++}
    });
    g.classList.toggle('fhide',gh===0);
  });
  if(!needle)hits=1;
  none.hidden=hits>0;
});

const onScroll=()=>{const y=scrollY,h=document.documentElement.scrollHeight-innerHeight;prog.style.width=(y/h*100)+'%';hdr.classList.toggle('sc',y>10)};
addEventListener('scroll',()=>requestAnimationFrame(onScroll),{passive:true});addEventListener('resize',onScroll);onScroll();

}
