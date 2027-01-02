/* Header menu, mobile drawer and cookie panel.
   Ported from the HTML preview as-is. It runs once in the browser after the page renders.
   Refactor into React state and hooks when this page is next changed. */
export default function init() {

/* current page in the nav, and Book buttons point at this page's own booking section */
const path = location.pathname.replace(/\/$/, '') || '/';
document.querySelectorAll('header.site a[href], .mdraw a[href]').forEach(a => {
  const h = a.getAttribute('href');
  if (h === path) a.setAttribute('aria-current', 'page');
});
document.addEventListener('click', e => { if (e.target instanceof Element && e.target.closest('[data-print]')) print(); });
(()=>{const w=document.getElementById('ddw'),b=w.querySelector('.ddb'),h=document.getElementById('hdr');let t;
const set=o=>{w.classList.toggle('open',o);b.setAttribute('aria-expanded',o)};
const fine=matchMedia('(hover:hover)').matches;
if(fine){w.addEventListener('mouseenter',()=>{clearTimeout(t);t=setTimeout(()=>set(true),90)});w.addEventListener('mouseleave',()=>{clearTimeout(t);t=setTimeout(()=>set(false),180)})}
b.addEventListener('click',()=>set(!w.classList.contains('open')));
w.addEventListener('focusout',e=>{if(!w.contains(e.relatedTarget))set(false)});
const mb=h.querySelector('.mnav'),md=document.getElementById('mdraw');
const ms=o=>{md.hidden=!o;mb.setAttribute('aria-expanded',o);mb.setAttribute('aria-label',o?'Close menu':'Open menu');document.documentElement.classList.toggle('mopen',o)};
mb.addEventListener('click',()=>ms(md.hidden));
md.addEventListener('click',e=>{if(e.target.closest('a'))ms(false)});
addEventListener('keydown',e=>{if(e.key==='Escape'){set(false);if(!md.hidden){ms(false);mb.focus()}}});
})();


(()=>{const b=document.getElementById('ckb'),a=document.getElementById('cka'),st=document.getElementById('ckst');let v=null;try{v=JSON.parse(localStorage.getItem('ck'))}catch(e){}
const load=()=>{/* analytics load here, only after consent */};
const save=x=>{try{localStorage.setItem('ck',JSON.stringify({a:x,t:Date.now()}))}catch(e){}b.classList.remove('on','st');if(x)load()};
const open=s=>{a.checked=!!(v&&v.a);b.classList.add('on');b.classList.toggle('st',!!s);st.textContent=s?'Save choices':'Settings'};
b.addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;if(t.dataset.ck){v={a:t.dataset.ck==='1'};save(v.a)}else if(t===st){if(b.classList.contains('st')){v={a:a.checked};save(v.a)}else open(1)}});
document.addEventListener('click',e=>{if(e.target.closest('[data-cko]')){e.preventDefault();open(1)}});
/* ask once the visitor starts reading, so nothing covers the page on load */
if(!v){const ask=()=>{if(scrollY<240)return;removeEventListener('scroll',ask);if(!v&&!b.classList.contains('on'))open(0)};addEventListener('scroll',ask,{passive:true})}else if(v.a)load()})();

/* contact events for gtag or the dataLayer, and the page name in each WhatsApp message */
(()=>{const names={'/':'Home','/doctor':'Doctor profile'},page=names[path]||document.title.split(' | ')[0];
const track=(event,el)=>{const data={page_path:location.pathname,link_text:(el.textContent||'').trim().slice(0,60)};if(typeof window.gtag==='function')window.gtag('event',event,data);else(window.dataLayer=window.dataLayer||[]).push({event,...data})};
const onClick=e=>{if(e.type==='auxclick'&&e.button!==1)return;const a=e.target instanceof Element&&e.target.closest('a[href]');if(!a)return;const h=a.href;
 if(h.startsWith('https://wa.me/')){const u=new URL(h),t=u.searchParams.get('text')||'';if(!t.includes('\nPage: '))a.href=`${u.origin}${u.pathname}?text=${encodeURIComponent(`${t}\nPage: ${page}`)}`;if(a.id!=='bksend')track('click_whatsapp',a);else if(navigator.onLine)track('form_submit',a)}
 else if(h.startsWith('tel:')){if(!/^tel:1\d\d$/.test(h))track('click_call',a)}
 else if(a.origin===location.origin&&a.pathname==='/book'&&path!=='/book')track('book_click',a)};
document.addEventListener('click',onClick,true);document.addEventListener('auxclick',onClick,true)})();

}
