import { notFound } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, ArrowUpRight, Github, Terminal } from "lucide-react"

import { Button } from "@/components/ui/button"
import { MainNav } from "@/components/main-nav"
import { SiteFooter } from "@/components/site-footer"
import { getProjectById } from "@/lib/projects"
import { getProjectComments, getProjectReactionSummary } from "@/lib/engagement"
import type { ProjectFeature } from "@/types/database"
import { CodeBlock } from "@/components/code-block"
import { ProjectFeedback } from "@/components/project-feedback"
import { ShareProject } from "@/components/share-project"
import { getSiteUrl, siteProfile } from "@/lib/site"
import { pageMetadata } from "@/lib/seo"
import { getDictionary, localeTag } from "@/lib/i18n"
import { getLocale } from "@/lib/locale"

interface ProjectPageProps {
  params: Promise<{ id: string }>
}

export const revalidate = 0

export async function generateMetadata({ params }: Readonly<ProjectPageProps>) {
  const { id } = await params
  if (!id) {
    return { title: "Project not found", description: "The requested project could not be found" }
  }
  const project = await getProjectById(id)

  if (!project) {
    return { title: "Project not found", description: "The requested project could not be found" }
  }

  return {
    ...pageMetadata({
      title: project.title,
      description: project.description,
      path: `/projects/${project.id}`,
      type: "article",
    }),
    keywords: [project.title, ...project.technologies.split(",").map((tech) => tech.trim())],
  }
}

