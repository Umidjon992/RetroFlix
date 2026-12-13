import { Mail, Phone } from "lucide-react"
import Footer from "@/components/Footer"
import SiteHeader from "@/components/SiteHeader"

// Общий каркас текстовых страниц: помощь, конфиденциальность, условия
export default function InfoPage({ icon: Icon, title, subtitle, children }) {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-10 sm:px-6 lg:px-8">
        <header className="mb-10 text-center">
          <span className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/15 text-primary">
            <Icon className="h-7 w-7" aria-hidden="true" />
          </span>
          <h1 className="text-3xl sm:text-4xl">{title}</h1>
          {subtitle && <p className="mt-2 text-muted-foreground">{subtitle}</p>}
        </header>
        <div className="space-y-5">{children}</div>
      </main>
      <Footer />
    </div>
  )
}

export function InfoSection({ title, children }) {
  return (
    <section className="rounded-2xl border border-border bg-card p-6">
      <h2 className="mb-3 text-2xl">{title}</h2>
      <div className="space-y-3 leading-relaxed text-muted-foreground">{children}</div>
    </section>
  )
}

export function InfoList({ items }) {
  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li key={typeof item === "string" ? item : item.key} className="flex items-start gap-3">
          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
          <span>{typeof item === "string" ? item : item.content}</span>
        </li>
      ))}
    </ul>
  )
}

export function ContactLinks({ email }) {
  const linkClass =
    "inline-flex h-11 items-center gap-2 rounded-full border border-border bg-background px-5 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"

  return (
    <div className="flex flex-wrap gap-3 pt-1">
      <a href={`mailto:${email}`} className={linkClass}>
        <Mail className="h-4 w-4" aria-hidden="true" />
        {email}
      </a>
      <a href="tel:+78001234567" className={linkClass}>
        <Phone className="h-4 w-4" aria-hidden="true" />
        8 (800) 123-45-67
      </a>
    </div>
  )
}
