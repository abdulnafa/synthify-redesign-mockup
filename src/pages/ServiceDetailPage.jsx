import { ArrowLeft, ArrowRight, Check } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import ContactCTA from '../components/ContactCTA.jsx'
import Reveal from '../components/motion/Reveal.jsx'
import { allServices, sectors, serviceAliases, serviceDetails } from '../data/siteData.js'
import NotFoundPage from './NotFoundPage.jsx'
import '../service-content.css'

export default function ServiceDetailPage() {
  const { serviceSlug } = useParams()
  const canonicalSlug = serviceAliases[serviceSlug] || serviceSlug
  const service = allServices.find((item) => item.slug === canonicalSlug)
  const detail = serviceDetails[canonicalSlug]

  if (!service || !detail) return <NotFoundPage />

  const relatedIndustries = (detail.relatedIndustries || [])
    .map((slug) => sectors.find((industry) => industry.slug === slug))
    .filter(Boolean)
  const specialistService = canonicalSlug === 'recruitment'
    ? { title: 'Need high-volume hiring?', label: 'Explore Bulk Recruitment', to: '/services/bulk-recruitment' }
    : canonicalSlug === 'hr-outsourcing-bpo'
      ? { title: 'Looking for payroll support?', label: 'Explore Payroll Solutions', to: '/services/payroll-solutions' }
      : null

  return (
    <>
      <section className="page-hero page-hero--service-detail">
        <div className="container page-hero__grid">
          <Reveal as="div" className="page-hero__copy" amount={0.35}>
            <Link className="back-link" to="/services"><ArrowLeft aria-hidden="true" /> All services</Link>
            <h1>{service.title}</h1>
            <p>{detail.lede}</p>
            <Link className="button button--primary" to="/contact">
              Discuss your needs <ArrowRight aria-hidden="true" />
            </Link>
          </Reveal>
          <Reveal as="div" className="page-hero__media" direction="left" delay={0.12} amount={0.25}>
            <img src={service.image || './assets/generated/workforce-planning.webp'} alt="Synthify consultants planning a people solution" />
          </Reveal>
        </div>
      </section>

      <section className="section section--mist">
        <Reveal as="div" className="container editorial-split">
          <h2>{detail.overview}</h2>
          <div className="deliverable-list" aria-label={`${service.title} deliverables`}>
            {detail.deliverables.map((item) => (
              <div className="deliverable-list__item" key={item}><Check aria-hidden="true" /><span>{item}</span></div>
            ))}
          </div>
        </Reveal>
      </section>

      {detail.capabilities?.length ? (
        <section className="section section--white">
          <div className="container">
            <div className="section-heading section-heading--split">
              <h2>How we support you.</h2>
              <p>Specialist expertise, shaped around the priorities of your organisation.</p>
            </div>
            <div className="service-capabilities">
              {detail.capabilities.map((capability) => (
                <article key={capability.title}>
                  <h3>{capability.title}</h3>
                  <p>{capability.description}</p>
                  {capability.to ? <Link className="text-link" to={capability.to}>Learn more <ArrowRight aria-hidden="true" /></Link> : null}
                </article>
              ))}
            </div>
            {specialistService ? (
              <div className="service-specialism">
                <h3>{specialistService.title}</h3>
                <Link className="text-link" to={specialistService.to}>{specialistService.label} <ArrowRight aria-hidden="true" /></Link>
              </div>
            ) : null}
          </div>
        </section>
      ) : null}

      {detail.process?.length ? <section className="section section--mist">
        <div className="container">
          <Reveal as="div" className="section-heading section-heading--split">
            <h2>A clear route from brief to outcome.</h2>
            <p>Simple milestones, open communication and a process that stays accountable.</p>
          </Reveal>
          <Reveal as="ol" className="process-line process-line--light" delay={0.08} amount={0.1}>
            {detail.process.map((step, index) => (
              <li key={step}>
                <span>{index + 1}</span>
                <strong>{step}</strong>
              </li>
            ))}
          </Reveal>
        </div>
      </section> : null}

      <section className="section section--navy">
        <Reveal as="div" className="container detail-columns">
          <div>
            <h2>What better support makes possible.</h2>
            <ul className="benefit-list">
              {detail.benefits.map((benefit) => <li key={benefit}>{benefit}</li>)}
            </ul>
          </div>
          <div>
            <h3>{relatedIndustries.length ? 'Relevant industries' : 'Designed for'}</h3>
            {relatedIndustries.length ? (
              <ul className="service-industry-links">
                {relatedIndustries.map((industry) => <li key={industry.slug}><Link to={`/industries/${industry.slug}`}>{industry.label}<ArrowRight aria-hidden="true" /></Link></li>)}
              </ul>
            ) : (
              <ul className="audience-list">
                {(detail.idealFor || []).map((item) => <li key={item}>{item}</li>)}
              </ul>
            )}
          </div>
        </Reveal>
      </section>
      <ContactCTA title={`Ready to discuss ${service.shortTitle || service.title}?`} description="Tell us the outcome you need and we’ll help shape the route." />
    </>
  )
}