export default async function ProjectPage({ params }: Readonly<ProjectPageProps>) {
  const { id } = await params
  if (!id) notFound()

  const [project, locale] = await Promise.all([getProjectById(id), getLocale()])
  if (!project) notFound()

  const t = getDictionary(locale).projects.detail
  const [initialComments, initialReactions] = await Promise.all([
    getProjectComments(project.id),
    getProjectReactionSummary(project.id),
  ])

  const projectUrl = getSiteUrl(`/projects/${project.id}`)
  const imageUrl = project.imageUrl || getSiteUrl("/opengraph-image")
  const technologies = project.technologies
    .split(",")
    .map((tech) => tech.trim())
    .filter(Boolean)
  const dateFormat = new Intl.DateTimeFormat(localeTag(locale), {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  })

  const structuredData = {
    "@context": "https://schema.org",
    "@type": project.githubUrl ? "SoftwareSourceCode" : "CreativeWork",
    name: project.title,
    ...(project.githubUrl ? { codeRepository: project.githubUrl } : {}),
    ...(project.link ? { sameAs: project.link } : {}),
    description: project.description,
    url: projectUrl,
    image: imageUrl,
    isPartOf: {
      "@type": "CreativeWorkSeries",
      name: "Projects by Tim Hauke",
      url: getSiteUrl("/projects"),
    },
    author: {
      "@type": "Person",
      "@id": `${getSiteUrl()}/#person`,
      name: siteProfile.name,
      url: getSiteUrl(),
    },
    datePublished: new Date(project.createdAt).toISOString(),
    dateModified: new Date(project.updatedAt).toISOString(),
    inLanguage: locale,
    keywords: technologies,
    interactionStatistic: [
      {
        "@type": "InteractionCounter",
        interactionType: "https://schema.org/CommentAction",
        userInteractionCount: initialComments.length,
      },
      {
        "@type": "InteractionCounter",
        interactionType: "https://schema.org/LikeAction",
        userInteractionCount: initialReactions.total,
      },
    ],
    discussionUrl: projectUrl,
  }

  const metaItems = [
    {
      term: t.technologies,
      value: technologies.join(", "),
    },
    {
      term: t.published,
      value: dateFormat.format(new Date(project.createdAt)),
    },
    {
      term: t.updated,
      value: dateFormat.format(new Date(project.updatedAt)),
    },
  ]

  return (
    <div className="flex min-h-screen flex-col">
      <MainNav />

      <main id="main" className="flex-1">
        <article>
          <header className="relative overflow-hidden border-b">
            <div aria-hidden="true" className="blueprint pointer-events-none absolute inset-0" />
            <div className="container relative px-4 py-10 md:px-6 md:py-16">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                {t.back}
              </Link>

              <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
                <div>
                  <div className="flex items-center gap-4">
                    {project.logoUrl ? (
                      <div className="h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-white ring-1 ring-border">
                        <Image
                          src={project.logoUrl}
                          alt={`${project.title} logo`}
                          width={56}
                          height={56}
                          className="h-full w-full object-contain"
                        />
                      </div>
                    ) : null}
                    <p className="micro text-primary">{t.label}</p>
                  </div>
                  <h1 className="mt-4 font-display text-5xl leading-[0.98] md:text-7xl">
                    {project.title}
                  </h1>
                  <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">
                    {project.description}
                  </p>
                  {technologies.length > 0 ? (
                    <ul className="mt-6 flex flex-wrap gap-1.5" aria-label={t.technologies}>
                      {technologies.map((tech) => (
                        <li
                          key={tech}
                          className="rounded-full border px-2.5 py-0.5 text-xs text-muted-foreground"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>

                <div className="flex flex-wrap gap-3">
                  {project.link ? (
                    <Button asChild className="rounded-full">
                      <a href={project.link} target="_blank" rel="noopener noreferrer">
                        {t.live}
                        <ArrowUpRight className="ml-2 h-4 w-4" aria-hidden="true" />
                      </a>
                    </Button>
                  ) : null}
                  {project.githubUrl ? (
                    <Button asChild variant="outline" className="rounded-full">
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                        <Github className="mr-2 h-4 w-4" aria-hidden="true" />
                        {t.code}
                      </a>
                    </Button>
                  ) : null}
                </div>
              </div>
            </div>
          </header>

          {project.imageUrl ? (
            <div className="border-b bg-muted">
              <div className="container px-4 py-8 md:px-6 md:py-12">
                <div className="relative aspect-video overflow-hidden rounded-xl border">
                  <Image
                    src={project.imageUrl}
                    alt={`Screenshot of ${project.title}`}
                    width={1280}
                    height={720}
                    className="h-full w-full object-cover"
                    priority
                  />
                </div>
              </div>
            </div>
          ) : null}

          <div className="container grid gap-12 px-4 py-12 md:px-6 md:py-16 lg:grid-cols-[1fr_18rem] lg:gap-20">
            <div className="min-w-0 space-y-12">
              {project.features && project.features.length > 0 ? (
                <section aria-labelledby="features-heading">
                  <h2 id="features-heading" className="font-display text-3xl md:text-4xl">
                    {t.features}
                  </h2>
                  <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                    {project.features.map((feature: ProjectFeature, index: number) => (
                      <li key={feature.id} className="rounded-lg border bg-card p-4">
                        <div className="flex items-baseline gap-3">
                          <span className="micro shrink-0 text-primary">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <div>
                            <p className="font-medium">{feature.name}</p>
                            {feature.description ? (
                              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                                {feature.description}
                              </p>
                            ) : null}
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </section>
              ) : null}

              {project.developmentProcess ? (
                <section aria-labelledby="process-heading">
                  <h2 id="process-heading" className="font-display text-3xl md:text-4xl">
                    {t.process}
                  </h2>
                  <p className="mt-4 max-w-prose leading-relaxed text-muted-foreground">
                    {project.developmentProcess}
                  </p>
                </section>
              ) : null}

              {project.challengesFaced ? (
                <section aria-labelledby="challenges-heading">
                  <h2 id="challenges-heading" className="font-display text-3xl md:text-4xl">
                    {t.challenges}
                  </h2>
                  <p className="mt-4 max-w-prose leading-relaxed text-muted-foreground">
                    {project.challengesFaced}
                  </p>
                </section>
              ) : null}

              {project.futurePlans ? (
                <section aria-labelledby="future-heading">
                  <h2 id="future-heading" className="font-display text-3xl md:text-4xl">
                    {t.future}
                  </h2>
                  <p className="mt-4 max-w-prose leading-relaxed text-muted-foreground">
                    {project.futurePlans}
                  </p>
                </section>
              ) : null}

              {project.logContent ? (
                <section aria-labelledby="logs-heading">
                  <h2
                    id="logs-heading"
                    className="flex items-center gap-2 font-display text-3xl md:text-4xl"
                  >
                    <Terminal className="h-6 w-6" aria-hidden="true" />
                    {t.logs}
                  </h2>
                  <div className="mt-4 overflow-hidden rounded-lg border bg-background">
                    <CodeBlock language="shell" code={project.logContent} />
                  </div>
                </section>
              ) : null}
            </div>

            <aside aria-label={t.meta} className="space-y-8 lg:border-l lg:pl-8">
              <div>
                <h2 className="micro text-muted-foreground">{t.meta}</h2>
                <dl className="mt-4 space-y-4">
                  {metaItems.map((item) => (
                    <div key={item.term}>
                      <dt className="text-xs font-medium text-muted-foreground">{item.term}</dt>
                      <dd className="mt-1 text-sm leading-relaxed">{item.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              {project.link || project.githubUrl ? (
                <div className="border-t pt-5">
                  <h2 className="micro text-muted-foreground">{t.links}</h2>
                  <ul className="mt-3 space-y-2 text-sm font-medium">
                    {project.link ? (
                      <li>
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-primary underline-offset-4 hover:underline"
                        >
                          {t.live}
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      </li>
                    ) : null}
                    {project.githubUrl ? (
                      <li>
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-primary underline-offset-4 hover:underline"
                        >
                          <Github className="h-3.5 w-3.5" aria-hidden="true" />
                          {t.code}
                        </a>
                      </li>
                    ) : null}
                  </ul>
                </div>
              ) : null}

              <div className="border-t pt-5">
                <h2 className="micro text-muted-foreground">{t.share}</h2>
                <div className="mt-3">
                  <ShareProject projectTitle={project.title} projectUrl={projectUrl} />
                </div>
              </div>
            </aside>
          </div>

          <section aria-labelledby="feedback-heading" className="border-t bg-card">
            <div className="container px-4 py-12 md:px-6 md:py-16">
              <h2 id="feedback-heading" className="sr-only">
                Feedback
              </h2>
              <ProjectFeedback
                projectId={project.id}
                initialComments={initialComments}
                initialReactions={initialReactions}
              />
            </div>
          </section>
        </article>

        {/* JSON-LD for crawlers. `<` is escaped so project data cannot break out of the script tag. */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
        />
      </main>

      <SiteFooter />
    </div>
  )
}
