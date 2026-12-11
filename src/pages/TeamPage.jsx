import { Mail } from 'lucide-react'
import ContactCTA from '../components/ContactCTA.jsx'
import TeamPortrait from '../components/TeamPortrait.jsx'
import Reveal from '../components/motion/Reveal.jsx'
import { legacyTeamMembers, teamMembers } from '../data/siteData.js'
import '../corporate-content.css'

function TeamGroup({ title, description, members, founding = false }) {
  if (!members.length) return null
  return (
    <section className={founding ? 'section section--white' : 'section section--mist'}>
      <div className="container">
        <div className="corporate-section-head"><div><h2 className="corporate-heading">{title}</h2><p>{description}</p></div></div>
        <div className={'corporate-people' + (founding ? ' corporate-people--founders' : '')}>
          {members.map((member) => (
            <article className="corporate-person" key={member.name}>
              <TeamPortrait member={member} />
              <div><h3>{member.name}</h3><p className="corporate-person__role">{member.title || 'Team member'}</p>
                {member.bio ? <p className="corporate-person__bio">{member.bio}</p> : null}
                {member.email ? <a className="corporate-person__email" href={'mailto:' + member.email}><Mail aria-hidden="true" /> Email {member.name.split(' ')[0]}</a> : null}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function TeamPage() {
  return (
    <>
      <section className="page-hero page-hero--compact"><Reveal as="div" className="container page-hero__compact-grid" amount={0.35}><h1>People who know the market.</h1><p>A Dubai-based team across recruitment, nationalization and HR. We bring specialist knowledge and thoughtful candidate care to every brief.</p></Reveal></section>
      <TeamGroup title="Founding team." description="Connecting people strategy with business priorities." members={teamMembers.filter((member) => member.founding)} founding />
      <TeamGroup title="Our team." description="The people behind the work, across the UAE and GCC." members={[...teamMembers.filter((member) => !member.founding), ...legacyTeamMembers]} />
      <ContactCTA title="A better people conversation starts here." />
    </>
  )
}
