import type { Metadata } from "next"

import { pageMetadata } from "@/lib/seo"
import { Suspense } from "react"
import Link from "next/link"
import { ArrowRight, ArrowUpRight, MapPin } from "lucide-react"

import { Button } from "@/components/ui/button"
import { CareerTimeline } from "@/components/career-timeline"
import { CertificatesShowcase } from "@/components/certificates-showcase"
import { CopyEmail } from "@/components/copy-email"
import { MainNav } from "@/components/main-nav"
import { ProjectRow } from "@/components/project-row"
import { ProjectsEmpty } from "@/components/project-card"
import { Portrait } from "@/components/portrait"
import { SectionHeading } from "@/components/section-heading"
import { SiteFAQ } from "@/components/site-faq"
import { SiteFooter } from "@/components/site-footer"
import { SkillsShowcase } from "@/components/skills-showcase"
import { UplyTechBand } from "@/components/uplytech-band"
import { ProjectsSkeleton } from "@/components/skeletons/projects-skeleton"
import { CertificatesShowcaseSkeleton } from "@/components/skeletons/certificates-showcase-skeleton"
import { profile } from "@/lib/content"
import { getDictionary } from "@/lib/i18n"
import { getLocale } from "@/lib/locale"
import { getAllProjects, getFeaturedProjects } from "@/lib/projects"

export const metadata: Metadata = pageMetadata({
  title: `${profile.name} | Full-stack developer in Itzehoe`,
  description:
    "Tim Hauke builds websites, web apps, APIs and Discord bots, and hosts what he ships. Founder of UplyTech, coding since 2017.",
  path: "/",
  absoluteTitle: true,
})

export const revalidate = 0

async function FeaturedWork() {
  const featured = await getFeaturedProjects(4)
  const projects = featured.length > 0 ? featured : (await getAllProjects()).slice(0, 4)

  if (projects.length === 0) {
    return <ProjectsEmpty />
  }

  return (
    <div className="border-b">
      {projects.map((project, index) => (
        <ProjectRow key={project.id} project={project} index={index + 1} />
      ))}
    </div>
  )
}

