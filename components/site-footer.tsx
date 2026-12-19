"use client"

import Link from "next/link"
import { ArrowUp, ArrowUpRight, Mail } from "lucide-react"

import { profile } from "@/lib/content"
import { useI18n } from "@/hooks/use-i18n"

const linkClass =
  "text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline"

export function SiteFooter() {
  const { t } = useI18n()

  const handleOpenCookieSettings = () => {
    window.dispatchEvent(new Event("open-cookie-settings"))
  }

  const siteLinks = [
    { href: "/", label: t.nav.home },
    { href: "/projects", label: t.nav.projects },
    { href: "/about", label: t.nav.about },
    { href: "/contact", label: t.nav.contact },
    { href: "/newsletter", label: t.footer.newsletter },
  ]

  const legalLinks = [
    { href: "/privacy", label: t.footer.privacy },
    { href: "/impressum", label: t.footer.imprint },
  ]

  return (
    <footer className="border-t bg-card">
      <div className="container px-4 py-14 md:px-6 md:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr]">
          <div className="max-w-md">
            <p className="font-display text-4xl leading-none md:text-5xl">Tim Hauke</p>
            <p className="mt-4 leading-relaxed text-muted-foreground">{t.footer.tagline}</p>
            <a
              href={`mailto:${profile.contact.email}`}
              className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-primary underline-offset-4 hover:underline"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              {profile.contact.email}
            </a>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            <nav aria-label={t.footer.site}>
              <h2 className="micro text-foreground">{t.footer.site}</h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                {siteLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className={linkClass}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label={t.footer.elsewhere}>
              <h2 className="micro text-foreground">{t.footer.elsewhere}</h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                {profile.links.map((link) => (
                  <li key={link.url}>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer me"
                      className={linkClass}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label={t.footer.legal} className="col-span-2 sm:col-span-1">
              <h2 className="micro text-foreground">{t.footer.legal}</h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                {legalLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className={linkClass}>
                      {link.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <button type="button" onClick={handleOpenCookieSettings} className={linkClass}>
                    {t.footer.cookies}
                  </button>
                </li>
                <li>
                  <a
                    href="https://github.com/VectoDE/Portfolio"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline"
                  >
                    {t.footer.source}
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </nav>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} Tim Hauke · UplyTech. {t.footer.rights}
          </p>
          <a
            href="#main"
            className="inline-flex items-center gap-1.5 underline-offset-4 hover:text-foreground hover:underline"
          >
            {t.common.backToTop}
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  )
}
