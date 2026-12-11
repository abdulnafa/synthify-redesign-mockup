import { useState } from 'react'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import Reveal from '../components/motion/Reveal.jsx'
import { sectors } from '../data/siteData.js'
import '../corporate-content.css'

export default function CareersPage() {
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')
  const handleSubmit = (event) => {
    event.preventDefault()
    const cv = event.currentTarget.elements.cv.files?.[0]
    if (cv && (cv.size > 2 * 1024 * 1024 || !/\.pdf$/i.test(cv.name))) {
      setError('Please choose a PDF CV no larger than 2MB.')
      return
    }
    setError('')
    setSent(true)
  }

  return (
    <>
      <section className="page-hero page-hero--careers"><div className="container page-hero__grid"><Reveal as="div" className="page-hero__copy" amount={0.35}><h1>Your next career move starts here.</h1><p>Explore professional opportunities with organisations across the UAE and GCC.</p><Link className="button button--primary" to="/jobs">Browse open roles <ArrowRight aria-hidden="true" /></Link></Reveal><Reveal as="div" className="page-hero__media" direction="left" delay={0.12} amount={0.25}><img src="./assets/generated/career-conversation.webp" alt="A professional discussing their next career move" /></Reveal></div></section>
      <section className="section section--mist"><div className="container form-layout">
        <div className="corporate-careers-intro"><h2 className="corporate-heading">Share your profile.</h2><p>If a current opening is not the right match, tell us about your experience and the work you want to do next.</p><ul className="corporate-principles"><li>Opportunities across {sectors.length} industries</li><li>Sector-focused recruiters</li><li>A confidential and respectful process</li></ul></div>
        {sent ? <div className="success-panel" role="status"><CheckCircle2 aria-hidden="true" /><h3>Your profile preview is ready.</h3><p>This mockup has not sent or stored your details or CV. The final form will connect to the approved recruitment workflow.</p><button className="text-link" type="button" onClick={() => setSent(false)}>Back to the form</button></div> : (
          <form className="form-card corporate-form" onSubmit={handleSubmit}>
            <div className="form-grid"><label>Full name<input name="name" autoComplete="name" required /></label><label>Email address<input name="email" type="email" autoComplete="email" required /></label><label>Phone number<input name="phone" type="tel" autoComplete="tel" required /></label><label>Industry<select name="industry" defaultValue="" required><option value="" disabled>Select your industry</option>{sectors.map((sector) => <option key={sector.slug} value={sector.slug}>{sector.label}</option>)}</select></label><label>Current location<input name="location" autoComplete="address-level2" required /></label><label>Years of experience<input name="experience" type="number" min="0" max="70" step="1" required /></label></div>
            <label>CV or LinkedIn link<input name="linkedin" type="url" placeholder="https://" /></label>
            <label>CV (PDF, up to 2MB)<input name="cv" type="file" accept=".pdf,application/pdf" required onChange={() => setError('')} /></label>
            <label>Message<textarea name="message" rows="4" placeholder="Tell us about the role you are looking for." /></label>
            <label className="checkbox-field"><input name="consent" type="checkbox" required /><span>I agree to the <Link to="/privacy">privacy policy</Link> and consent to Synthify reviewing my profile.</span></label>
            {error ? <p className="corporate-form__error" role="alert">{error}</p> : null}
            <p className="corporate-preview-note">Preview only. This form does not send or save your information or CV yet.</p>
            <button className="button button--primary" type="submit">Submit profile <ArrowRight aria-hidden="true" /></button>
          </form>
        )}
      </div></section>
    </>
  )
}
