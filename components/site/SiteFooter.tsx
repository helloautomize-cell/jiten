import { site, whatsappUrl } from "@/lib/site-config";
/* Converted from the approved HTML preview. Edit the markup here; styles live in /styles. */
export default function SiteFooter() {
  return (
    <>
    <footer>
      <div className="wrap">
        <div className="fg">
          <div className="fb"><img src="/img/logo-healing-touch.webp" width={254} height={257} alt="Healing Touch logo" loading="lazy" /><p><a href="/doctor"><b>{site.doctor.name}</b></a><br />{site.doctor.qualifications}. MMC Reg. no. {site.doctor.regNo}</p><p>Consultations by appointment. Call <a href={site.tel}>{site.phone}</a></p>{site.clinics.map((c) => <p key={c.id}><b>{c.name}</b>, {c.address}. {c.hours}</p>)}</div>
          <div><p className="fh">Treatments</p><ul><li><a href="/piles">Piles</a></li><li><a href="/fissure">Fissure</a></li><li><a href="/fistula">Fistula</a></li><li><a href="/hernia">Hernia</a></li><li><a href="/gallstones">Gallstones</a></li><li><a href="/varicose-veins">Varicose veins</a></li><li><a href="/treatments">All treatments</a></li></ul></div>
          <div><p className="fh">Patients</p><ul><li><a href="/conditions">Condition finder</a></li><li><a href="/first-visit">Your first visit</a></li><li><a href="/first-visit#plan">Plan your visit</a></li><li><a href="/guides">Guides</a></li><li><a href="/faq">Questions patients ask</a></li><li><a href="/answers">Answer pages</a></li><li><a href="/clinics">Clinics</a></li><li><a href="/book">Book an appointment</a></li><li><a href="/book#clinics">Contact and hours</a></li><li><a href="#top" data-cko="">Cookie settings</a></li></ul></div>
          <div><p className="fh">Policies</p><ul><li><a href="/privacy">Privacy policy</a></li><li><a href="/terms">Terms of use</a></li><li><a href="/disclaimer">Medical disclaimer</a></li><li><a href="/editorial-policy">Editorial policy</a></li><li><a href="/patient-rights">Patient rights</a></li><li><a href="/appointments-refunds">Appointments and refunds</a></li><li><a href="/accessibility">Accessibility</a></li></ul></div>
</div>
        <div className="fbot"><span>© 2027 Dr. Jiten Chowdhry. This website is for patient education and does not replace a consultation.</span><span>{"Powered by "}<a href="https://www.automizemedialabs.com/" target="_blank" rel="noopener">Automize Media Labs</a></span></div>
</div>
</footer>
    <nav className="mbar" aria-label="Quick actions"><a className="p" href="/book"><svg><use href="#i-cal" /></svg>Book</a><a href={site.tel}><svg><use href="#i-call" /></svg>Call</a><a href={whatsappUrl("an appointment")} target="_blank" rel="noopener"><svg><use href="#i-wa" /></svg>WhatsApp</a></nav>
    <section className="ckb" id="ckb" role="dialog" aria-modal="false" aria-labelledby="ckh">
      <h2 id="ckh">Cookies on this site</h2>
      <p>{"We use essential storage so the site works. With your consent we would also use analytics to see which pages help patients. No advertising cookies. "}<a href="/privacy#cookies">Read more about cookies</a></p>
      <div className="ckset" id="ckset"><label><input type="checkbox" defaultChecked disabled /><span><b>Essential</b><small>Remembers your choices, such as this one and text size. Always on.</small></span></label><label><input type="checkbox" id="cka" /><span><b>Analytics</b><small>{"Anonymous counts of visits and pages, only if you switch this on. "}</small></span></label></div>
      <div className="ckrow"><button type="button" className="y" data-ck="1">Accept</button><button type="button" data-ck="0">Decline</button><button type="button" id="ckst">Settings</button></div>
</section>
    </>
  );
}
