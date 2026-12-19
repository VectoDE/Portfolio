"use client"

import { useRouter } from "next/navigation"
import { useTransition } from "react"

import { LOCALE_COOKIE, LOCALE_COOKIE_MAX_AGE, LOCALES, type Locale } from "@/lib/i18n"
import { cn } from "@/lib/utils"

const labels: Record<Locale, string> = { de: "DE", en: "EN" }

/** Two-state switch that stores the locale in a cookie and refreshes the server output. */
export function LanguageToggle({
  locale,
  className,
}: Readonly<{ locale: Locale; className?: string }>) {
  const router = useRouter()
  const [pending, startTransition] = useTransition()

  function choose(next: Locale) {
    if (next === locale) return
    document.cookie = `${LOCALE_COOKIE}=${next}; path=/; max-age=${LOCALE_COOKIE_MAX_AGE}; samesite=lax${
      window.location.protocol === "https:" ? "; secure" : ""
    }`
    document.documentElement.lang = next
    startTransition(() => router.refresh())
  }

  return (
    <div
      role="group"
      aria-label="Language / Sprache"
      className={cn(
        "inline-flex items-center rounded-full border p-0.5 text-[11px] font-semibold tracking-[0.14em]",
        pending && "opacity-70",
        className,
      )}
    >
      {LOCALES.map((item) => (
        <button
          key={item}
          type="button"
          onClick={() => choose(item)}
          aria-pressed={locale === item}
          className={cn(
            "rounded-full px-2.5 py-1 transition-colors",
            locale === item
              ? "bg-foreground text-background"
              : "text-muted-foreground hover:text-foreground",
          )}
        >
          {labels[item]}
          <span className="sr-only">{item === "de" ? " – Deutsch" : " – English"}</span>
        </button>
      ))}
    </div>
  )
}
