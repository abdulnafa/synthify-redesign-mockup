import { ChevronRight, Download, Instagram, Linkedin, Mail, MapPin, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import { allServices, brand, contactInfo, copyrightYear, socialLinks } from '../data/siteData.js'
import './SiteFooter.css'

const quickLinks = [
  { label: 'About Us', to: '/about' },
  { label: 'Our Team', to: '/team' },
  { label: 'Services', to: '/services' },
  { label: 'Industries', to: '/industries' },
  { label: 'Jobs & Careers', to: '/jobs' },
  { label: 'Insights', to: '/insights' },
  { label: 'FAQs', to: '/faq' },
  { label: 'Contact Us', to: '/contact' },
]

const serviceLinks = allServices.map(({ title, slug }) => ({ label: title, to: `/services/${slug}` }))
const socialIcons = { LinkedIn: Linkedin, Instagram }

function LinkColumn({ title, links }) {
  return (
    <nav aria-label={`Footer ${title.toLowerCase()}`}>
      <h2>{title}</h2>
      <ul className="site-footer__links">
        {links.map(({ label, to }) => (
          <li key={to}>
            <Link to={to}><ChevronRight aria-hidden="true" /><span>{label}</span></Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__wrap">
        <div className="site-footer__columns">
          <div className="site-footer__identity">
            <Link to="/" aria-label="Synthify home">
              <img src={brand.logoDark} alt="Synthify HR Solutions" width="280" height="82" loading="lazy" />
            </Link>
            <a className="site-footer__download" download href={`${import.meta.env.BASE_URL}assets/Synthify-Company-Profile.pdf`}>
              <Download size={17} aria-hidden="true" /> Download Profile
            </a>
          </div>
          <LinkColumn title="Quick Links" links={quickLinks} />
          <LinkColumn title="Services" links={serviceLinks} />
          <div>
            <h2>Contact Information</h2>
            <address className="site-footer__contact">
              <Link to="/contact"><MapPin aria-hidden="true" />{contactInfo.address}</Link>
              <a href={contactInfo.phoneHref}><Phone aria-hidden="true" />{contactInfo.phone}</a>
              <a href={contactInfo.emailHref}><Mail aria-hidden="true" />{contactInfo.email}</a>
            </address>
            <ul className="site-footer__socials" aria-label="Social media">
              {socialLinks.map(({ label, href }) => {
                const Icon = socialIcons[label]
                return (
                  <li key={label}>
                    <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label}>
                      <Icon size={19} aria-hidden="true" />
                    </a>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
        <div className="site-footer__bottom">
          <p>© {copyrightYear} Synthify HR Solutions. All rights reserved.</p>
          <nav aria-label="Legal"><Link to="/privacy">Privacy Policy</Link><Link to="/terms">Terms &amp; Conditions</Link></nav>
        </div>
      </div>
    </footer>
  )
}
