import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { CheckCircle2, Mail, MapPin, Phone } from 'lucide-react'
import Accordion from '../components/Accordion.jsx'
import Reveal from '../components/motion/Reveal.jsx'
import { contactInfo, faqs, offices, sectors, services } from '../data/siteData.js'
import '../corporate-content.css'

export default function ContactPage() {
  const [searchParams] = useSearchParams()
  return <ContactContent key={searchParams.toString()} searchParams={searchParams} />
}

function ContactContent({ searchParams }) {
  const [sent, setSent] = useState(false)
  const [audience, setAudience] = useState(() => searchParams.get('audience') === 'candidate' ? 'candidate' : 'business')
  const candidate = audience === 'candidate'
  const initialService = services.some((service) => service.slug === searchParams.get('service')) ? searchParams.get('service') : ''

  return (
    <>
      <section className="contact-hero corporate-contact">
        <div className="container contact-hero__grid">
          <Reveal as="div" className="contact-hero__copy" amount={0.3}>
            <h1>Let’s build what comes next.</h1><p>Choose business enquiries if you’re hiring or need HR support, or job enquiries if you’re looking for your next role.</p>
            <ul><li><MapPin aria-hidden="true" />Dubai, United Arab Emirates</li><li><Phone aria-hidden="true" /><a href={contactInfo.phoneHref}>{contactInfo.phone}</a></li><li><Mail aria-hidden="true" /><a href={contactInfo.emailHref}>{contactInfo.email}</a></li></ul>
            <p className="corporate-contact__coverage">Serving employers and candidates across the UAE &amp; GCC.</p>
            <div className="corporate-contact__social"><a href={contactInfo.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a><a href={contactInfo.instagram} target="_blank" rel="noopener noreferrer">Instagram</a></div>
          </Reveal>
          {sent ? (
            <div className="contact-form-card success-panel" role="status"><CheckCircle2 aria-hidden="true" /><h2>{candidate ? 'Your profile preview is ready.' : 'Your enquiry preview is ready.'}</h2><p>This mockup has not sent or saved your information. The final form will connect to the approved recruitment workflow.</p><button className="button button--secondary" type="button" onClick={() => setSent(false)}>Back to the form</button></div>
          ) : (
            <form className="contact-form-card corporate-form" onSubmit={(event) => { event.preventDefault(); setSent(true) }}>
              <fieldset><legend>How can we help?</legend><div className="choice-grid">{[{ value: 'business', label: 'Business enquiries' }, { value: 'candidate', label: 'Job enquiries' }].map((choice) => <label key={choice.value} className={audience === choice.value ? 'choice-field is-selected' : 'choice-field'}><input type="radio" name="audience" value={choice.value} checked={audience === choice.value} onChange={(event) => setAudience(event.target.value)} /><span>{choice.label}</span></label>)}</div></fieldset>
              <div className="corporate-form__intro"><h2>{candidate ? 'Looking for your next role?' : 'Hiring or HR support?'}</h2><p>{candidate ? 'Share your experience and the opportunities that interest you.' : 'Tell us about your hiring plans or the support your people function needs.'}</p></div>
              <div className="form-grid"><label>Name<input name="name" autoComplete="name" required /></label><label>Email<input name="email" type="email" autoComplete="email" required /></label><label>Phone<input name="phone" type="tel" autoComplete="tel" required /></label>{candidate ? <label key="candidate-location">Current location<input name="location" autoComplete="address-level2" required /></label> : <label key="employer-company">Company<input name="company" autoComplete="organization" required /></label>}</div>
              {candidate ? <><div className="form-grid"><label>Industry<select name="industry" defaultValue="" required><option value="" disabled>Select your industry</option>{sectors.map((sector) => <option key={sector.slug} value={sector.slug}>{sector.label}</option>)}</select></label><label>Years of experience<input name="experience" type="number" min="0" max="70" step="1" required /></label></div><label>CV or LinkedIn link<input name="profile" type="url" placeholder="https://" /><span className="corporate-field-note">Prefer to upload a PDF? <Link to="/careers">Use our careers form.</Link></span></label></> : <label>Service of interest<select name="service" defaultValue={initialService} required><option value="" disabled>Select a service</option>{services.map((service) => <option key={service.slug} value={service.slug}>{service.title}</option>)}</select></label>}
              <label>Message<textarea name="message" rows="5" required /></label>
              <label className="checkbox-field"><input name="consent" type="checkbox" required /><span>I agree to the <Link to="/privacy">privacy policy</Link>.</span></label>
              <p className="corporate-preview-note">Preview only. This form does not send or save your information yet.</p>
              <button className="button button--primary" type="submit">{candidate ? 'Submit profile' : 'Send enquiry'}</button>
            </form>
          )}
        </div>
      </section>
      <section className="section section--white"><div className="container"><div className="corporate-section-head"><div><h2 className="corporate-heading">Where to find us.</h2><p>Regional reach, with local points of contact.</p></div></div><div className="corporate-offices">{offices.map((office) => <article key={office.country}><MapPin aria-hidden="true" /><h3>{office.country}</h3>{office.address ? <p>{office.address}</p> : null}{office.status ? <span className="corporate-status">{office.status}</span> : null}</article>)}</div></div></section>
      <section className="section section--mist"><div className="container faq-preview"><div><h2>A few useful answers.</h2><p>Quick context before we speak.</p></div><Accordion items={faqs.slice(0, 3)} /></div></section>
    </>
  )
}
