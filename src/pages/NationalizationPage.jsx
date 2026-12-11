import { ArrowLeft, ArrowRight, Check } from 'lucide-react'
import { Link } from 'react-router-dom'
import ContactCTA from '../components/ContactCTA.jsx'
import Reveal from '../components/motion/Reveal.jsx'
import '../service-content.css'

const marketContent = {
  uae: {
    name: 'Emiratization', region: 'UAE', nationality: 'UAE national', specialist: 'Sana Sadaf',
    introduction: 'We help employers attract, place and retain UAE national talent as part of a long-term workforce plan.',
    heading: 'National talent, built into your hiring strategy.',
    other: { name: 'Saudization', to: '/saudization' },
  },
  ksa: {
    name: 'Saudization', region: 'KSA', nationality: 'Saudi national', specialist: 'Syed Daniyal',
    introduction: 'We help employers entering or growing in Saudi Arabia attract, place and retain Saudi national talent.',
    heading: 'Build a Saudi workforce with confidence.',
    other: { name: 'Emiratization', to: '/emiratization' },
  },
}

export default function NationalizationPage({ market = 'uae' }) {
  const content = marketContent[market] || marketContent.uae
  const capabilities = [
    { title: 'Sourcing', description: `Access to ${content.nationality} professionals across our key industries.` },
    { title: 'Role & career mapping', description: 'Matching national talent to roles with real growth paths.' },
    { title: 'Retention support', description: 'Guidance on onboarding and engagement after placement.' },
  ]

  return (
    <>
      <section className="page-hero page-hero--nationalization">
        <div className="container page-hero__grid">
          <Reveal as="div" className="page-hero__copy" amount={0.35}>
            <Link className="back-link" to="/services/nationalization"><ArrowLeft aria-hidden="true" /> Nationalization</Link>
            <h1>{content.name} recruitment.</h1>
            <p>{content.introduction}</p>
            <Link className="button button--primary" to="/contact">Discuss {content.name} <ArrowRight aria-hidden="true" /></Link>
          </Reveal>
          <Reveal as="div" className="nationalization-lead" direction="left" delay={0.12} amount={0.25}>
            <span className="nationalization-lead__region">{content.region}</span>
            <div><p>Your dedicated specialist</p><h2>{content.specialist}</h2><p>{content.name} Specialist</p><Link className="text-link" to="/team">Meet our team <ArrowRight aria-hidden="true" /></Link></div>
          </Reveal>
        </div>
      </section>
      <section className="section section--white">
        <div className="container">
          <div className="section-heading section-heading--split"><h2>{content.heading}</h2><p>A dedicated specialist works with your team to understand roles, goals and culture before engaging candidates.</p></div>
          <div className="service-capabilities">
            {capabilities.map((capability) => <article key={capability.title}><Check aria-hidden="true" /><h3>{capability.title}</h3><p>{capability.description}</p></article>)}
          </div>
        </div>
      </section>
      <ContactCTA title={`Build a lasting ${content.nationality} workforce.`} description="Talk to our specialist about your hiring priorities and long-term workforce plan." primaryLabel={`Discuss ${content.name}`} secondaryLabel={`See ${content.other.name}`} secondaryTo={content.other.to} />
    </>
  )
}
