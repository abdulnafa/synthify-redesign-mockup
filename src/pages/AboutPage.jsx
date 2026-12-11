import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import ContactCTA from '../components/ContactCTA.jsx'
import TeamPortrait from '../components/TeamPortrait.jsx'
import Reveal from '../components/motion/Reveal.jsx'
import { companyContent, teamMembers } from '../data/siteData.js'
import '../corporate-content.css'

export default function AboutPage() {
  const founders = teamMembers.filter((member) => member.founding)

  return (
    <>
      <section className="page-hero page-hero--about">
        <div className="container page-hero__grid">
          <Reveal as="div" className="page-hero__copy" amount={0.35}>
            <h1>People are the foundation of every business.</h1>
            <p>{companyContent.intro}</p>
            <Link className="button button--primary" to="/contact">Start a conversation <ArrowRight aria-hidden="true" /></Link>
          </Reveal>
          <Reveal as="div" className="page-hero__media" direction="left" delay={0.12} amount={0.25}><img src="./assets/generated/hero-team.webp" alt="A leadership team collaborating in Dubai" /></Reveal>
        </div>
      </section>
      <section className="section section--white">
        <div className="container">
          <div className="corporate-story">
            <h2 className="corporate-heading">Who we are.</h2>
            <div><p className="corporate-lead">We help organisations make confident hiring decisions and build stronger workplaces.</p><p>{companyContent.overview}</p><p className="corporate-story__detail">From a critical leadership appointment to a fast-growing team, Synthify combines market insight, disciplined execution and a practical understanding of the regional business environment.</p>
              <ul className="corporate-principles"><li>Consultative, business-led approach</li><li>Dedicated recruiters in key industries</li><li>Clear communication and accountable delivery</li></ul>
            </div>
          </div>
          <div className="corporate-purpose"><article><h2>Our vision</h2><p>{companyContent.vision}</p></article><article><h2>Our mission</h2><p>{companyContent.mission}</p></article></div>
          <div className="corporate-story corporate-values">
            <h2 className="corporate-heading">The values behind our work.</h2>
            <div>{companyContent.values.map((value) => <article key={value.title}><h3>{value.title}</h3><p>{value.description}</p></article>)}</div>
          </div>
        </div>
      </section>
      <section className="section section--mist">
        <div className="container">
          <div className="corporate-section-head"><div><h2 className="corporate-heading">Founding team.</h2><p>Leadership rooted in people strategy and recruitment delivery.</p></div><Link className="text-link" to="/team">Meet the full team <ArrowRight aria-hidden="true" /></Link></div>
          <div className="corporate-people corporate-people--founders">
            {founders.map((member) => <article className="corporate-person" key={member.name}><TeamPortrait member={member} /><div><h3>{member.name}</h3><p className="corporate-person__role">{member.title || 'Team member'}</p>{member.bio ? <p className="corporate-person__bio">{member.bio}</p> : null}</div></article>)}
          </div>
        </div>
      </section>
      <ContactCTA title="Let’s build what’s next. Together." />
    </>
  )
}
