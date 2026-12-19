import { Suspense } from "react"

import { getDictionary } from "@/lib/i18n"
import { getLocale } from "@/lib/locale"
import { getAllSkills } from "@/lib/skills"
import { SkillsShowcaseSkeleton } from "@/components/skeletons/skills-showcase-skeleton"
import type { Skill } from "@/types/database"

// Display order of categories; anything else follows alphabetically.
const categoryOrder = [
  "Languages",
  "Frontend",
  "Backend & APIs",
  "Databases",
  "Cloud & Hosting",
  "DevOps & CI/CD",
  "Testing",
  "Mobile & Desktop",
  "AI & Automation",
  "Bots & Integrations",
]

function groupByCategory(skills: Skill[]) {
  const groups = new Map<string, Skill[]>()
  for (const skill of skills) {
    groups.set(skill.category, [...(groups.get(skill.category) ?? []), skill])
  }
  const rank = (category: string) => {
    const index = categoryOrder.indexOf(category)
    return index === -1 ? categoryOrder.length : index
  }
  return [...groups.entries()].sort(([a], [b]) => rank(a) - rank(b) || a.localeCompare(b))
}

async function SkillsContent({ levels }: Readonly<{ levels?: string[] }>) {
  const [allSkills, locale] = await Promise.all([getAllSkills(), getLocale()])
  const t = getDictionary(locale)
  const skills = levels ? allSkills.filter((skill) => levels.includes(skill.level)) : allSkills

  if (skills.length === 0) {
    return <p className="text-muted-foreground">{t.stack.empty}</p>
  }

  return (
    <div>
      <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {groupByCategory(skills).map(([category, items]) => (
          <section key={category} aria-label={category}>
            <h3 className="micro border-b pb-2.5 text-foreground">
              {t.stack.categories[category] ?? category}
            </h3>
            <ul className="mt-4 flex flex-wrap gap-1.5">
              {items.map((skill) => (
                <li
                  key={skill.id}
                  className={
                    skill.level === "Core"
                      ? "rounded-full border border-primary/25 bg-primary/10 px-3 py-1 text-sm font-medium text-primary"
                      : "rounded-full border px-3 py-1 text-sm text-muted-foreground"
                  }
                >
                  {skill.name}
                  {skill.level === "Core" && !levels ? (
                    <span className="sr-only"> (core)</span>
                  ) : null}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      {!levels ? <p className="mt-8 text-xs text-muted-foreground">{t.stack.coreLegend}</p> : null}
    </div>
  )
}

export function SkillsShowcase({ levels }: Readonly<{ levels?: string[] }>) {
  return (
    <Suspense fallback={<SkillsShowcaseSkeleton />}>
      <SkillsContent levels={levels} />
    </Suspense>
  )
}
