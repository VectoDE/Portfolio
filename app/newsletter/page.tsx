import type { Metadata } from "next"
import Link from "next/link"
import { ArrowUpRight, Mail, ShieldCheck } from "lucide-react"

import { pageMetadata } from "@/lib/seo"
import { MainNav } from "@/components/main-nav"
import { SiteFooter } from "@/components/site-footer"
import { NewsletterForm } from "@/components/newsletter-form"
import { getDictionary } from "@/lib/i18n"
import { getLocale } from "@/lib/locale"

export const metadata: Metadata = pageMetadata({
  title: "Newsletter",
  description:
    "A short email from Tim Hauke when a project launches or changes a lot. Unsubscribe with one click.",
  path: "/newsletter",
})

export default async function NewsletterPage() {
  const locale = await getLocale()
  const dictionary = getDictionary(locale)
  const t = dictionary.newsletterPage

  return (
    <div className="flex min-h-screen flex-col">
      <MainNav />

      <main id="main" className="flex-1">
        <section aria-labelledby="newsletter-title" className="relative overflow-hidden border-b">
          <div aria-hidden="true" className="blueprint pointer-events-none absolute inset-0" />
          <div className="container relative px-4 py-12 md:px-6 md:py-20">
            <p className="micro text-primary">{t.kicker}</p>
            <h1
              id="newsletter-title"
              className="mt-4 max-w-3xl font-display text-5xl leading-[0.98] md:text-7xl"
            >
              {t.title}
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">
              {t.lead}
            </p>
          </div>
        </section>

        <div className="container grid gap-12 px-4 py-12 md:px-6 md:py-16 lg:grid-cols-[1fr_26rem] lg:gap-20">
          <section aria-labelledby="what-heading">
            <h2 id="what-heading" className="font-display text-3xl md:text-4xl">
              {t.whatTitle}
            </h2>
            <ul className="mt-6 max-w-2xl">
              {t.items.map((item, index) => (
                <li key={item.title} className="border-t py-6 first:border-t-0 first:pt-0">
                  <div className="flex items-baseline gap-4">
                    <span className="micro shrink-0 text-primary">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="text-lg font-semibold">{item.title}</h3>
                      <p className="mt-1 leading-relaxed text-muted-foreground">{item.text}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <aside className="space-y-8">
            <div className="rounded-xl border bg-card p-6">
              <div className="mb-5 flex items-center gap-2">
                <Mail className="h-4 w-4 text-primary" aria-hidden="true" />
                <h2 className="text-sm font-semibold">{dictionary.footer.newsletter}</h2>
              </div>
              <NewsletterForm showIntro={false} />
            </div>

            <div className="border-t pt-5">
              <h2 className="font-display text-2xl">{t.manageTitle}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t.manageText}</p>
              <Link
                href="/unsubscribe"
                className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-primary underline-offset-4 hover:underline"
              >
                {t.preferencesLink}
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>

            <div className="border-t pt-5">
              <h2 className="flex items-center gap-2 text-sm font-semibold">
                <ShieldCheck className="h-4 w-4 text-primary" aria-hidden="true" />
                {t.privacyTitle}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t.privacyText}</p>
              <Link
                href="/privacy"
                className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-primary underline-offset-4 hover:underline"
              >
                {dictionary.footer.privacy}
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </aside>
        </div>
      </main>

      <SiteFooter />
    </div>
  )
}
