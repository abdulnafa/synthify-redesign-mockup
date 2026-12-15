import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { sectors } from '../data/siteData.js'
import './HomeIndustries.css'

const featuredSlugs = [
  'technology-ai-it',
  'construction',
  'banking-financial-services',
  'healthcare',
  'insurance-reinsurance',
]

const featuredIndustries = featuredSlugs.map(slug => sectors.find(sector => sector.slug === slug))

export default function HomeIndustries() {
  return (
    <section className="home-industries" id="industries" aria-labelledby="sectors-heading">
      <div className="container">
        <div className="home-industries__head">
          <h2 id="sectors-heading">Industries we serve</h2>
          <Link className="home-industries__directory" to="/industries">Explore all industries <ArrowRight size={18} aria-hidden="true" /></Link>
        </div>
        <ul className="home-industries__list">
          {featuredIndustries.map((industry, index) => {
            const isLead = index === 0
            const titleId = `home-industry-${industry.slug}`
            return (
              <li key={industry.slug} className={isLead ? 'home-industries__lead' : 'home-industries__row'}>
                <Link to={`/industries/${industry.slug}`} aria-labelledby={titleId}>
                  <span className="home-industries__photo">
                    <img src={isLead ? industry.detailImage : industry.image} alt="" loading="lazy" decoding="async" />
                  </span>
                  <div className="home-industries__copy">
                    <h3 id={titleId}>{industry.slug === 'healthcare' ? 'Hospital & Healthcare' : industry.label}</h3>
                    <p>{isLead ? industry.description : industry.roles.slice(0, 2).join(' · ')}</p>
                  </div>
                  <span className="home-industries__arrow"><ArrowUpRight aria-hidden="true" /></span>
                </Link>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
