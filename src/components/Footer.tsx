import { ArrowUpRight, Mail } from 'lucide-react'
import { contact, navigation } from '../data/content'

export function Footer() {
  const socials = [
    { label: 'Instagram', href: contact.instagram },
    { label: 'LinkedIn', href: contact.linkedin },
  ].filter((item): item is { label: string; href: string } => item.href !== null)

  return (
    <footer className="foot">
      <div className="wrap">
        <div className="top">
          <div className="name">
            EE Association
            <span>{contact.location}</span>
            <div className="contact-links">
              {contact.email ? (
                <a href={`mailto:${contact.email}`}>
                  <Mail size={16} /> {contact.email}
                </a>
              ) : (
                <span className="contact-note">Official contact channels coming soon.</span>
              )}
              {socials.map((social) => (
                <a key={social.label} href={social.href} target="_blank" rel="noreferrer">
                  {social.label} <ArrowUpRight size={14} />
                </a>
              ))}
            </div>
          </div>
          <ul>
            {navigation.map((item) => (
              <li key={item.to}><a href={item.to}>{item.name}</a></li>
            ))}
          </ul>
        </div>
        <div className="legal">
          <span>© {new Date().getFullYear()} EE Association, CET</span>
          <span>Official website · Content subject to departmental approval</span>
        </div>
      </div>
    </footer>
  )
}
