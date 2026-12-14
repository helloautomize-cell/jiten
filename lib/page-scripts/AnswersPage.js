import { site } from "@/lib/site-config";

export default function init() {
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => [...document.querySelectorAll(s)];
  const wa = (t) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Hello Dr. Chowdhry's clinic, I would like to ask about " + t + ".")}`;

  const aN = $('#aN'), aB = $('#aB');
  aN.addEventListener('click', () => { document.body.classList.remove('big'); aN.setAttribute('aria-pressed', 'true'); aB.setAttribute('aria-pressed', 'false'); });
  aB.addEventListener('click', () => { document.body.classList.add('big'); aB.setAttribute('aria-pressed', 'true'); aN.setAttribute('aria-pressed', 'false'); });

  const prog = $('#prog'), hdr = $('#hdr');
  const io = new IntersectionObserver((entries) => entries.forEach((entry) => {
    if (entry.isIntersecting) { entry.target.classList.add('in'); io.unobserve(entry.target); }
  }), { rootMargin: '0px 0px -8% 0px', threshold: .08 });
  $$('.rv,.wipe').forEach((el) => io.observe(el));
  requestAnimationFrame(() => setTimeout(() => $('#th')?.classList.add('go'), 60));
  $$('a.wa').forEach((a) => { a.href = wa(a.dataset.t); a.target = '_blank'; a.rel = 'noopener'; });

  const q = $('#aq'), none = $('#anone'), cards = $$('.anscard');
  if (q) q.addEventListener('input', () => {
    const needle = q.value.trim().toLowerCase();
    let count = 0;
    cards.forEach((card) => {
      const show = !needle || card.textContent.toLowerCase().includes(needle);
      card.hidden = !show;
      if (show) count++;
    });
    none.hidden = count > 0;
  });

  const onScroll = () => {
    const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
    prog.style.width = (y / h * 100) + '%';
    hdr.classList.toggle('sc', y > 10);
  };
  addEventListener('scroll', () => requestAnimationFrame(onScroll), { passive: true });
  addEventListener('resize', onScroll);
  onScroll();
}
