import { ArrowUpRight } from "lucide-react"

import { getDictionary } from "@/lib/i18n"
import { getLocale } from "@/lib/locale"
import { UplyTechMark } from "@/components/uplytech-mark"

/** Brand section for UplyTech, the studio behind the work. */
export async function UplyTechBand() {
  const locale = await getLocale()
  const t = getDictionary(locale).home.studio

  return (
    <section
      aria-labelledby="studio-heading"
      className="relative overflow-hidden border-t bg-foreground text-background"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-1/2 hidden -translate-y-1/2 opacity-[0.08] md:block"
      >
        <UplyTechMark className="h-[26rem] w-[26rem]" />
      </div>
      <div className="container relative px-4 py-20 md:px-6 md:py-28">
        <div className="max-w-2xl">
          <p className="micro text-background/65">{t.kicker}</p>
          <div className="mt-6 flex items-center gap-4">
            <UplyTechMark className="h-11 w-11 shrink-0" />
            <h2 id="studio-heading" className="font-display text-5xl leading-none md:text-6xl">
              {t.title}
            </h2>
          </div>
          <p className="mt-8 font-display text-2xl leading-snug md:text-3xl">{t.lead}</p>
          <p className="mt-5 max-w-xl leading-relaxed text-background/70">{t.text}</p>

          <ul className="mt-8 flex flex-wrap gap-2" aria-label={t.title}>
            {t.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full border border-background/25 px-3 py-1 text-xs font-medium tracking-wide"
              >
                {tag}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium">
            <a
              href="https://www.uplytech.de"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 underline decoration-background/30 underline-offset-4 hover:decoration-background"
            >
              {t.site}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
            <a
              href="https://github.com/UplyTech"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 underline decoration-background/30 underline-offset-4 hover:decoration-background"
            >
              {t.github}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>

          <p className="mt-10 max-w-xl border-t border-background/15 pt-5 text-xs leading-relaxed text-background/65">
            {t.note}
          </p>
        </div>
      </div>
    </section>
  )
}
