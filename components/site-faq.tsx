import { Plus } from "lucide-react"

import { getDictionary } from "@/lib/i18n"
import { getLocale } from "@/lib/locale"

export async function SiteFAQ() {
  const locale = await getLocale()
  const t = getDictionary(locale).faq

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: t.items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  }

  return (
    <section id="faq" aria-labelledby="faq-heading" className="border-t">
      <div className="container grid gap-10 px-4 py-16 md:px-6 md:py-24 lg:grid-cols-[20rem_1fr] lg:gap-16">
        <div>
          <p className="micro text-primary">{t.kicker}</p>
          <h2 id="faq-heading" className="mt-3 font-display text-4xl md:text-5xl">
            {t.title}
          </h2>
          <p className="mt-4 max-w-sm leading-relaxed text-muted-foreground">{t.description}</p>
        </div>

        <div className="border-t">
          {t.items.map((item, index) => (
            <details key={item.q} className="group border-b py-5">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 [&::-webkit-details-marker]:hidden">
                <span className="flex items-baseline gap-4">
                  <span className="micro shrink-0 text-muted-foreground">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="text-lg font-medium leading-snug">{item.q}</span>
                </span>
                <Plus
                  className="mt-1.5 h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-300 group-open:rotate-45"
                  aria-hidden="true"
                />
              </summary>
              <p className="mt-3 max-w-prose pl-10 leading-relaxed text-muted-foreground">
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
    </section>
  )
}