export default async function Home() {
  const locale = await getLocale()
  const t = getDictionary(locale)

  const facts = [
    { term: t.home.facts.basedIn, detail: t.home.facts.place },
    { term: t.home.facts.role, detail: t.home.facts.roleValue },
    { term: t.home.facts.codingSince, detail: String(profile.codingSince) },
    { term: t.home.facts.languages, detail: t.home.facts.languagesValue },
  ]

  return (
    <div className="flex min-h-screen flex-col">
      <MainNav />

      <main id="main" className="flex-1">
        <section aria-labelledby="hero-heading" className="relative overflow-hidden border-b">
          <div aria-hidden="true" className="blueprint pointer-events-none absolute inset-0" />
          <div className="container relative grid gap-12 px-4 pb-14 pt-10 md:px-6 md:pb-20 md:pt-16 lg:grid-cols-[1fr_21rem] lg:items-end lg:gap-16 xl:grid-cols-[1fr_24rem]">
            <div className="max-w-3xl">
              <p
                className="animate-rise inline-flex items-center gap-2 rounded-full border bg-background/70 px-3 py-1 text-xs font-medium"
                style={{ animationDelay: "0ms" }}
              >
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-primary opacity-50 motion-safe:animate-ping" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
                </span>
                {t.home.availability}
              </p>

              <p
                className="animate-rise micro mt-8 text-primary"
                style={{ animationDelay: "60ms" }}
              >
                {t.home.eyebrow}
              </p>
              <h1
                id="hero-heading"
                className="animate-rise mt-4 font-display text-[clamp(3.25rem,9vw,7rem)] leading-[0.94] tracking-[-0.02em]"
                style={{ animationDelay: "120ms" }}
              >
                Tim Hauke
              </h1>
              <p
                className="animate-rise mt-6 max-w-2xl text-xl leading-relaxed md:text-2xl"
                style={{ animationDelay: "180ms" }}
              >
                {t.home.lead}
              </p>
              <p
                className="animate-rise mt-3 text-muted-foreground"
                style={{ animationDelay: "240ms" }}
              >
                {t.home.secondary}
              </p>

              <div
                className="animate-rise mt-8 flex flex-wrap items-center gap-3"
                style={{ animationDelay: "300ms" }}
              >
                <Button asChild size="lg" className="rounded-full">
                  <Link href="/projects">
                    {t.home.ctaWork}
                    <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
                <CopyEmail email={profile.contact.email} />
              </div>
            </div>

            <div
              className="animate-rise mx-auto w-full max-w-[15rem] sm:max-w-xs lg:max-w-none"
              style={{ animationDelay: "180ms" }}
            >
              <div className="inspector-frame">
                <Portrait
                  priority
                  sizes="(min-width: 1024px) 384px, (min-width: 640px) 320px, 240px"
                  className="aspect-[4/5] bg-white"
                />
                <span className="inspector-handle" aria-hidden="true" />
              </div>
              <div className="mt-6 flex items-center justify-between gap-4 border-t pt-3 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  {t.home.facts.place}
                </span>
                <span className="font-medium tracking-[0.14em]">DE / EN</span>
              </div>
            </div>
          </div>

          <dl className="relative border-t">
            <div className="container grid grid-cols-2 gap-px bg-border px-0 md:grid-cols-4">
              {facts.map((fact) => (
                <div key={fact.term} className="bg-background px-4 py-5 md:px-6">
                  <dt className="micro text-muted-foreground">{fact.term}</dt>
                  <dd className="mt-2 text-sm font-medium leading-snug">{fact.detail}</dd>
                </div>
              ))}
            </div>
          </dl>
        </section>

        <section aria-labelledby="work-heading" className="container px-4 py-16 md:px-6 md:py-24">
          <SectionHeading
            id="work-heading"
            kicker={t.home.work.kicker}
            title={t.home.work.title}
            description={t.home.work.description}
            action={{ href: "/projects", label: t.home.work.action }}
          />
          <div className="mt-10">
            <Suspense fallback={<ProjectsSkeleton />}>
              <FeaturedWork />
            </Suspense>
          </div>
        </section>

        <section aria-labelledby="about-heading" className="border-t bg-card">
          <div className="container px-4 py-16 md:px-6 md:py-24">
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
              <div>
                <SectionHeading
                  id="about-heading"
                  kicker={t.home.about.kicker}
                  title={t.home.about.title}
                  description={t.home.about.description}
                  action={{ href: "/about", label: t.home.about.action }}
                />
                <dl className="mt-10 grid gap-6 sm:grid-cols-2">
                  <div>
                    <dt className="micro text-muted-foreground">{t.about.facts.focus}</dt>
                    <dd className="mt-2 leading-relaxed">{t.about.facts.focusValue}</dd>
                  </div>
                  <div>
                    <dt className="micro text-muted-foreground">{t.about.facts.openTo}</dt>
                    <dd className="mt-2 leading-relaxed">{t.home.availability}</dd>
                  </div>
                </dl>
              </div>
              <div>
                <h3 className="micro text-muted-foreground">{t.about.jump.career}</h3>
                <div className="mt-6">
                  <CareerTimeline limit={3} />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="services-heading" className="border-t">
          <div className="container px-4 py-16 md:px-6 md:py-24">
            <SectionHeading
              id="services-heading"
              kicker={t.home.services.kicker}
              title={t.home.services.title}
              description={t.home.services.description}
            />
            <ol className="mt-10 grid gap-x-12 md:grid-cols-2">
              {t.home.services.items.map((service, index) => (
                <li key={service.title} className="border-t py-6">
                  <div className="flex items-baseline gap-4">
                    <span className="micro shrink-0 text-primary">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 className="text-xl font-semibold">{service.title}</h3>
                  </div>
                  <p className="mt-2 max-w-prose pl-10 leading-relaxed text-muted-foreground">
                    {service.text}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section aria-labelledby="stack-heading" className="border-t bg-card">
          <div className="container px-4 py-16 md:px-6 md:py-24">
            <SectionHeading
              id="stack-heading"
              kicker={t.home.stack.kicker}
              title={t.home.stack.title}
              description={t.home.stack.description}
              action={{ href: "/about#stack", label: t.home.stack.action }}
            />
            <div className="mt-10">
              <SkillsShowcase levels={["Core"]} />
            </div>
          </div>
        </section>

        <section aria-labelledby="certificates-heading" className="border-t">
          <div className="container px-4 py-16 md:px-6 md:py-24">
            <SectionHeading
              id="certificates-heading"
              kicker={t.home.certificates.kicker}
              title={t.home.certificates.title}
              description={t.home.certificates.description}
              action={{ href: "/about#certificates", label: t.home.certificates.action }}
            />
            <div className="mt-10">
              <Suspense fallback={<CertificatesShowcaseSkeleton />}>
                <CertificatesShowcase />
              </Suspense>
            </div>
          </div>
        </section>

        <UplyTechBand />

        <section aria-labelledby="contact-heading" className="border-t">
          <div className="container grid gap-10 px-4 py-16 md:px-6 md:py-24 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <p className="micro text-primary">{t.home.contact.kicker}</p>
              <h2
                id="contact-heading"
                className="mt-4 max-w-3xl font-display text-5xl leading-[0.98] md:text-7xl"
              >
                {t.home.contact.title}
              </h2>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
                {t.home.contact.text}
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-stretch">
              <Button asChild size="lg" className="rounded-full">
                <Link href="/contact">
                  {t.home.contact.cta}
                  <ArrowUpRight className="ml-2 h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
              <CopyEmail email={profile.contact.email} compact />
            </div>
          </div>
        </section>

        <SiteFAQ />
      </main>

      <SiteFooter />
    </div>
  )
}
