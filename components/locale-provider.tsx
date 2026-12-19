"use client"

import type { ReactNode } from "react"

import type { Dictionary, Locale } from "@/lib/i18n"
import { LocaleContext } from "@/hooks/use-i18n"

export function LocaleProvider({
  locale,
  t,
  children,
}: Readonly<{ locale: Locale; t: Dictionary; children: ReactNode }>) {
  return <LocaleContext.Provider value={{ locale, t }}>{children}</LocaleContext.Provider>
}
