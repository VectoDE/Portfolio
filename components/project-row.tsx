"use client"

import Link from "next/link"
import { ArrowUpRight, Github } from "lucide-react"

import { useI18n } from "@/hooks/use-i18n"
import { technologiesOf } from "@/lib/project-tech"
import type { Project } from "@/types/database"

/** Wide editorial project row for the home page. */
export function ProjectRow({ project, index }: Readonly<{ project: Project; index: number }>) {
  const { t } = useI18n()
  const technologies = technologiesOf(project)

  return (
    <article className="group relative grid gap-4 border-t py-8 md:grid-cols-[3.5rem_1fr_auto] md:gap-8 md:py-10">
      <span className="micro pt-1.5 text-muted-foreground">{String(index).padStart(2, "0")}</span>

      <div>
        <h3 className="font-display text-3xl leading-tight md:text-4xl">
          <Link
            href={`/projects/${project.id}`}
            className="after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-ring"
          >
            {project.title}
          </Link>
        </h3>
        <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">
          {project.description}
        </p>
        {technologies.length > 0 ? (
          <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={t.projects.detail.technologies}>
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

      <div className="relative z-10 flex items-start gap-5 text-sm font-medium md:flex-col md:items-end">
        {project.link ? (
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-primary underline-offset-4 hover:underline"
          >
            {t.projects.detail.live}
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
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
            <Github className="h-3.5 w-3.5" aria-hidden="true" />
            {t.projects.detail.code}
            <span className="sr-only">
              : {project.title} ({t.common.opensInNewTab})
            </span>
          </a>
        ) : null}
        <ArrowUpRight
          className="ml-auto hidden h-5 w-5 text-muted-foreground transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 motion-reduce:transition-none md:block"
          aria-hidden="true"
        />
      </div>
    </article>
  )
}
