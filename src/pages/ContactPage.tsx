import { Building2, Mail, Phone } from 'lucide-react'
import { CONTACT } from '../config/contact'

export function ContactPage() {
  const rows = [
    { icon: Building2, label: 'Organization', value: CONTACT.organization, href: '' },
    { icon: Mail, label: 'Email', value: CONTACT.email, href: `mailto:${CONTACT.email}` },
    { icon: Phone, label: 'Phone', value: CONTACT.phone, href: `tel:${CONTACT.phone}` },
  ].filter((row) => row.value)

  return (
    <div className="max-w-2xl space-y-6 px-4 py-7 sm:px-6 lg:pl-10">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Contact</h1>
        <p className="mt-2 text-muted">
          For questions about BreastCare, to report a problem, or to suggest an improvement.
        </p>
      </div>

      {rows.length > 0 ? (
        <ul className="divide-y divide-line/60 rounded-xl border border-line/60 bg-surface shadow-sm">
          {rows.map(({ icon: Icon, label, value, href }) => (
            <li key={label} className="flex items-center gap-4 p-5">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-canvas text-nav-active dark:text-indigo-300">
                <Icon size={22} aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm text-muted">{label}</p>
                {href ? (
                  <a href={href} className="font-medium hover:underline">
                    {value}
                  </a>
                ) : (
                  <p className="font-medium">{value}</p>
                )}
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="rounded-xl border border-dashed border-line p-6 text-muted">
          Contact details have not been added yet.
        </p>
      )}

      <p className="text-sm text-muted">
        Do not send patient names or other identifying information by email.
      </p>
    </div>
  )
}
