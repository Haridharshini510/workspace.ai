import {
  AlarmClock, BriefcaseBusiness, CalendarDays, CodeXml,
  FileText, GraduationCap, MailCheck, Megaphone, type LucideIcon,
} from 'lucide-react'
import { categoryStrip } from '@/lib/landing-content'

const icons: Record<typeof categoryStrip.labels[number], LucideIcon> = {
  Internships: BriefcaseBusiness,
  Hackathons: CodeXml,
  Deadlines: AlarmClock,
  Applications: FileText,
  Events: CalendarDays,
  'Follow-ups': MailCheck,
  Scholarships: GraduationCap,
  Announcements: Megaphone,
}

export function MarqueeTicker() {
  const categories = categoryStrip.labels.map(label => {
    const Icon = icons[label]
    return (
      <li key={label}>
        <Icon size={21} strokeWidth={1.75} aria-hidden="true" />
        {label}
      </li>
    )
  })

  return (
    <section className="strip" aria-labelledby="category-caption">
      <p id="category-caption" className="strip-caption rv">{categoryStrip.caption}</p>
      <div className="category-window">
        <div className="marquee">
          <ul>{categories}</ul>
          <ul aria-hidden="true">{categories}</ul>
        </div>
      </div>
    </section>
  )
}
