import { Suspense } from "react"
import { ArrowUpRight } from "lucide-react"

import { getDictionary, formatMonthYear } from "@/lib/i18n"
import { getLocale } from "@/lib/locale"
import { getAllCertificates } from "@/lib/certificates"
import { CertificatesShowcaseSkeleton } from "@/components/skeletons/certificates-showcase-skeleton"
import type { Certificate } from "@/types/database"

function issuerMark(issuer: string) {
  return issuer
    .split(/[\s-]+/)
    .filter(Boolean)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("")
    .slice(0, 3)
}

function ProofLink({ certificate, label }: Readonly<{ certificate: Certificate; label: string }>) {
  if (!certificate.link) return null
  return (
    <a
      href={certificate.link}
      target="_blank"
      rel="noopener noreferrer"
      className="group/proof inline-flex items-center gap-1 text-sm font-medium text-primary underline-offset-4 hover:underline"
    >
      {label}
      <ArrowUpRight
        className="h-3.5 w-3.5 transition-transform group-hover/proof:-translate-y-0.5 group-hover/proof:translate-x-0.5"
        aria-hidden="true"
      />
      <span className="sr-only">: {certificate.name} (opens in a new tab)</span>
    </a>
  )
}

async function CertificatesShowcaseContent({ limit }: Readonly<{ limit?: number }>) {
  const [certificates, locale] = await Promise.all([getAllCertificates(limit), getLocale()])
  const t = getDictionary(locale)

  if (certificates.length === 0) {
    return <p className="text-muted-foreground">{t.certificates.empty}</p>
  }

  if (limit) {
    return (
      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {certificates.map((certificate) => (
          <li key={certificate.id} className="flex flex-col rounded-lg border bg-card p-5">
            <div className="flex items-center justify-between gap-3">
              <span
                aria-hidden="true"
                className="flex h-9 min-w-9 items-center justify-center rounded-md bg-secondary px-2 text-xs font-semibold tracking-wide text-secondary-foreground"
              >
                {issuerMark(certificate.issuer)}
              </span>
              <time
                dateTime={new Date(certificate.date).toISOString().slice(0, 7)}
                className="text-xs text-muted-foreground"
              >
                {formatMonthYear(certificate.date, locale)}
              </time>
            </div>
            <p className="mt-4 flex-1 font-medium leading-snug">{certificate.name}</p>
            <p className="mt-1 text-sm text-muted-foreground">{certificate.issuer}</p>
            {certificate.link ? (
              <div className="mt-4 border-t pt-3">
                <ProofLink certificate={certificate} label={t.certificates.proof} />
              </div>
            ) : null}
          </li>
        ))}
      </ul>
    )
  }

  const byYear = new Map<number, Certificate[]>()
  for (const certificate of certificates) {
    const year = new Date(certificate.date).getUTCFullYear()
    byYear.set(year, [...(byYear.get(year) ?? []), certificate])
  }

  return (
    <div className="space-y-10">
      {[...byYear.entries()].map(([year, items]) => (
        <section key={year} aria-label={String(year)}>
          <h3 className="font-display text-3xl text-muted-foreground md:text-4xl">{year}</h3>
          <ul className="mt-3 border-b">
            {items.map((certificate) => (
              <li
                key={certificate.id}
                className="flex flex-col gap-1 border-t py-4 sm:flex-row sm:items-baseline sm:gap-6"
              >
                <time
                  dateTime={new Date(certificate.date).toISOString().slice(0, 7)}
                  className="shrink-0 text-sm text-muted-foreground sm:w-32"
                >
                  {formatMonthYear(certificate.date, locale)}
                </time>
                <div className="flex-1">
                  <p className="font-medium leading-snug">{certificate.name}</p>
                  <p className="text-sm text-muted-foreground">{certificate.issuer}</p>
                </div>
                <ProofLink certificate={certificate} label={t.certificates.proof} />
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}

/** Latest certificates as cards (default 3) or, with `limit={0}`, the full list grouped by year. */
export function CertificatesShowcase({ limit = 3 }: Readonly<{ limit?: number }>) {
  return (
    <Suspense fallback={<CertificatesShowcaseSkeleton />}>
      <CertificatesShowcaseContent limit={limit || undefined} />
    </Suspense>
  )
}
