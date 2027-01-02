import type { CSSProperties } from "react";
import { site, whatsappUrl } from "@/lib/site-config";
import { clinicHours, homeFaqs, locsHtml, photoDotsHtml, photosHtml, pinsHtml, servicesHtml, visitHtml, weekHtml } from "@/content/seo/home";
/* Converted from the approved HTML preview. Edit the markup here; styles live in /styles. */
export default function HomePage() {
  return (
    <>
    <section className="hero hx" id="hero">
      <div className="wrap hgrid">
        <div className="hxl">
          <span className="status" id="status"><i /><span id="statusT">{"Checking today's hours"}</span></span>
          <h1 id="h1">{"General, laparoscopic and laser surgeon in "}<em>Mumbai</em></h1>
          <p className="lead">{"28 years of experience as a general, laparoscopic and laser proctology surgeon in Mumbai. You speak to "}<b>Dr. Jiten Chowdhry himself</b>{", in a private room, at his Healing Touch clinics. "}</p>
          <div className="hrow"><a className="btn b1" href={whatsappUrl("booking an appointment")} target="_blank" rel="noopener"><svg><use href="#i-wa" /></svg>Book on WhatsApp</a><a className="btn b2" href="#finder">{"Find what's bothering you"}<svg><use href="#i-arrow" /></svg></a></div>
          <div className="hxq"><small>Most people come in for</small><nav aria-label="Common conditions"><a href="/piles"><svg><use href="#t-piles" /></svg>Piles</a><a href="/fissure"><svg><use href="#t-fissure" /></svg>Fissure</a><a href="/fistula"><svg><use href="#t-fistula" /></svg>Fistula</a><a href="/hernia"><svg><use href="#t-hernia" /></svg>Hernia</a><a href="/gallstones"><svg><use href="#t-gall" /></svg>Gallstones</a><a href="/varicose-veins"><svg><use href="#t-vein" /></svg>Varicose veins</a></nav></div>
</div>
        <div className="hxr rv" style={{ "--d": ".35s" } as CSSProperties}>
          <div className="hxbg" aria-hidden="true"><svg viewBox="0 0 400 400"><circle cx="200" cy="200" r="150" fill="none" stroke="#C8DD4F" strokeWidth="1" strokeDasharray="2 8" /><circle cx="200" cy="200" r="196" fill="none" stroke="#C8DD4F" strokeWidth="1" opacity=".5" /></svg></div>
          <figure className="hxp"><img src="/img/dr-jiten-chowdhry-general-laser-surgeon-mumbai.webp" width={1200} height={1200} alt="Dr. Jiten Chowdhry, general and laser surgeon in Mumbai" fetchPriority="high" /><figcaption><b>Dr. Jiten Chowdhry</b><span>MBBS, MS (General Surgery), FMAS, FICS (USA)</span><span className="hxreg">MMC Reg. no. 31744</span></figcaption></figure>
</div>
</div>
      <div className="wrap"><div className="hxs rv">
          <div><b>3</b><span>clinics in Bhandup, Mulund and Ghatkopar</span></div>
          <div><b>11</b><span>conditions treated, from piles to hernia</span></div>
          <div><b>Day care</b><span>laser and keyhole options, home the same day for many</span></div>
          <div><b>1 surgeon</b><span>who sees you at every visit</span></div>
</div></div>
      <div className="mq">
        <div className="t">
          <span>MBBS and MS, IMS-BHU, 1998</span><span>Fellowship in Minimal Access Surgery</span><span>FICS (USA)</span><span>FIAGES</span><span>FALS (Hernia)</span><span>Trained at Tata Memorial, KEM and Sion hospitals</span><span>Member, Association of Surgeons of India</span><span>Member, AMASI</span><span>Speaker, WORLDCON 2025, Kochi</span>
          <span aria-hidden="true">MBBS and MS, IMS-BHU, 1998</span><span aria-hidden="true">Fellowship in Minimal Access Surgery</span><span aria-hidden="true">FICS (USA)</span><span aria-hidden="true">FIAGES</span><span aria-hidden="true">FALS (Hernia)</span><span aria-hidden="true">Trained at Tata Memorial, KEM and Sion hospitals</span><span aria-hidden="true">Member, Association of Surgeons of India</span><span aria-hidden="true">Member, AMASI</span><span aria-hidden="true">Speaker, WORLDCON 2025, Kochi</span>
</div>
</div>
</section>
    <section className="band">
      <div className="wrap">
        <div className="sh">
          <div className="rv"><span className="eye">Why patients come here</span><h2>{"A private room and a surgeon who "}<em>explains</em></h2></div>
          <p className="rv" style={{ "--d": ".15s" } as CSSProperties}>Many people live with bleeding, pain or a lump for months because they feel shy to talk about it. The clinic makes that first talk easy.</p>
</div>
        <div className="bento">
          <div className="tile t-a rv">
            <svg className="door" viewBox="0 0 300 300" aria-hidden="true" fill="none" stroke="#C8DD4F" strokeWidth="1.6" strokeLinecap="round"><path d="M90 270V80a60 60 0 0 1 120 0v190" opacity=".9" /><path d="M110 270V92a40 40 0 0 1 80 0v178" opacity=".5" /><circle cx="176" cy="180" r="5" fill="#C8DD4F" /><path d="M40 270h220" opacity=".6" /><path d="M150 40v-20M120 46l-8-16M180 46l8-16" opacity=".6" /></svg>
            <div className="big">1:1</div>
            <div><h3>{"Every consultation is with Dr. Chowdhry "}<em>himself</em>.</h3><p>You describe the problem once, to the person who will examine you and, if needed, operate.</p></div>
</div>
          <div className="tile t-b rv" style={{ "--d": ".1s" } as CSSProperties}><div className="ic"><svg><use href="#i-lock" /></svg></div><h3>Privacy before anything else</h3><p>Separate consultation rooms, a chaperone on request and no questions in the waiting area.</p></div>
          <div className="tile t-c rv" style={{ "--d": ".2s" } as CSSProperties}><div className="ic"><svg><use href="#i-path" /></svg></div><h3>Options, explained in plain words</h3><p>Not every problem needs surgery. Diet, medicines and simple procedures are discussed first where they fit.</p></div>
          <div className="tile t-d rv"><div className="ic"><svg><use href="#i-scope" /></svg></div><h3>Tests under one roof</h3><p>{"Proctoscopy and endoscopy at the clinic, so you are not sent across the city. "}</p></div>
          <div className="tile t-e rv" style={{ "--d": ".1s" } as CSSProperties}><div className="ic"><svg><use href="#i-team" /></svg></div><h3>A team you will see again</h3><p>The same nurses and doctors follow you from the first visit to the last dressing.</p></div>
          <div className="tile t-f rv" style={{ "--d": ".2s" } as CSSProperties}><div className="ic"><svg><use href="#i-chat" /></svg></div><h3>Follow up on WhatsApp</h3><p>Questions after surgery go to the clinic number and are answered in clinic hours.</p></div>
</div>
</div>
</section>
    <section className="band alt" id="story">
      <div className="wrap">
        <div className="sh"><div className="rv"><span className="eye">Your first visit</span><h2>{"What happens at your "}<em>first visit</em></h2></div><p className="rv" style={{ "--d": ".15s" } as CSSProperties}>{"See what happens in the consultation room. Tap a step, or let it play. Most first visits take about twenty minutes. "}</p></div>
        <div className="jr rv" id="jr" data-k="0">
          <div className="jtabs" role="tablist" aria-label="Consultation steps">
            <button role="tab" aria-selected="true" aria-controls="jp0" id="jt0" data-k="0"><small>Step 01 · about 8 min</small><b>He listens</b><i /></button>
            <button role="tab" aria-selected="false" aria-controls="jp1" id="jt1" data-k="1" tabIndex={-1}><small>Step 02 · about 5 min</small><b>A gentle look</b><i /></button>
            <button role="tab" aria-selected="false" aria-controls="jp2" id="jt2" data-k="2" tabIndex={-1}><small>Step 03 · about 7 min</small><b>A clear plan</b><i /></button>
</div>
          <div className="jbody">
            <div className="jview" aria-hidden="true">
              <div className="jpan">
                <svg viewBox="0 0 1800 460" preserveAspectRatio="xMidYMax meet" fill="none" strokeLinecap="round" strokeLinejoin="round"><rect x="0" y="0" width="1800" height="322" fill="#F4F1E6" /><rect x="0" y="322" width="1800" height="138" fill="#E6EDE1" /><path d="M0 322 H1800" stroke="#D6DED3" strokeWidth="2" /><g stroke="#D6DED3" strokeWidth="2"><rect x="440" y="60" width="120" height="150" rx="60" fill="#fff" /><path d="M500 60 V210 M440 140 H560" /></g><rect x="1040" y="70" width="110" height="80" rx="8" fill="#fff" stroke="#D6DED3" strokeWidth="2" /><path d="M1056 120 l18-20 16 14 22-24 22 30" stroke="#8DB39A" strokeWidth="2.5" /><g className="z z0"><ellipse cx="300" cy="392" rx="230" ry="34" fill="#DCE8D8" /><rect x="262" y="300" width="76" height="10" rx="5" fill="#17262E" /><path d="M300 310 V384 M276 384 H324" stroke="#17262E" strokeWidth="5" /><rect x="282" y="284" width="36" height="16" rx="4" fill="#C8DD4F" /><path d="M130 384 V300 M130 330 H222 V384 M222 384 V330" stroke="#17262E" strokeWidth="5" /><rect x="118" y="214" width="20" height="120" rx="10" fill="#17262E" /><path d="M150 330 C140 270 150 222 176 214 C202 210 214 240 212 290 L210 330Z" fill="#fff" stroke="#17262E" strokeWidth="3" /><path d="M178 216 L184 250 L190 216" stroke="#0A7A45" strokeWidth="4" /><path d="M206 326 C230 326 246 330 250 380" stroke="#17262E" strokeWidth="12" /><path d="M246 384 H264" stroke="#17262E" strokeWidth="8" /><circle cx="180" cy="180" r="26" fill="#E9C9A8" stroke="#17262E" strokeWidth="3" /><path d="M156 172 C158 150 200 146 204 170" fill="#2B3D45" /><path d="M200 262 l34 -8 4 18 -34 8z" fill="#fff" stroke="#17262E" strokeWidth="2.5" /><path d="M212 264 l16-4" stroke="#0A7A45" strokeWidth="2" /><path d="M470 384 V300 M470 330 H378 V384" stroke="#17262E" strokeWidth="5" /><rect x="462" y="214" width="20" height="120" rx="10" fill="#17262E" /><path d="M450 330 C460 270 450 222 424 214 C398 210 386 240 388 290 L390 330Z" fill="#8DB39A" stroke="#17262E" strokeWidth="3" /><path d="M394 326 C370 326 354 330 350 380" stroke="#2B3D45" strokeWidth="12" /><path d="M354 384 H336" stroke="#17262E" strokeWidth="8" /><circle cx="420" cy="180" r="26" fill="#D9AE88" stroke="#17262E" strokeWidth="3" /><path d="M396 176 C394 150 446 148 444 176 C440 164 404 164 396 176Z" fill="#17262E" /><g className="pop" style={{ "--o": "0" } as CSSProperties}><path d="M430 110 h110 a16 16 0 0 1 16 16 v26 a16 16 0 0 1 -16 16 h-84 l-18 16 v-16 h-8 a16 16 0 0 1 -16 -16 v-26 a16 16 0 0 1 16 -16z" fill="#fff" stroke="#17262E" strokeWidth="2.5" /><circle className="tdot" cx="466" cy="139" r="5" fill="#0A7A45" /><circle className="tdot" cx="486" cy="139" r="5" fill="#0A7A45" /><circle className="tdot" cx="506" cy="139" r="5" fill="#0A7A45" /></g><g className="pop" style={{ "--o": "1" } as CSSProperties}><path d="M60 92 h120 a16 16 0 0 1 16 16 v30 a16 16 0 0 1 -16 16 h-8 v16 l-18 -16 h-94 a16 16 0 0 1 -16 -16 v-30 a16 16 0 0 1 16 -16z" fill="#C8DD4F" stroke="#0F3B35" strokeWidth="2.5" /><path d="M68 116 h96 M68 132 h62" stroke="#0F3B35" strokeWidth="3" /></g><g className="pop" style={{ "--o": "2" } as CSSProperties}><rect x="250" y="60" width="150" height="34" rx="17" fill="#0F3B35" /><text x="325" y="82" textAnchor="middle" fontFamily="Manrope" fontWeight="700" fontSize="14" fill="#F4F1E6">In your own words</text></g><path d="M570 384 h-40 l6 -46 h28z" fill="#0A7A45" /><path d="M550 338 C540 300 520 290 512 280 M550 338 C552 300 566 282 580 272 M550 338 C548 310 548 296 550 270" stroke="#3F6E58" strokeWidth="4" /></g><g className="z z1"><ellipse cx="900" cy="396" rx="240" ry="30" fill="#DCE8D8" /><path d="M680 70 H1100" stroke="#17262E" strokeWidth="5" /><path d="M800 70 V44 M940 70 V44" stroke="#17262E" strokeWidth="3" /><rect x="760" y="300" width="300" height="34" rx="14" fill="#fff" stroke="#17262E" strokeWidth="3" /><path d="M760 300 c0-30 20-40 46-40 h20 v40" fill="#ECF2E8" stroke="#17262E" strokeWidth="3" /><path d="M790 334 V390 M1030 334 V390" stroke="#17262E" strokeWidth="6" /><path d="M820 334 h180" stroke="#D6DED3" strokeWidth="3" /><path d="M870 70 V120 L930 150" stroke="#17262E" strokeWidth="4" /><path d="M914 140 l36 -10 10 26 -36 10z" fill="#17262E" /><path className="glow" d="M936 160 L880 300 H1020 Z" fill="#C8DD4F" opacity=".28" /><g className="curtain"><rect x="684" y="72" width="330" height="260" fill="#8DB39A" opacity=".92" /><path d="M714 76 V330 M754 76 V330 M794 76 V330 M834 76 V330 M874 76 V330 M914 76 V330 M954 76 V330 M994 76 V330" stroke="#7FA38A" strokeWidth="3" /></g><circle cx="1110" cy="150" r="24" fill="#E9C9A8" stroke="#17262E" strokeWidth="3" /><path d="M1088 144 C1090 122 1130 118 1134 142" fill="#2B3D45" /><path d="M1078 300 C1074 230 1084 186 1110 180 C1136 186 1146 230 1142 300Z" fill="#fff" stroke="#17262E" strokeWidth="3" /><path d="M1094 300 V384 M1126 300 V384" stroke="#2B3D45" strokeWidth="12" /><path d="M1084 220 C1060 240 1050 250 1040 252" stroke="#fff" strokeWidth="12" /><path d="M1084 220 C1060 240 1050 250 1040 252" stroke="#17262E" strokeWidth="3" opacity=".0" /><circle cx="1036" cy="252" r="7" fill="#E9C9A8" stroke="#17262E" strokeWidth="2.5" /><g className="pop" style={{ "--o": "1" } as CSSProperties}><circle cx="660" cy="190" r="22" fill="#D9AE88" stroke="#17262E" strokeWidth="3" /><path d="M638 186 C636 162 684 160 682 186 C678 176 644 176 638 186Z" fill="#17262E" /><path d="M632 320 C630 260 640 222 660 216 C680 222 690 260 688 320Z" fill="#0A7A45" stroke="#17262E" strokeWidth="3" /><path d="M644 320 V384 M676 320 V384" stroke="#2B3D45" strokeWidth="10" /></g><g className="pop" style={{ "--o": "2" } as CSSProperties}><rect x="616" y="100" width="190" height="34" rx="17" fill="#0F3B35" /><text x="711" y="122" textAnchor="middle" fontFamily="Manrope" fontWeight="700" fontSize="14" fill="#F4F1E6">Chaperone on request</text></g><g className="pop" style={{ "--o": "3" } as CSSProperties}><rect x="1012" y="170" width="160" height="34" rx="17" fill="#C8DD4F" /><text x="1092" y="192" textAnchor="middle" fontFamily="Manrope" fontWeight="700" fontSize="14" fill="#0F3B35">Each step explained</text></g></g><g className="z z2"><ellipse cx="1500" cy="396" rx="240" ry="30" fill="#DCE8D8" /><rect x="1380" y="286" width="250" height="14" rx="6" fill="#17262E" /><path d="M1400 300 V390 M1610 300 V390" stroke="#17262E" strokeWidth="6" /><rect x="1420" y="196" width="130" height="86" rx="8" fill="#0F3B35" /><path d="M1485 282 v-6" stroke="#17262E" strokeWidth="6" /><path className="draw" style={{ "--l": "120", "--o": "0" } as CSSProperties} d="M1440 260 C1460 236 1476 252 1490 230 S1520 226 1532 214" stroke="#C8DD4F" strokeWidth="3" /><circle cx="1330" cy="166" r="24" fill="#E9C9A8" stroke="#17262E" strokeWidth="3" /><path d="M1308 160 C1310 138 1350 134 1354 158" fill="#2B3D45" /><path d="M1300 300 C1296 240 1306 202 1330 196 C1356 202 1364 240 1360 300Z" fill="#fff" stroke="#17262E" strokeWidth="3" /><path d="M1316 300 V384 M1346 300 V384" stroke="#2B3D45" strokeWidth="12" /><path d="M1354 222 C1380 214 1400 206 1418 214" stroke="#fff" strokeWidth="12" /><circle cx="1420" cy="214" r="7" fill="#E9C9A8" stroke="#17262E" strokeWidth="2.5" /><path d="M1700 384 V300 M1700 330 H1612 V384" stroke="#17262E" strokeWidth="5" /><path d="M1690 330 C1700 270 1690 222 1664 214 C1638 210 1626 240 1628 290 L1630 330Z" fill="#8DB39A" stroke="#17262E" strokeWidth="3" /><circle cx="1660" cy="180" r="26" fill="#D9AE88" stroke="#17262E" strokeWidth="3" /><path d="M1636 176 C1634 150 1686 148 1684 176 C1680 164 1644 164 1636 176Z" fill="#17262E" /><g className="pop" style={{ "--o": "0" } as CSSProperties}><rect x="1250" y="40" width="210" height="130" rx="16" fill="#fff" stroke="#17262E" strokeWidth="2.5" /><text x="1272" y="70" fontFamily="IBM Plex Mono" fontSize="12" letterSpacing="1.5" fill="#0A7A45">YOUR PLAN</text><path className="draw" style={{ "--l": "40", "--o": "1" } as CSSProperties} d="M1272 92 l6 6 12 -12" stroke="#0A7A45" strokeWidth="3" /><path d="M1302 92 h130" stroke="#D6DED3" strokeWidth="6" /><path className="draw" style={{ "--l": "40", "--o": "2" } as CSSProperties} d="M1272 118 l6 6 12 -12" stroke="#0A7A45" strokeWidth="3" /><path d="M1302 118 h100" stroke="#D6DED3" strokeWidth="6" /><path className="draw" style={{ "--l": "40", "--o": "3" } as CSSProperties} d="M1272 144 l6 6 12 -12" stroke="#0A7A45" strokeWidth="3" /><path d="M1302 144 h116" stroke="#D6DED3" strokeWidth="6" /></g><g className="pop" style={{ "--o": "3" } as CSSProperties}><rect x="1580" y="60" width="130" height="110" rx="14" fill="#C8DD4F" stroke="#0F3B35" strokeWidth="2.5" /><path d="M1580 92 h130" stroke="#0F3B35" strokeWidth="2.5" /><text x="1645" y="82" textAnchor="middle" fontFamily="IBM Plex Mono" fontSize="12" letterSpacing="1.5" fill="#0F3B35">FOLLOW-UP</text><text x="1645" y="142" textAnchor="middle" fontFamily="Instrument Serif" fontSize="44" fill="#0F3B35">14</text></g></g></svg>
</div>
              <div className="clock"><svg viewBox="0 0 22 22"><circle cx="11" cy="11" r="9.5" fill="#fff" stroke="#17262E" strokeWidth="1.5" /><path className="hand" id="hand" d="M11 11 V4.5" stroke="#0A7A45" strokeWidth="2" strokeLinecap="round" /><circle cx="11" cy="11" r="1.5" fill="#17262E" /></svg><span id="jclock">Minute 0 to 8</span></div>
</div>
            <div className="jtext">
              <div className="jp on" role="tabpanel" id="jp0" aria-labelledby="jt0"><div className="n">01</div><h3>{"He listens "}<em>first</em>.</h3><p>You explain what you have noticed, for how long, and what you have already tried. Nothing is too small or too awkward to mention.</p>
                <ul><li style={{ "--o": "0" } as CSSProperties}><svg><use href="#i-chat" /></svg>Your symptoms, in your own words</li><li style={{ "--o": "1" } as CSSProperties}><svg><use href="#i-path" /></svg>Bowel habits, diet and work routine</li><li style={{ "--o": "2" } as CSSProperties}><svg><use href="#i-cal" /></svg>Earlier reports and medicines</li></ul>
                <div className="ask"><b>You can ask</b>"Could this be something serious?" He will tell you honestly what he thinks, and why.</div></div>
              <div className="jp" role="tabpanel" id="jp1" aria-labelledby="jt1" hidden><div className="n">02</div><h3>{"A gentle, private "}<em>look</em>.</h3><p>Dr. Chowdhry explains each step before he does it. Most anorectal problems can be seen in a short examination in the clinic room.</p>
                <ul><li style={{ "--o": "0" } as CSSProperties}><svg><use href="#i-lock" /></svg>Behind a curtain, with a chaperone if you wish</li><li style={{ "--o": "1" } as CSSProperties}><svg><use href="#i-scope" /></svg>Proctoscopy or scans only when they change the plan</li><li style={{ "--o": "2" } as CSSProperties}><svg><use href="#i-team" /></svg>What he finds, shown and explained</li></ul>
                <div className="ask"><b>You can ask</b>"Will this hurt?" Most examinations cause mild discomfort at most, and you can ask him to stop at any time.</div></div>
              <div className="jp" role="tabpanel" id="jp2" aria-labelledby="jt2" hidden><div className="n">03</div><h3>{"A plan you "}<em>understand</em>.</h3><p>You leave knowing what the problem is, what the choices are, and what each one means for your work and family.</p>
                <ul><li style={{ "--o": "0" } as CSSProperties}><svg><use href="#i-path" /></svg>Simple measures first, where they are enough</li><li style={{ "--o": "1" } as CSSProperties}><svg><use href="#i-hernia" /></svg>If a procedure helps: what it involves, and recovery time</li><li style={{ "--o": "2" } as CSSProperties}><svg><use href="#i-cal" /></svg>A written plan and a follow-up date</li></ul>
                <div className="ask"><b>You can ask</b>"When can I go back to work?" You get a personal estimate before you decide anything.</div></div>
</div>
</div>
          <div className="jfoot"><span>Arrive</span><span className="tl"><i id="jtl" /></span><span>Leave with a plan</span><button type="button" id="jplay" aria-pressed="false">Pause</button></div>
</div>
</div>
</section>
    <section className="band dark" id="explain">
      <div className="wrap">
        <span className="eye rv">Often confused</span>
        <h2 className="rv">{"Piles, fissure and fistula are three "}<em>different</em>{" problems"}</h2>
        <p className="lead rv" style={{ "--d": ".1s", marginTop: "20px" } as CSSProperties}>They happen in the same small area, and people often call them all piles. Each one needs different care, so the examination matters.</p>
        <div className="exp">
          <div className="fig2 rv" id="fig" data-k="piles" aria-hidden="true">
            <svg viewBox="0 0 600 600" fill="none" strokeLinecap="round"><use href="#xsBase" /><g className="hl k-piles"><use href="#xsPiles" /><path d="M346 340 L420 300" stroke="#C8DD4F" strokeWidth="1.4" /><text className="lbh" x="424" y="298">internal piles</text><path d="M232 520 L170 560" stroke="#C8DD4F" strokeWidth="1.4" /><text className="lbh" x="60" y="575">external pile</text></g><g className="hl k-fissure"><use href="#xsFissure" /><text className="lbh" x="420" y="478">a small tear,</text><text className="lbh" x="420" y="495">magnified</text></g><g className="hl k-fistula"><use href="#xsFistula" /><path d="M256 372 L200 300" stroke="#C8DD4F" strokeWidth="1.4" /><text className="lbh" x="62" y="296">inner opening</text><text className="lbh" x="62" y="430">old abscess</text><path d="M150 434 L162 458" stroke="#C8DD4F" strokeWidth="1.4" /><text className="lbh" x="62" y="575">opening on the skin</text><path d="M110 560 L114 530" stroke="#C8DD4F" strokeWidth="1.4" /></g><g className="base-labels"><text className="lb" x="300" y="14" textAnchor="middle">rectum</text><path d="M215 200 L150 180" stroke="#F4F1E6" strokeOpacity=".5" strokeWidth="1" /><text className="lb" x="56" y="176">internal</text><text className="lb" x="56" y="192">sphincter</text><path d="M420 330 L470 262" stroke="#F4F1E6" strokeOpacity=".5" strokeWidth="1" /><text className="lb" x="464" y="242">external</text><text className="lb" x="464" y="258">sphincter</text><path d="M258 384 L150 384" stroke="#F4F1E6" strokeOpacity=".5" strokeWidth="1" /><text className="lb" x="56" y="380">dentate</text><text className="lb" x="56" y="396">line</text></g></svg>
</div>
          <div>
            <div className="tabs" role="tablist" aria-label="Condition">
              <button role="tab" aria-selected="true" aria-controls="p-piles" id="t-piles" data-k="piles">Piles</button>
              <button role="tab" aria-selected="false" aria-controls="p-fissure" id="t-fissure" data-k="fissure" tabIndex={-1}>Fissure</button>
              <button role="tab" aria-selected="false" aria-controls="p-fistula" id="t-fistula" data-k="fistula" tabIndex={-1}>Fistula</button>
</div>
            <div className="meter" role="img" aria-label="Typical bleeding, pain and discharge">
              <div><small>Bleeding</small><span data-m="b"><i /><i /><i /></span><em id="mb" /></div>
              <div><small>Pain</small><span data-m="p"><i /><i /><i /></span><em id="mp" /></div>
              <div><small>Discharge</small><span data-m="d"><i /><i /><i /></span><em id="md" /></div>
</div>
            <p className="note" style={{ margin: "0 0 22px" } as CSSProperties}>Typical pattern only. Every patient is different.</p>
            <div className="pane on" role="tabpanel" id="p-piles" aria-labelledby="t-piles"><h3>Swollen cushions of blood vessels</h3><p>Everyone has soft cushions inside the anal canal. When they swell and slip, they are called piles or haemorrhoids.</p><dl><dt>You may notice</dt><dd>Bright red blood on the paper or in the pan, usually without pain. A soft lump that comes out and goes back.</dd><dt>Often linked to</dt><dd>Constipation, straining, long hours sitting, pregnancy.</dd><dt>Care ranges from</dt><dd>Fibre, water and medicines, to clinic procedures, to laser or conventional surgery for larger piles.</dd></dl><a className="btn bl" href={whatsappUrl("piles")} target="_blank" rel="noopener"><svg><use href="#i-wa" /></svg>Ask about piles</a></div>
            <div className="pane" role="tabpanel" id="p-fissure" aria-labelledby="t-fissure" hidden><h3>A small tear at the opening</h3><p>A fissure is a small cut in the lining of the anus, usually after passing a hard stool. The muscle around it then tightens, which keeps it from healing.</p><dl><dt>You may notice</dt><dd>Sharp, cutting pain while passing stool, and a burning ache that can last an hour or more. A streak of blood.</dd><dt>Often linked to</dt><dd>Hard stools, constipation, sometimes diarrhoea.</dd><dt>Care ranges from</dt><dd>Stool softeners, sitz baths and ointments, to a small procedure when a fissure does not heal.</dd></dl><a className="btn bl" href={whatsappUrl("fissure")} target="_blank" rel="noopener"><svg><use href="#i-wa" /></svg>Ask about fissure</a></div>
            <div className="pane" role="tabpanel" id="p-fistula" aria-labelledby="t-fistula" hidden><h3>A tunnel under the skin</h3><p>A fistula is a small passage between the inside of the anal canal and the skin outside. It usually follows an abscess, a pus-filled swelling near the anus.</p><dl><dt>You may notice</dt><dd>A small opening near the anus that leaks pus or blood, with swelling and pain that come and go.</dd><dt>Often linked to</dt><dd>An earlier abscess. Less often, other bowel conditions.</dd><dt>Care</dt><dd>A fistula needs a procedure. The aim is to close the tunnel while protecting the muscle that controls the bowel.</dd></dl><a className="btn bl" href={whatsappUrl("fistula")} target="_blank" rel="noopener"><svg><use href="#i-wa" /></svg>Ask about fistula</a></div>
            <p className="note">This explainer is general information, not a diagnosis. Bleeding from the back passage should always be checked by a doctor.</p>
</div>
</div>
</div>
</section>
    <section className="band" id="finder">
      <div className="wrap">
        <div className="sh"><div className="rv"><span className="eye">Start with what you feel</span><h2>{"What is "}<em>bothering</em>{" you?"}</h2></div><p className="rv" style={{ "--d": ".15s" } as CSSProperties}>{"Choose the closest match, or tap the body map. We'll show where it usually leads. Dr. Chowdhry confirms the cause after examining you."}</p></div>
        <div className="fd">
          <div className="syms rv" role="group" aria-label="Symptoms" id="syms" />
          <div className="bm rv" style={{ "--d": ".15s" } as CSSProperties}>
            <div className="stage">
              <svg viewBox="0 0 420 470" id="bmap"><defs><filter id="blur8" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="8" /></filter></defs><text className="vw" x="120" y="22" textAnchor="middle">FRONT</text><text className="vw" x="320" y="96" textAnchor="middle">BACK</text><g transform="translate(20 10)"><use href="#bodyG" fill="#fff" stroke="#17262E" strokeWidth="1.6" /><use href="#organs" opacity=".9" /></g><g transform="translate(250 110) scale(.7)"><use href="#bodyG" fill="#fff" stroke="#17262E" strokeWidth="2.2" /><use href="#backMarks" /></g><g id="zones" /><g id="hots" /></svg>
</div>
            <div className="ans" id="ans" aria-live="polite" />
</div>
</div>
        <div className="sh" style={{ marginBottom: "34px" } as CSSProperties}><div className="rv"><span className="eye">Treatments</span><h2>{"What Dr. Chowdhry "}<em>treats</em>.</h2></div><p className="rv" style={{ "--d": ".15s" } as CSSProperties}>Each treatment starts with the same calm consultation. Surgery is one option, and it is not always needed.</p></div>
        <div id="services" className="svc2" dangerouslySetInnerHTML={{ __html: servicesHtml }} />
        <div className="rv" style={{ marginTop: "30px", display: "flex", justifyContent: "center" } as CSSProperties}><a className="btn b2" href="/treatments">See all 11 treatments<svg><use href="#i-arrow" /></svg></a></div>
</div>
</section>
    <section className="band alt" id="clinic">
      <div className="wrap">
        <div className="sh"><div className="rv"><span className="eye">The clinics</span><h2>{"Our clinics in "}<em>Mumbai</em></h2></div><p className="rv" style={{ "--d": ".15s" } as CSSProperties}>{"Healing Touch clinics in Bhandup, Mulund and Ghatkopar, close to the Eastern Express Highway and the Central line. "}</p></div>
        <div className="cb">
          <div className="c-photo rv"><img src="/img/clinic-exterior.webp" width={1100} height={619} alt="Entrance of Sigma Hospital in Mulund West with its signboard" loading="lazy" id="par" /><div className="cap"><span>Sigma Hospital entrance, Mulund West</span><span>{"Lift access "}</span></div></div>
          <div className="c-hours rv">
            <div className="mini"><p>Consulting hours</p></div>
            <h3 id="hTitle">{clinicHours[0].full}</h3>
            <div className="loc" role="group" aria-label="Clinic" id="locs" dangerouslySetInnerHTML={{ __html: locsHtml(0) }} />
            <div className="week" id="week" dangerouslySetInnerHTML={{ __html: weekHtml(0) }} />
            <div className="addr" id="addr">{clinicHours[0].a}</div>
</div>
          <div className="c-fac rv"><div className="mini"><p>Under one roof</p></div><ul><li>Consultation and examination rooms</li><li>Operation theatre with day-care beds</li><li>Endoscopy and colonoscopy</li><li>Ultrasound and lab tests</li><li>Pharmacy</li></ul></div>
          <div className="c-ph2 rv" style={{ "--d": ".1s" } as CSSProperties}><img src="/img/room-consult2.webp" width={1100} height={733} alt="The consultation room, one patient at a time" loading="lazy" /><div className="cap"><span>The consultation room</span><span>One patient at a time</span></div></div>
          <div className="c-quote rv" style={{ "--d": ".2s" } as CSSProperties}><q>{"\"Most patients wait far too long because they feel "}<em>embarrassed</em>. I would rather see you early."</q><small>{"Dr. Jiten Chowdhry "}</small></div>
</div>
</div>
</section>
    <section className="band" id="doctor">
      <div className="wrap doc">
        <div className="dphoto rv">
          <div className="pf"><img src="/img/ot.webp" width={1100} height={825} alt="Operation theatre with surgical lights" loading="lazy" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" } as CSSProperties} /></div>
          <div className="sub">
            <figure><img src="/img/talk-bhu.webp" width={926} height={613} alt="Dr. Chowdhry speaking at a Surgical Society of Thane meeting" loading="lazy" /><figcaption>Speaking at a surgical society meeting</figcaption></figure>
            <figure><img src="/img/with-kalam.webp" width={962} height={1100} alt="Dr. Chowdhry greeting Dr. A. P. J. Abdul Kalam" loading="lazy" /><figcaption>With Dr. A. P. J. Abdul Kalam</figcaption></figure>
</div>
</div>
        <div>
          <span className="eye rv">Meet your surgeon</span>
          <h2 className="rv">{"Dr. Jiten "}<em>Chowdhry</em></h2>
          <p className="lead rv" style={{ marginTop: "18px" } as CSSProperties}>{"He is a general, laparoscopic and laser surgeon. His special interest is coloproctology, the care of the rectum and anus. He trained at Banaras Hindu University and in Mumbai's large public hospitals, and now runs the Healing Touch clinics."}</p>
          <div className="grid rv">
            <div><small>Qualifications</small><b>MBBS, MS (General Surgery), IMS-BHU</b></div>
            <div><small>Fellowships</small><b>FMAS, FICS (USA), FIAGES, FALS (Hernia)</b></div>
            <div><small>Experience</small><b>{"Surgeon since 1998 "}</b></div>
            <div><small>Registration</small><b>MMC Reg. no. 31744</b></div>
            <div><small>Languages</small><b>{"English, Hindi, Marathi"}</b></div>
            <div><small>Consults at</small><b>Bhandup, Mulund, Ghatkopar</b></div>
</div>
          <ul className="path" id="path"><li className="rv"><b>1998</b><span>MS in General Surgery, Institute of Medical Sciences, Banaras Hindu University</span></li><li className="rv"><b>Mumbai years</b><span>Surgical experience at Tata Memorial, KEM and Sion hospitals</span></li><li className="rv"><b>2013</b><span>Fellowship in Minimal Access Surgery</span></li><li className="rv"><b>1994</b><span>{"Founded Healing Touch, his own clinics for piles, hernia, gastro and vein care"}</span></li><li className="rv"><b>Today</b><span>{"Treasurer of the International Society of Coloproctology, and a regular speaker at national and world congresses"}</span></li></ul>
          <a className="btn b2 rv" href="/doctor" style={{ marginTop: "26px" } as CSSProperties}>Read his full story<svg><use href="#i-arrow" /></svg></a>
          <div className="princ rv">
            <div><b>Explain first</b>You should understand your problem before you decide anything.</div>
            <div><b>Least needed</b>The smallest step that will work, before anything bigger.</div>
            <div><b>Stay close</b>He sees you again after surgery, not only on the day.</div>
</div>
</div>
</div>
</section>
    <section className="band alt" id="podium" style={{ paddingBottom: "clamp(48px,6vw,80px)" } as CSSProperties}>
      <div className="wrap ch">
        <div className="rv"><span className="eye">Teaching and recognition</span><h2>{"Talks and "}<em>awards</em></h2></div>
        <div className="nav2"><button type="button" id="prev" aria-label="Previous photo"><svg style={{ transform: "rotate(180deg)" } as CSSProperties}><use href="#i-arrow" /></svg></button><button type="button" id="next" aria-label="Next photo"><svg><use href="#i-arrow" /></svg></button></div>
</div>
      <div className="car" id="car" tabIndex={0} role="region" aria-label="Photos of talks and awards" dangerouslySetInnerHTML={{ __html: photosHtml }} />
      <div className="dots" id="dots" aria-hidden="true" dangerouslySetInnerHTML={{ __html: photoDotsHtml }} />
</section>
    <section className="band" id="plan">
      <div className="wrap">
        <div className="sh"><div className="rv"><span className="eye">Plan your visit</span><h2>{"How to "}<em>book</em>{" your visit"}</h2></div><p className="rv" style={{ "--d": ".15s" } as CSSProperties}>See how booking works, step by step. It plays on its own, or tap any step.</p></div>
        <div className="pv" id="pv">
          <div className="rv" style={{ position: "relative", paddingBottom: "40px" } as CSSProperties}>
            <div className="phone" aria-hidden="true">
              <div className="notch" />
              <div className="scr">
                <div className="top"><img src="/img/logo-healing-touch.webp" width={254} height={257} alt="" /><div><b>Healing Touch Clinic</b><small id="pstat">online</small></div></div>
                <div className="chat" id="chat" />
                <div className="inp"><span>Message</span><i><svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 20l18-8L3 4v6l12 2-12 2z" /></svg></i></div>
</div>
</div>
            <span className="sample">Example messages</span>
</div>
          <div>
            <div className="pst rv" id="pst">
              <button type="button" aria-pressed="true" data-k="0"><span className="ico"><svg><use href="#i-wa" /></svg></span><span><small>Step 01 · 1 minute</small><b>Send your request</b><p>Fill in the short form on this site. WhatsApp opens with your details already written. You press Send.</p></span><i className="bar3" /></button>
              <button type="button" aria-pressed="false" data-k="1"><span className="ico"><svg><use href="#i-cal" /></svg></span><span><small>Step 02 · in clinic hours</small><b>Get your time</b><p>{"The clinic team replies the same day or the next working day to confirm your slot and the clinic you chose."}</p></span><i className="bar3" /></button>
              <button type="button" aria-pressed="false" data-k="2"><span className="ico"><svg><use href="#i-path" /></svg></span><span><small>Step 03 · on the day</small><b>Meet the surgeon</b><p>Arrive ten minutes early with your reports. Listen, look, plan. A family member is welcome.</p></span><i className="bar3" /></button>
              <button type="button" aria-pressed="false" data-k="3"><span className="ico"><svg><use href="#i-chat" /></svg></span><span><small>Step 04 · afterwards</small><b>Stay in touch</b><p>A review date, and the same WhatsApp number for questions in between.</p></span><i className="bar3" /></button>
</div>
</div>
</div>
        <div className="kit rv">
          <b>{"Ready for your "}<em>visit</em>?</b>
          <div className="its" id="kit">
            <button type="button" aria-pressed="false"><i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12l5 5 9-10" /></svg></i>Earlier reports and scans</button>
            <button type="button" aria-pressed="false"><i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12l5 5 9-10" /></svg></i>List of your medicines</button>
            <button type="button" aria-pressed="false"><i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12l5 5 9-10" /></svg></i>Photo ID</button>
            <button type="button" aria-pressed="false"><i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12l5 5 9-10" /></svg></i>Insurance card, if any</button>
</div>
          <span className="cnt" id="kitc">0 of 4 packed</span>
</div>
</div>
</section>
    <section className="band alt" id="guides">
      <div className="wrap">
        <div className="sh"><div className="rv"><span className="eye">Guides and videos</span><h2>{"Guides and videos for "}<em>patients</em></h2></div><p className="rv" style={{ "--d": ".15s" } as CSSProperties}>Short guides in simple words, checked by Dr. Chowdhry.</p></div>
        <div className="lib">
          <article className="g feat rv"><div className="gi"><img src="/img/talk-worldcon-2025.webp" width={1100} height={825} alt="" loading="lazy" style={{ width: "100%", height: "100%", objectFit: "cover" } as CSSProperties} /><div className="play"><span><svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 4l14 8-14 8z" /></svg></span></div></div><div className="gb"><small>Video on YouTube</small><h3><a href="https://www.youtube.com/watch?v=jRI3muCVhCA" target="_blank" rel="noopener" style={{ textDecoration: "none" } as CSSProperties}>Fissure and piles: a talk</a></h3><p>Dr. Chowdhry explains fissure and piles in simple words.</p></div></article>
          <article className="g rv" style={{ "--d": ".1s" } as CSSProperties}><div className="gi"><div className="ph"><svg><use href="#i-hernia" /></svg></div></div><div className="gb"><small>Patient guide</small><h3><a href="/answers/hernia-symptoms-diagnosis" style={{ textDecoration: "none" } as CSSProperties}>A bulge in the groin: is it a hernia?</a></h3><p>What a hernia is, and why it should not be ignored.</p></div></article>
          <article className="g rv" style={{ "--d": ".2s" } as CSSProperties}><div className="gi"><div className="ph"><svg><use href="#i-piles" /></svg></div></div><div className="gb"><small>Patient guide</small><h3><a href="/answers/piles-diet-home-care" style={{ textDecoration: "none" } as CSSProperties}>Piles diet and home care</a></h3><p>Simple daily changes that help, and when they are not enough.</p></div></article>
</div>
        <div className="rv" style={{ marginTop: "30px", display: "flex", justifyContent: "center" } as CSSProperties}><a className="btn b2" href="/guides">See all patient guides<svg><use href="#i-arrow" /></svg></a></div>
</div>
</section>
    <section className="band">
      <div className="wrap faq">
        <div className="rv"><span className="eye">Before you book</span><h2>{"Questions people "}<em>ask</em>.</h2><p className="lead" style={{ marginTop: "18px" } as CSSProperties}>Still unsure? Send your question on WhatsApp. Please do not share detailed medical information there.</p></div>
        <div className="rv fq" id="faq">{homeFaqs.map((f) => <details key={f.q}><summary>{f.q}<i aria-hidden="true" /></summary><p>{f.a}</p></details>)}</div>
</div>
</section>
    <section className="dark cta">
      <svg className="bg" viewBox="0 0 1200 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true" fill="none" stroke="#C8DD4F" strokeWidth="1"><circle cx="600" cy="250" r="160" opacity=".25" /><circle cx="600" cy="250" r="260" opacity=".16" /><circle cx="600" cy="250" r="380" opacity=".1" /><circle cx="600" cy="250" r="520" opacity=".06" /></svg>
      <div style={{ position: "relative" } as CSSProperties}>
        <span className="eye rv" style={{ justifyContent: "center" } as CSSProperties}>Ready when you are</span>
        <h2 className="rv">{"Book a visit with "}<em>Dr. Chowdhry</em></h2>
        <p className="lead rv" style={{ "--d": ".1s" } as CSSProperties}>Book a consultation with Dr. Chowdhry. The clinic confirms your time by WhatsApp or phone.</p>
        <div className="hrow rv" style={{ "--d": ".2s" } as CSSProperties}><a className="btn bl" href={whatsappUrl("booking an appointment")} target="_blank" rel="noopener"><svg><use href="#i-wa" /></svg>Book on WhatsApp</a><a className="btn b3" href={site.tel}><svg><use href="#i-call" /></svg>Call the clinic</a></div>
</div>
</section>
    <section className="band" id="visit">
      <div className="wrap">
        <div className="sh"><div className="rv"><span className="eye">Visit us</span><h2>{"Find a "}<em>clinic</em>.</h2></div><p className="rv" style={{ "--d": ".15s" } as CSSProperties}>Choose the clinic that is closest to you. </p></div>
        <div className="visit">
          <div className="vl" id="vlist" dangerouslySetInnerHTML={{ __html: visitHtml }} />
          <div className="map rv">
            <svg viewBox="0 0 600 460" preserveAspectRatio="xMidYMid slice" aria-hidden="true" fill="none"><rect width="600" height="460" fill="#ECF2E8" /><path d="M-20 120c120 40 200 10 320 60s200 120 320 100" stroke="#fff" strokeWidth="18" /><path d="M120 -20c20 160 70 300 40 500" stroke="#fff" strokeWidth="12" /><path d="M380 -20c-40 140 30 260 10 500" stroke="#fff" strokeWidth="14" /><path d="M-20 330c160-30 300 10 640-40" stroke="#fff" strokeWidth="8" /><path d="M520 -20c-60 80-40 200 20 300" stroke="#CFE3F0" strokeWidth="30" opacity=".7" /><g id="pins" dangerouslySetInnerHTML={{ __html: pinsHtml }} /></svg>
            <div className="mp"><span>Simple map, not to scale</span><a href="/clinics" style={{ fontWeight: "700", color: "var(--accent)" } as CSSProperties}>Get directions</a></div>
</div>
</div>
</div>
</section>
    </>
  );
}
