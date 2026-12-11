import '../corporate-content.css'

export default function TeamPortrait({ member }) {
  const initials = member.name.split(/\s+/).filter(Boolean).map((part) => part[0]).slice(0, 2).join('')

  return member.image ? (
    <img className="corporate-portrait" src={member.image} alt={member.name} loading="lazy" style={member.imagePosition ? { objectPosition: member.imagePosition } : undefined} />
  ) : (
    <div className="corporate-portrait corporate-portrait--initials" aria-hidden="true"><span>{initials}</span></div>
  )
}
