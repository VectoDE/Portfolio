import type { Metadata } from "next"

import { pageMetadata } from "@/lib/seo"
import { Suspense } from "react"

import { MainNav } from "@/components/main-nav"
import { SiteFooter } from "@/components/site-footer"
import { ProjectsGrid } from "@/components/projects-grid"
import { ProjectsSkeleton } from "@/components/skeletons/projects-skeleton"
import { NewsletterForm } from "@/components/newsletter-form"
import { getDictionary } from "@/lib/i18n"
import { getLocale } from "@/lib/locale"

export const dynamic = "force-dynamic"

export const metadata: Metadata = pageMetadata({
  title: "Projects",
  description:
    "Apps, bots and tools by Tim Hauke, from the cooking app Tellersonne to the Discord bot VectoBeat. Most of them are open source.",
  path: "/projects",
})

export default async function ProjectsPage() {
  const locale = await getLocale()
  const t = getDictionary(locale)

  return (
    <div className="flex min-h-screen flex-col">
      <MainNav />

      <main id="main" className="flex-1">
        <section aria-labelledby="projects-title" className="relative overflow-hidden border-b">
          <div aria-hidden="true" className="blueprint pointer-events-none absolute inset-0" />
          <div className="container relative px-4 py-12 md:px-6 md:py-20">
            <p className="micro text-primary">{t.projects.kicker}</p>
            <h1
              id="projects-title"
              className="mt-4 font-display text-5xl leading-[0.98] md:text-7xl"
            >
              {t.projects.title}
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">
              {t.projects.description}
            </p>
          </div>
        </section>

        <div className="container px-4 py-12 md:px-6 md:py-16">
          <Suspense fallback={<ProjectsSkeleton />}>
            <ProjectsGrid />
          </Suspense>
        </div>

        <section aria-labelledby="newsletter-heading" className="border-t bg-card">
          <div className="container grid gap-8 px-4 py-14 md:grid-cols-2 md:items-center md:px-6 md:py-20">
            <div className="max-w-xl">
              <h2 id="newsletter-heading" className="font-display text-3xl md:text-4xl">
                {t.footer.newsletter}
              </h2>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                {t.footer.newsletterHint}
              </p>
            </div>
            <NewsletterForm showIntro={false} />
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
