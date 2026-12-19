"use client"

import Link from "next/link"
import { ArrowUpRight, Github } from "lucide-react"

import { useI18n } from "@/hooks/use-i18n"
import { technologiesOf } from "@/lib/project-tech"
import type { Project } from "@/types/database"

/** Text-first project card. The whole card links to the detail page; the
 * external links sit above that link so every target stays reachable by keyboard. */
export function ProjectCard({
  project,
  headingLevel = "h3",
  index,
}: Readonly<{ project: Project; headingLevel?: "h2" | "h3"; index?: number }>) {
  const { t } = useI18n()
  const Heading = headingLevel
  const technologies = technologiesOf(project)

  return (
    <article className="group relative flex h-full flex-col rounded-xl border bg-card p-6 transition-[border-color,translate] duration-300 hover:-translate-y-0.5 hover:border-primary/60 motion-reduce:hover:translate-y-0">
      <div className="flex items-start justify-between gap-4">
        {index != null ? (
          <span className="micro text-muted-foreground">{String(index).padStart(2, "0")}</span>
        ) : (
          <span />
        )}
        <ArrowUpRight
          className="h-4 w-4 text-muted-foreground transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none"
          aria-hidden="true"
        />
      </div>
      <Heading className="mt-4 font-display text-2xl font-normal leading-tight">
        <Link
          href={`/projects/${project.id}`}
          className="after:absolute after:inset-0 after:rounded-xl focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-ring"
        >
          {project.title}
        </Link>
      </Heading>
      <p className="mt-3 flex-1 leading-relaxed text-muted-foreground">{project.description}</p>
      {technologies.length > 0 ? (
        <ul className="mt-5 flex flex-wrap gap-1.5" aria-label={t.projects.detail.technologies}>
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
      {project.link || project.githubUrl ? (
        <div className="relative z-10 mt-5 flex flex-wrap gap-x-5 gap-y-2 border-t pt-4 text-sm font-medium">
          {project.link ? (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-primary underline-offset-4 hover:underline"
            >
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              {t.projects.detail.live}
              <span className="sr-only">
                : {project.title} ({t.common.opensInNewTab})
              </span>
            </a>
          ) : null}
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-primary underline-offset-4 hover:underline"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              {t.projects.detail.code}
              <span className="sr-only">
                : {project.title} ({t.common.opensInNewTab})
              </span>
            </a>
          ) : null}
        </div>
      ) : null}
    </article>
  )
}

export function ProjectsEmpty() {
  const { t } = useI18n()
  return (
    <div className="rounded-xl border border-dashed p-8 text-center">
      <p className="font-medium">{t.projects.empty}</p>
      <p className="mt-2 text-muted-foreground">
        {t.projects.emptyHint}{" "}
        <a href="https://github.com/VectoDE" className="text-primary underline underline-offset-4">
          GitHub
        </a>
      </p>
    </div>
  )
}
