"use client"

import { createContext, useContext } from "react"

import type { Dictionary, Locale } from "@/lib/i18n"

export interface LocaleContextValue {
  locale: Locale
  t: Dictionary
}

export const LocaleContext = createContext<LocaleContextValue | null>(null)

export function useI18n(): LocaleContextValue {
  const value = useContext(LocaleContext)
  if (!value) {
    throw new Error("useI18n must be used inside LocaleProvider")
  }
  return value
}
