import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import ContactCTA from '../components/ContactCTA.jsx'
import Reveal from '../components/motion/Reveal.jsx'
import { sectors } from '../data/siteData.js'
import '../service-content.css'

export default function SectorsPage() {
  const [dedicatedOnly, setDedicatedOnly] = useState(false)
  const visibleSectors = dedicatedOnly ? sectors.filter((sector) => sector.dedicatedRecruiter) : sectors
  return (
    <>
      <section className="page-hero page-hero--compact">
        <Reveal as="div" className="container page-hero__compact-grid" amount={0.35}>
          <h1>Specialist knowledge across {sectors.length} industries.</h1>
          <div>
            <p>Regional context. Sector depth. Explore recruitment and HR expertise across the UAE and GCC, with dedicated recruiters in the industries marked below.</p>
            <Link className="button button--primary" to="/contact">Discuss your sector <ArrowRight aria-hidden="true" /></Link>
          </div>
        </Reveal>
      </section>
      <section className="section section--white">
        <div className="container">
          <div className="industry-directory__toolbar">
            <div className="industry-filter" role="group" aria-label="Filter industries">
              <button type="button" aria-pressed={!dedicatedOnly} onClick={() => setDedicatedOnly(false)}>All industries</button>
              <button type="button" aria-pressed={dedicatedOnly} onClick={() => setDedicatedOnly(true)}>Dedicated recruiter</button>
            </div>
            <p role="status" aria-live="polite">{visibleSectors.length} industries</p>
          </div>
          <div className="industry-directory" id="industry-directory">
            {visibleSectors.map((sector) => (
              <Link className="industry-card" key={sector.slug} to={`/industries/${sector.slug}`}>
                <div className="industry-card__image"><img src={sector.image} alt="" loading="lazy" /></div>
                <div className="industry-card__copy">
                  {sector.dedicatedRecruiter ? <span className="industry-specialist">Dedicated recruiter</span> : null}
                  <h2>{sector.label}</h2>
                  <p>{sector.description}</p>
                  <span className="industry-card__link">View industry <ArrowRight aria-hidden="true" /></span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="industry-nationalization">
        <div className="container industry-nationalization__inner">
          <div><h2>National talent. Regional expertise.</h2><p>Our Emiratization and Saudization specialists support national workforce planning alongside our industry recruiters.</p></div>
          <div className="industry-nationalization__links">
            <Link className="text-link" to="/emiratization">Emiratization <ArrowRight aria-hidden="true" /></Link>
            <Link className="text-link" to="/saudization">Saudization <ArrowRight aria-hidden="true" /></Link>
          </div>
        </div>
      </section>
      <ContactCTA title="Your sector has its own hiring reality." description="Let’s build a search approach around it." />
    </>
  )
}
