'use client';

import { FormEvent, useState } from 'react';
import { ArrowRight, CalendarDays, Check, ChevronDown, Clock3, HeartHandshake, Menu, Phone, Stethoscope, X } from 'lucide-react';

const photos = {
  sign: '/Screenshot_20261215-133309_1.png',
  lounge: '/Screenshot_20261215-133307_1.png',
  reception: '/Screenshot_20261215-133318_2.png',
  treatment: '/Screenshot_20261215-133304_1.png',
};

const services = [
  ['General dentistry', 'Thoughtful everyday care for healthier, happier smiles.'],
  ['Teeth cleaning', 'A considered clean that leaves your smile feeling refreshed.'],
  ['Teeth whitening', 'Brighten your smile with a personal, professional approach.'],
  ['Dental check-ups', 'A calm appointment to understand and care for your oral health.'],
  ['Dental fillings', 'Comfort-focused care for restoring the health of your smile.'],
  ['Cosmetic dentistry', 'Subtle smile care designed around your confidence.'],
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const message = [
      'Hello Rawclass Dental Clinic, I would like to request an appointment.',
      `Name: ${form.get('name')}`,
      `Phone: ${form.get('phone')}`,
      `Email: ${form.get('email')}`,
      `Preferred date: ${form.get('date')}`,
      `Service: ${form.get('service') || 'Not specified'}`,
      `Message: ${form.get('message') || 'None'}`,
    ].join('\\n');
    window.open(`https://wa.me/2347068257597?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
    setSubmitted(true);
  }

  return (
    <main className="site-shell">
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Rawclass Dental Clinic home">
          <img src="/rawclass-logo.svg" alt="Rawclass Dental Clinic" style={{ height: 48, maxWidth: 205, width: 'auto', display: 'block' }} />
        </a>
        <nav className={`desktop-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Main navigation">
          <a href="#home" onClick={() => setMenuOpen(false)}>Home</a><a href="#about" onClick={() => setMenuOpen(false)}>About us</a><a href="#services" onClick={() => setMenuOpen(false)}>Services</a><a href="#clinic" onClick={() => setMenuOpen(false)}>Our clinic</a><a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
        </nav>
        <a className="header-cta" href="#appointment">Book an appointment <ArrowRight size={16} /></a>
        <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close menu' : 'Open menu'}>{menuOpen ? <X size={22} /> : <Menu size={22} />}</button>
      </header>

      <section className="hero" id="home">
        <div className="hero-copy fade-up">
          <p className="eyebrow"><span /> Care that feels personal</p>
          <h1>Let your smile<br /><em>say it all.</em></h1>
          <p className="hero-text">Modern dental care in a warm, welcoming space. At Rawclass, every visit is shaped around your comfort, confidence, and long-term oral health.</p>
          <div className="hero-actions"><a className="button button-dark" href="#appointment">Book your visit <ArrowRight size={17} /></a><a className="text-link" href="#services">Explore services <span>↗</span></a></div>
          <div className="hero-note"><span className="note-icon"><Check size={15} /></span><span>Professional care.<br /><b>Thoughtfully delivered.</b></span></div>
        </div>
        <div className="hero-visual"><img src={photos.sign} alt="Rawclass Dental Clinic branded waiting area" /><div className="hero-badge"><span>01</span><i /><span>Rawclass<br />Dental Clinic</span></div></div>
        <div className="scroll-cue"><span>Scroll to explore</span><ChevronDown size={15} /></div>
      </section>

      <section className="intro-section section" id="about">
        <div className="section-label">01 / The Rawclass approach</div>
        <div className="intro-grid"><h2>Dental care,<br /><em>reimagined.</em></h2><div className="intro-copy"><p>We believe a visit to the dentist should feel clear, calm, and considered. From the moment you walk in, our focus is on giving you space to feel comfortable and care you can feel confident about.</p><a className="text-link" href="#clinic">Step inside <span>↗</span></a></div></div>
        <div className="stats-row"><div><strong>01</strong><span>Warm, patient-first care</span></div><div><strong>02</strong><span>Details that make a difference</span></div><div><strong>03</strong><span>A space designed for ease</span></div></div>
      </section>

      <section className="clinic-strip section" id="clinic">
        <div className="section-label">02 / Your space to feel at ease</div>
        <div className="gallery-grid"><div className="gallery-card gallery-tall"><img src={photos.treatment} alt="Rawclass Dental Clinic treatment room" /><span>Treatment room</span></div><div className="gallery-card"><img src={photos.lounge} alt="Rawclass Dental Clinic waiting lounge" /><span>Waiting lounge</span></div><div className="gallery-card gallery-reception"><img src={photos.reception} alt="Rawclass Dental Clinic reception area" /><span>Reception</span></div></div>
      </section>

      <section className="services-section section" id="services">
        <div className="section-heading"><div><div className="section-label">03 / What we do</div><h2>Care for every<br /><em>kind of smile.</em></h2></div><p>From regular check-ups to a little extra confidence, our services are shaped around what your smile needs next.</p></div>
        <div className="services-grid">{services.map(([title, description], index) => <article className="service-card" key={title}><span>0{index + 1}</span><Stethoscope size={20} /><h3>{title}</h3><p>{description}</p><a href="#appointment" aria-label={`Book ${title}`}>Book a visit <ArrowRight size={15} /></a></article>)}</div>
      </section>

      <section className="experience-section section"><div className="experience-image"><img src={photos.lounge} alt="Welcoming Rawclass Dental Clinic lounge" /></div><div className="experience-copy"><div className="section-label">04 / A better experience</div><h2>Come in as you are.<br /><em>Leave feeling cared for.</em></h2><p>Good care starts with being heard. We take the time to communicate clearly, understand your needs, and make each appointment feel a little easier.</p><div className="feature-list"><div><HeartHandshake size={21} /><span>Patient-centred<br />attention</span></div><div><Clock3 size={21} /><span>Time set aside<br />for you</span></div></div></div></section>

      <section className="appointment-section section" id="appointment">
        <div className="appointment-intro"><div className="section-label">05 / Your next step</div><h2>Ready when<br /><em>you are.</em></h2><p>Tell us a little about what you need. WhatsApp will open with a draft message for you to review and send to the clinic.</p><a className="phone-link" href="tel:+2347068257597"><Phone size={17} /> +234 706 825 7597</a></div>
        <form className="appointment-form" onSubmit={handleSubmit}>
          <div className="form-heading"><span>Request an appointment</span><CalendarDays size={19} /></div>
          <div className="form-row"><label>Full name<input required name="name" placeholder="Your name" /></label><label>Phone number<input required name="phone" type="tel" placeholder="+234" /></label></div>
          <div className="form-row"><label>Email address<input required name="email" type="email" placeholder="you@example.com" /></label><label>Preferred date<input required name="date" type="date" /></label></div>
          <label>Service of interest<select name="service" defaultValue=""><option value="" disabled>Select a service</option>{services.map(([title]) => <option key={title}>{title}</option>)}</select></label>
          <label>Anything you would like us to know? <textarea name="message" placeholder="Optional message" rows={3} /></label>
          <button className="button button-dark form-button" type="submit">{submitted ? <>Open WhatsApp again <ArrowRight size={16} /></> : <>Continue to WhatsApp <ArrowRight size={16} /></>}</button>
          {submitted && <p className="success-message" role="status">WhatsApp should open with your details. Review the message and tap Send. Your request is not sent until you send it in WhatsApp.</p>}
        </form>
      </section>

      <footer className="footer" id="contact"><div><a className="brand footer-brand" href="#home"><img src="/rawclass-logo.svg" alt="Rawclass Dental Clinic" style={{ height: 48, maxWidth: 205, width: 'auto', display: 'block', filter: 'invert(1)' }} /></a><p>A considered approach to modern dental care.</p></div><div className="footer-links"><a href="#about">About us</a><a href="#services">Services</a><a href="#clinic">Our clinic</a><a href="#appointment">Book a visit</a></div><div className="footer-contact"><a href="tel:+2347068257597">+234 706 825 7597</a><a href="mailto:rawclassdentalclinic@gmail.com">rawclassdentalclinic@gmail.com</a></div><div className="footer-bottom"><span>© 2026 Rawclass Dental Clinic</span><span>Nigeria</span></div></footer>
    </main>
  );
}
