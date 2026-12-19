import { Suspense } from "react"

import { getDictionary } from "@/lib/i18n"
import { getLocale } from "@/lib/locale"
import { getAllCareerEntries } from "@/lib/career"
import { CareerTimelineSkeleton } from "@/components/skeletons/career-timeline-skeleton"

function period(start: Date | string, end: Date | string | null, present: string) {
  const from = new Date(start).getUTCFullYear()
  if (!end || end === "Present") return `${from} – ${present}`
  const to = new Date(end).getUTCFullYear()
  return from === to ? String(from) : `${from} – ${to}`
}

async function CareerTimelineContent({ limit }: Readonly<{ limit?: number }>) {
  const [careerEntries, locale] = await Promise.all([getAllCareerEntries(), getLocale()])
  const t = getDictionary(locale)
  // Current roles first, then newest start date; a timeline should open with today.
  const sorted = [...careerEntries].sort((a, b) => {
    const aCurrent = !a.endDate || a.endDate === "Present" ? 1 : 0
    const bCurrent = !b.endDate || b.endDate === "Present" ? 1 : 0
    if (aCurrent !== bCurrent) return bCurrent - aCurrent
    return new Date(b.startDate).getTime() - new Date(a.startDate).getTime()
  })
  const entries = limit ? sorted.slice(0, limit) : sorted

  if (entries.length === 0) {
    return <p className="text-muted-foreground">{t.about.career.title}: –</p>
  }

  return (
    <ol className="relative">
      {entries.map((entry) => (
        <li
          key={entry.id}
          className="group relative grid gap-3 border-t py-8 first:border-t-0 first:pt-0 md:grid-cols-[11rem_1fr] md:gap-10 md:py-10"
        >
          <div className="flex items-baseline gap-3 md:block">
            <span
              aria-hidden="true"
              className="mt-2 hidden h-2 w-2 shrink-0 rounded-full bg-primary md:mb-3 md:block"
            />
            <p className="font-display text-2xl leading-none text-muted-foreground md:text-3xl">
              {period(entry.startDate, entry.endDate, t.common.present)}
            </p>
          </div>
          <div>
            <h3 className="text-xl font-semibold md:text-2xl">{entry.position}</h3>
            <p className="mt-1 text-sm font-medium text-primary">
              {entry.company}
              {entry.location ? (
                <span className="font-normal text-muted-foreground"> · {entry.location}</span>
              ) : null}
            </p>
            <p className="mt-3 max-w-prose leading-relaxed text-muted-foreground">
              {entry.description}
            </p>
          </div>
        </li>
      ))}
    </ol>
  )
}

export function CareerTimeline({ limit }: Readonly<{ limit?: number }>) {
  return (
    <Suspense fallback={<CareerTimelineSkeleton />}>
      <CareerTimelineContent limit={limit} />
    </Suspense>
  )
}
