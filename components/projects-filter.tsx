"use client"

import { useMemo, useState } from "react"

import { ProjectCard } from "@/components/project-card"
import { useI18n } from "@/hooks/use-i18n"
import { formatMessage } from "@/lib/i18n"
import { technologiesOf } from "@/lib/project-tech"
import type { Project } from "@/types/database"

/**
 * All projects with a filter by technology. Only technologies used by at least two projects
 * become filter buttons, so every button narrows the list instead of picking one project.
 */
export function ProjectsFilter({ projects }: Readonly<{ projects: Project[] }>) {
  const { t } = useI18n()
  const all = t.projects.all
  const [active, setActive] = useState<string | null>(null)

  const options = useMemo(() => {
    const counts = new Map<string, number>()
    for (const project of projects) {
      for (const tech of technologiesOf(project)) counts.set(tech, (counts.get(tech) ?? 0) + 1)
    }
    return [...counts.entries()]
      .filter(([, count]) => count > 1)
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .map(([tech]) => tech)
  }, [projects])

  const visible = active
    ? projects.filter((project) => technologiesOf(project).includes(active))
    : projects
  const buttons = [all, ...options]

  return (
    <div>
      {options.length > 0 ? (
        <div role="group" aria-label={t.projects.filterLabel} className="flex flex-wrap gap-2">
          {buttons.map((option) => {
            const isActive = (active ?? all) === option
            return (
              <button
                key={option}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActive(option === all ? null : option)}
                className="min-h-11 rounded-full border px-4 py-2 text-sm transition-colors hover:border-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-primary-foreground"
              >
                {option}
              </button>
            )
          })}
        </div>
      ) : null}
      <p className="mt-6 text-sm text-muted-foreground" aria-live="polite">
        {active
          ? formatMessage(t.projects.countFiltered, {
              visible: visible.length,
              total: projects.length,
              tech: active,
            })
          : formatMessage(t.projects.countAll, { count: projects.length })}
      </p>
      <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
        {visible.map((project, index) => (
          <ProjectCard key={project.id} project={project} headingLevel="h2" index={index + 1} />
        ))}
      </div>
    </div>
  )
}
