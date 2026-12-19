import type { Project } from "@/types/database"

/** Technologies stored as one comma-separated string, split for display. */
export function technologiesOf(project: Pick<Project, "technologies">): string[] {
  return project.technologies
    .split(",")
    .map((tech) => tech.trim())
    .filter(Boolean)
}
