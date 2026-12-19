import Link from "next/link"
import { ArrowRight } from "lucide-react"

interface SectionHeadingProps {
  id: string
  title: string
  description?: string
  kicker?: string
  action?: { href: string; label: string }
  as?: "h1" | "h2"
}

/** Section title with an index kicker, an optional description and link. */
export function SectionHeading({
  id,
  title,
  description,
  kicker,
  action,
  as: Heading = "h2",
}: Readonly<SectionHeadingProps>) {
  return (
    <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between md:gap-12">
      <div className="max-w-2xl">
        {kicker ? <p className="micro text-primary">{kicker}</p> : null}
        <Heading
          id={id}
          className={`mt-3 font-display ${Heading === "h1" ? "text-5xl md:text-6xl" : "text-4xl md:text-5xl"}`}
        >
          {title}
        </Heading>
        {description ? (
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted-foreground">
            {description}
          </p>
        ) : null}
      </div>
      {action ? (
        <Link
          href={action.href}
          className="group inline-flex shrink-0 items-center gap-2 text-sm font-medium text-primary underline-offset-4 hover:underline md:mt-8"
        >
          {action.label}
          <ArrowRight
            className="h-4 w-4 transition-transform group-hover:translate-x-1"
            aria-hidden="true"
          />
        </Link>
      ) : null}
    </div>
  )
}
