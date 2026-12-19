import type { Metadata } from "next"
import Link from "next/link"
import { ArrowUpRight, MapPin } from "lucide-react"

import { pageMetadata } from "@/lib/seo"
import { Button } from "@/components/ui/button"
import { MainNav } from "@/components/main-nav"
import { SiteFooter } from "@/components/site-footer"
import { CareerTimeline } from "@/components/career-timeline"
import { OtherRoles } from "@/components/other-roles"
import { CertificatesShowcase } from "@/components/certificates-showcase"
import { SkillsShowcase } from "@/components/skills-showcase"
import { Portrait } from "@/components/portrait"
import { SectionHeading } from "@/components/section-heading"
import { UplyTechMark } from "@/components/uplytech-mark"
import { profile } from "@/lib/content"
import { getDictionary } from "@/lib/i18n"
import { getLocale } from "@/lib/locale"
import { getProjects } from "@/lib/projects"

export const metadata: Metadata = pageMetadata({
  title: "About",
  description:
    "Tim Hauke, self-taught full-stack developer from Itzehoe and founder of UplyTech: career, stack, certificates and contact details.",
  path: "/about",
  type: "profile",
})

export default async function AboutPage() {
  const locale = await getLocale()
  const t = getDictionary(locale).about
  const projects = await getProjects()
  const openSource = projects.filter((project) => project.githubUrl)

  return (
    <div className="flex min-h-screen flex-col">
      <MainNav />

      <main id="main" className="flex-1">
        <section aria-labelledby="about-title" className="relative overflow-hidden border-b">
          <div aria-hidden="true" className="blueprint pointer-events-none absolute inset-0" />
          <div className="container relative grid gap-12 px-4 py-12 md:px-6 md:py-20 lg:grid-cols-[minmax(0,20rem)_1fr] lg:gap-20">
            <div className="order-2 mx-auto w-full max-w-[15rem] lg:order-1 lg:mx-0 lg:max-w-none">
              <div className="inspector-frame">
                <Portrait
                  sizes="(min-width: 1024px) 320px, (min-width: 640px) 240px, 220px"
                  className="aspect-[4/5] bg-white"
                />
                <span className="inspector-handle" aria-hidden="true" />
              </div>
              <dl className="mt-8 space-y-4 border-t pt-5 text-sm">
                <div>
                  <dt className="micro text-muted-foreground">{t.facts.basedIn}</dt>
                  <dd className="mt-1.5 font-medium">{profile.location}</dd>
                </div>
                <div>
                  <dt className="micro text-muted-foreground">{t.facts.education}</dt>
                  {profile.education.map((entry) => (
                    <dd key={entry.title} className="mt-1.5 font-medium">
                      {[entry.title, entry.institution].filter(Boolean).join(", ")} ({entry.period})
                    </dd>
                  ))}
                </div>
                <div>
                  <dt className="micro text-muted-foreground">{t.facts.languages}</dt>
                  <dd className="mt-1.5 font-medium">{profile.languages.join(", ")}</dd>
                </div>
                <div>
                  <dt className="micro text-muted-foreground">{t.facts.openTo}</dt>
                  <dd className="mt-1.5 font-medium">{profile.availability}</dd>
                </div>
              </dl>
            </div>

            <div className="order-1 lg:order-2">
              <p className="micro text-primary">{t.kicker}</p>
              <h1
                id="about-title"
                className="mt-4 max-w-3xl font-display text-4xl leading-[1.02] sm:text-5xl md:text-6xl xl:text-7xl"
              >
                {t.title}
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">
                {t.lead}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild className="rounded-full">
                  <Link href="/contact">
                    {t.contact.cta}
                    <ArrowUpRight className="ml-2 h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
                <Button asChild variant="outline" className="rounded-full">
                  <Link href="/projects">{t.contact.projects}</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        <nav aria-label="On this page" className="border-b">
          <div className="container flex flex-wrap gap-x-6 gap-y-2 px-4 py-3.5 text-sm md:px-6">
            <span className="micro pt-1 text-muted-foreground">Index</span>
            {[
              { href: "#career", label: t.jump.career },
              { href: "#stack", label: t.jump.stack },
              { href: "#certificates", label: t.jump.certificates },
              { href: "#contact", label: t.jump.contact },
            ].map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>

        <section aria-labelledby="story-heading" className="container px-4 py-16 md:px-6 md:py-24">
          <div className="grid gap-10 lg:grid-cols-[16rem_1fr] lg:gap-20">
            <div>
              <p className="micro text-primary">00 / Story</p>
              <h2 id="story-heading" className="mt-3 font-display text-3xl md:text-4xl">
                {t.storyTitle}
              </h2>
            </div>
            <div className="max-w-2xl space-y-5 text-lg leading-relaxed text-muted-foreground">
              {t.story.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </section>

        <section id="career" aria-labelledby="career-heading" className="border-t bg-card">
          <div className="container px-4 py-16 md:px-6 md:py-24">
            <SectionHeading
              id="career-heading"
              kicker={t.career.kicker}
              title={t.career.title}
              description={t.career.description}
            />
            <div className="mt-10">
              <CareerTimeline />
            </div>
            <div className="mt-16 border-t pt-8">
              <h3 id="other-roles-heading" className="font-display text-2xl md:text-3xl">
                {t.otherRoles.title}
              </h3>
              <p className="mt-2 max-w-prose text-muted-foreground">{t.otherRoles.description}</p>
              <div className="mt-8">
                <OtherRoles />
              </div>
            </div>
          </div>
        </section>

        <section id="stack" aria-labelledby="stack-heading" className="border-t">
          <div className="container px-4 py-16 md:px-6 md:py-24">
            <SectionHeading
              id="stack-heading"
              kicker={t.stack.kicker}
              title={t.stack.title}
              description={t.stack.description}
            />
            <div className="mt-10">
              <SkillsShowcase />
            </div>
          </div>
        </section>

        <section aria-labelledby="operations-heading" className="border-t bg-card">
          <div className="container px-4 py-16 md:px-6 md:py-24">
            <SectionHeading
              id="operations-heading"
              kicker={t.operations.kicker}
              title={t.operations.title}
              description={t.operations.description}
            />
            <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_22rem] lg:gap-16">
              <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground">
                {t.operations.text}
              </p>
              <div className="rounded-xl border bg-background p-6">
                <div className="flex items-center gap-3">
                  <UplyTechMark className="h-9 w-9 text-primary" />
                  <div>
                    <p className="font-display text-2xl leading-none">UplyTech</p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Itzehoe, Schleswig-Holstein
                    </p>
                  </div>
                </div>
                <p className="mt-4 flex items-start gap-2 text-sm text-muted-foreground">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  {t.facts.basedIn}: Itzehoe, Deutschland
                </p>
                <a
                  href="https://www.uplytech.de"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-primary underline-offset-4 hover:underline"
                >
                  {t.operations.link}
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </section>

        <section id="open-source" aria-labelledby="open-source-heading" className="border-t">
          <div className="container px-4 py-16 md:px-6 md:py-24">
            <SectionHeading
              id="open-source-heading"
              kicker={t.openSource.kicker}
              title={t.openSource.title}
              description={t.openSource.description}
              action={{ href: "https://github.com/VectoDE", label: t.openSource.action }}
            />
            {openSource.length > 0 ? (
              <ul className="mt-10 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
                {openSource.map((project) => (
                  <li key={project.id} className="border-t py-4">
                    <Link
                      href={`/projects/${project.id}`}
                      className="group flex items-baseline justify-between gap-4"
                    >
                      <span className="font-medium transition-colors group-hover:text-primary">
                        {project.title}
                      </span>
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {project.technologies
                        .split(",")
                        .map((tech) => tech.trim())
                        .filter(Boolean)
                        .slice(0, 3)
                        .join(" · ")}
                    </p>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-10 text-muted-foreground">{t.openSource.description}</p>
            )}
          </div>
        </section>

        <section id="certificates" aria-labelledby="certificates-heading" className="border-t">
          <div className="container px-4 py-16 md:px-6 md:py-24">
            <SectionHeading
              id="certificates-heading"
              kicker={t.certificates.kicker}
              title={t.certificates.title}
              description={t.certificates.description}
            />
            <div className="mt-10 max-w-4xl">
              <CertificatesShowcase limit={0} />
            </div>
          </div>
        </section>

        <section id="contact" aria-labelledby="contact-heading" className="border-t bg-card">
          <div className="container flex flex-col gap-6 px-4 py-16 md:flex-row md:items-end md:justify-between md:px-6 md:py-24">
            <div className="max-w-2xl">
              <p className="micro text-primary">{t.contact.kicker}</p>
              <h2 id="contact-heading" className="mt-3 font-display text-4xl md:text-5xl">
                {t.contact.title}
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{t.contact.text}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button asChild size="lg" className="rounded-full">
                <Link href="/contact">{t.contact.cta}</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="rounded-full">
                <Link href="/projects">{t.contact.projects}</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
