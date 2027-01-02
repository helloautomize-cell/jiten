import type { CSSProperties } from "react";
import { site, whatsappUrl } from "@/lib/site-config";
/* Converted from the approved HTML preview. Edit the markup here; styles live in /styles. */
export default function BookPage() {
  return (
    <>
    <section className="bkh" id="th"><div className="wrap bkg">
        <div className="bkl0">
          <nav className="crumb" aria-label="Breadcrumb"><a href="/">Home</a>{" / Book an appointment"}</nav>
          <span className="eye">Book or contact</span>
          <h1>{"Book a visit with Dr. Chowdhry in "}<em>Mumbai</em></h1>
          <p className="lead">Choose a clinic, say what it is about, and pick a day. We turn it into a WhatsApp message for you to send. The clinic replies to confirm a time.</p>
          <div className="bkq">
            <a className="bkqi" href={site.tel}><svg><use href="#i-call" /></svg><span><small>Call</small><b>{site.phone}</b></span></a>
            <a className="bkqi wa" data-t="an appointment" href="#book"><svg><use href="#i-wa" /></svg><span><small>WhatsApp</small><b>Message the clinic</b></span></a>
            <a className="bkqi" href={site.mailto}><svg><use href="#i-chat" /></svg><span><small>Email, not for bookings</small><b>{site.email}</b></span></a>
</div>
          <p className="bkn"><svg><use href="#i-lock" /></svg>Nothing you choose here is stored or sent anywhere until you press send in WhatsApp. Please do not share detailed medical information in the chat.</p>
</div>
        <form className="bkf" id="book" aria-label="Appointment request">
          <fieldset><legend><i>1</i>Which clinic?</legend><div className="bkcs"><label className="bkc"><input type="radio" name="clinic" value="Ruby Hospital, Bhandup West" data-days="1,2,3,4,5" data-end="18" defaultChecked />
                <span className="bkcb"><b>Bhandup West</b><small>Ruby Hospital</small><em>Mon to Fri · 4 pm to 6 pm</em></span></label><label className="bkc"><input type="radio" name="clinic" value="Sigma Hospital, Mulund West" data-days="1,2,3,4,5" data-end="14" />
                <span className="bkcb"><b>Mulund West</b><small>Sigma Hospital</small><em>Mon to Fri · 12 pm to 2 pm</em></span></label><label className="bkc"><input type="radio" name="clinic" value="Healing Touch Clinic, Ghatkopar" data-days="2,3,4,5" data-end="20" />
                <span className="bkcb"><b>Ghatkopar</b><small>Healing Touch Clinic</small><em>Tue to Fri · 6 pm to 8 pm</em></span></label><label className="bkc"><input type="radio" name="clinic" value="Any clinic" data-days="1,2,3,4,5" data-end="20" /><span className="bkcb"><b>Any clinic</b><small>Whichever is sooner</small><em>The team will suggest</em></span></label></div></fieldset>
          <fieldset><legend><i>2</i>What is it about?</legend><div className="bkrs"><label className="bkr"><input type="radio" name="reason" value="Piles" defaultChecked /><span>Piles</span></label><label className="bkr"><input type="radio" name="reason" value="Fissure" /><span>Fissure</span></label><label className="bkr"><input type="radio" name="reason" value="Fistula" /><span>Fistula</span></label><label className="bkr"><input type="radio" name="reason" value="Pilonidal sinus" /><span>Pilonidal sinus</span></label><label className="bkr"><input type="radio" name="reason" value="Hernia" /><span>Hernia</span></label><label className="bkr"><input type="radio" name="reason" value="Gallstones" /><span>Gallstones</span></label><label className="bkr"><input type="radio" name="reason" value="Varicose veins" /><span>Varicose veins</span></label><label className="bkr"><input type="radio" name="reason" value="Diabetic foot" /><span>Diabetic foot</span></label><label className="bkr"><input type="radio" name="reason" value="Endoscopy" /><span>Endoscopy</span></label><label className="bkr"><input type="radio" name="reason" value="Something else" /><span>Something else</span></label></div></fieldset>
          <fieldset><legend><i>3</i>When suits you?</legend><div className="bkds" id="bkds" />
            <div className="bkt"><label className="bkr"><input type="radio" name="visit" value="First visit" defaultChecked /><span>First visit</span></label><label className="bkr"><input type="radio" name="visit" value="Follow up" /><span>Follow up</span></label></div></fieldset>
          <fieldset><legend><i>4</i>{"Your name "}<small>(optional)</small></legend><input className="bki" id="bkname" type="text" maxLength={60} autoComplete="name" placeholder="For example, Priya Shah" /></fieldset>
          <div className="bkp"><small>Your message</small><p id="bkmsg" /></div>
          <p className="bkc2">{"By sending, you agree that the clinic may use these details to arrange your visit. Read the "}<a href="/privacy">privacy policy</a>.</p>
          <p className="bkerr" id="bkerr" role="alert" hidden>{"You seem to be offline. Your choices are still here. Check your internet and press send again, or call "}<a href={site.tel}>{site.phone}</a>.</p>
          <a className="btn b1 bks" id="bksend" href={whatsappUrl("booking an appointment")} target="_blank" rel="noopener"><svg><use href="#i-wa" /></svg>Send on WhatsApp</a>
</form>
</div></section>
    <section className="band" id="next"><div className="wrap">
        <div className="rv" style={{ maxWidth: "720px", marginBottom: "30px" } as CSSProperties}><span className="eye">After you send</span><h2>{"What happens "}<em>next</em>.</h2></div>
        <ol className="bksteps"><li className="rv" style={{ "--d": "0.0s" } as CSSProperties}><i>1</i><b>You send the message</b><p>WhatsApp opens with your request filled in. Check it and press send.</p></li><li className="rv" style={{ "--d": "0.1s" } as CSSProperties}><i>2</i><b>The clinic replies</b><p>{"Usually the same day, or the next working day, with a date and time."}</p></li><li className="rv" style={{ "--d": "0.2s" } as CSSProperties}><i>3</i><b>You get a confirmation</b><p>Your slot is confirmed only once the clinic replies. Bring any old reports.</p></li></ol>
</div></section>
    <section className="band alt" id="clinics"><div className="wrap">
        <div className="rv" style={{ maxWidth: "720px", marginBottom: "30px" } as CSSProperties}><span className="eye">Clinics and hours</span><h2>{"Three places to "}<em>see him</em>.</h2><p className="lead">By appointment only. Hours can change on public holidays and surgery days, so please book first.</p></div>
        <div className="bkls"><article className="bkl rv" style={{ "--d": "0.00s" } as CSSProperties}><small className="eye">Bhandup West</small><h3>Ruby Hospital</h3><p>Arunodaya Tower, Jangal Mangal Road, Bhandup West, Mumbai 400078</p>
            <ul><li><b>Mon</b>4 pm to 6 pm</li><li><b>Tue</b>4 pm to 6 pm</li><li><b>Wed</b>4 pm to 6 pm</li><li><b>Thu</b>4 pm to 6 pm</li><li><b>Fri</b>4 pm to 6 pm</li></ul>
            <div className="bkla"><a className="btn b2 sm" href={"https://www.google.com/maps/search/?api=1&query=Ruby+Hospital+Arunodaya+Tower,+Jangal+Mangal+Road,+Bhandup+West,+Mumbai+400078"} target="_blank" rel="noopener">Get directions</a><a className="btn b2 sm" href="/clinics#c-bhandup">Clinic details</a></div></article><article className="bkl rv" style={{ "--d": "0.08s" } as CSSProperties}><small className="eye">Mulund West</small><h3>Sigma Hospital</h3><p>Shankar Smruti Building, MG Road, Mulund West, Mumbai 400080</p>
            <ul><li><b>Mon</b>12 pm to 2 pm</li><li><b>Tue</b>12 pm to 2 pm</li><li><b>Wed</b>12 pm to 2 pm</li><li><b>Thu</b>12 pm to 2 pm</li><li><b>Fri</b>12 pm to 2 pm</li></ul>
            <div className="bkla"><a className="btn b2 sm" href={"https://www.google.com/maps/search/?api=1&query=Sigma+Hospital+Shankar+Smruti+Building,+MG+Road,+Mulund+West,+Mumbai+400080"} target="_blank" rel="noopener">Get directions</a><a className="btn b2 sm" href="/clinics#c-mulund">Clinic details</a></div></article><article className="bkl rv" style={{ "--d": "0.16s" } as CSSProperties}><small className="eye">Ghatkopar</small><h3>Healing Touch Clinic</h3><p>Shop 9A, Bhaveshwar Plaza, LBS Marg, Ghatkopar West, Mumbai 400086</p>
            <ul><li><b>Tue</b>6 pm to 8 pm</li><li><b>Wed</b>6 pm to 8 pm</li><li><b>Thu</b>6 pm to 8 pm</li><li><b>Fri</b>6 pm to 8 pm</li></ul>
            <div className="bkla"><a className="btn b2 sm" href={"https://www.google.com/maps/search/?api=1&query=Healing+Touch+clinic+Bhaveshwar+Plaza,+LBS+Marg,+Ghatkopar,+Mumbai+400086"} target="_blank" rel="noopener">Get directions</a><a className="btn b2 sm" href="/clinics#c-ghatkopar">Clinic details</a></div></article></div>
</div></section>
    <section className="band"><div className="wrap bkfq"><div className="rv"><span className="eye">Questions</span><h2>{"About "}<em>booking</em>.</h2></div><div className="bkfqs rv"><details open><summary>Is there a booking fee?<i /></summary><p>{"No. Booking is free and there is no online payment on this website. The consultation fee is paid at the clinic. "}</p></details><details><summary>Can I book for a family member?<i /></summary><p>Yes. Put their name in the message and say that you are booking for them.</p></details><details><summary>What should I write?<i /></summary><p>Just your name, the clinic and what it is about in a few words. Please keep detailed medical history for the consultation.</p></details><details><summary>How do I change or cancel?<i /></summary><p>{"Reply in the same WhatsApp chat or call the clinic. See "}<a href="/appointments-refunds">appointments and refunds</a>.</p></details></div></div></section>
    <section className="emg"><div className="wrap"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l10 18H2z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" /><path d="M12 10v5M12 18v.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></svg><p><b>Heavy bleeding, severe pain or fever?</b>{" Do not wait for a booking. Call "}<a href="tel:108">108</a>{" or go to the nearest emergency department."}</p></div></section>
    </>
  );
}
