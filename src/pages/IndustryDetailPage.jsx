import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import ContactCTA from '../components/ContactCTA.jsx'
import Reveal from '../components/motion/Reveal.jsx'
import { sectors } from '../data/siteData.js'
import NotFoundPage from './NotFoundPage.jsx'
import '../service-content.css'

export default function IndustryDetailPage() {
  const { industrySlug } = useParams()
  const industry = sectors.find((sector) => sector.slug === industrySlug)
  if (!industry) return <NotFoundPage />

  return (
    <>
      <section className="page-hero page-hero--industry-detail">
        <div className="container page-hero__grid">
          <Reveal as="div" className="page-hero__copy" amount={0.35}>
            <Link className="back-link" to="/industries"><ArrowLeft aria-hidden="true" /> All industries</Link>
            <h1>{industry.label}</h1>
            <p>{industry.description}</p>
            <Link className="button button--primary" to="/contact">Discuss your hiring needs <ArrowRight aria-hidden="true" /></Link>
          </Reveal>
          <Reveal as="div" className="page-hero__media" direction="left" delay={0.12} amount={0.25}>
            <img src={industry.heroImage || industry.image} alt={`${industry.label} sector`} />
          </Reveal>
        </div>
      </section>
      <section className="section section--white">
        <div className="container industry-detail__grid">
          <div>
            <div className="section-heading"><h2>Where we help.</h2></div>
            <div className="deliverable-list" aria-label={`${industry.label} specialisms`}>
              {industry.roles.map((role) => <div className="deliverable-list__item" key={role}><Check aria-hidden="true" /><span>{role}</span></div>)}
            </div>
          </div>
          <aside className="industry-support" aria-label="Recruitment support">
            <span className="industry-specialist">{industry.dedicatedRecruiter ? 'Dedicated recruiter' : 'Sector expertise'}</span>
            <h2>{industry.dedicatedRecruiter ? 'A recruiter focused on your sector.' : 'A team that understands your brief.'}</h2>
            <p>{industry.dedicatedRecruiter ? 'Speak with a specialist about the people and capabilities your organisation needs.' : 'Supported by our recruitment team, with a search shaped around your industry and business.'}</p>
            <Link to="/services/recruitment">Recruitment &amp; Talent Acquisition <ArrowRight aria-hidden="true" /></Link>
            <Link to="/services/executive-search">Executive Search <ArrowRight aria-hidden="true" /></Link>
          </aside>
        </div>
      </section>
      {industry.slug === 'insurance-reinsurance' ? (
        <section className="industry-brand-feature">
          <div className="container industry-brand-feature__inner">
            <div><p>Specialist insurance recruitment</p><h2>Meet InsureHire.</h2><p>InsureHire connects insurance organisations across the GCC with specialist professionals and leadership talent through focused industry recruitment expertise.</p></div>
            <a className="button button--primary" href="https://insurehire.ae" target="_blank" rel="noopener noreferrer">Discover InsureHire <ArrowUpRight aria-hidden="true" /></a>
          </div>
        </section>
      ) : null}
      <ContactCTA title={`Hiring in ${industry.label}?`} description="Tell us what you need and the right specialist will be in touch." primaryLabel="Talk to our team" />
    </>
  )
}
