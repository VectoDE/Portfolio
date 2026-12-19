"use client"

import { useEffect, useRef, useState } from "react"
import { Check, Copy, Mail } from "lucide-react"

import { useI18n } from "@/hooks/use-i18n"
import { cn } from "@/lib/utils"

type CopyState = "idle" | "copied" | "failed"

async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text)
      return true
    }
  } catch {
    // Fall through to the selection-based fallback.
  }

  try {
    const field = document.createElement("textarea")
    field.value = text
    field.setAttribute("readonly", "")
    field.style.position = "fixed"
    field.style.opacity = "0"
    document.body.appendChild(field)
    field.select()
    const copied = document.execCommand("copy")
    document.body.removeChild(field)
    return copied
  } catch {
    return false
  }
}

export function CopyEmail({
  email,
  className,
  compact = false,
}: Readonly<{ email: string; className?: string; compact?: boolean }>) {
  const { t } = useI18n()
  const [state, setState] = useState<CopyState>("idle")
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current)
    }
  }, [])

  async function handleCopy() {
    const success = await copyText(email)
    setState(success ? "copied" : "failed")
    if (timer.current) clearTimeout(timer.current)
    timer.current = setTimeout(() => setState("idle"), 2400)
  }

  const label =
    state === "copied" ? t.home.copied : state === "failed" ? t.home.copyFailed : t.home.copyEmail

  return (
    <button
      type="button"
      onClick={() => void handleCopy()}
      className={cn(
        "group inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-sm font-medium transition-colors hover:border-primary hover:text-primary",
        className,
      )}
    >
      {state === "copied" ? (
        <Check className="h-4 w-4 text-primary" aria-hidden="true" />
      ) : state === "failed" ? (
        <Mail className="h-4 w-4" aria-hidden="true" />
      ) : (
        <Copy
          className="h-4 w-4 transition-transform group-hover:-translate-y-0.5"
          aria-hidden="true"
        />
      )}
      <span>{compact ? label : email}</span>
      <span className="sr-only">{state === "idle" ? ` – ${t.home.copyEmail}` : ""}</span>
      <span role="status" aria-live="polite" className="sr-only">
        {state === "copied" ? t.home.copied : state === "failed" ? t.home.copyFailed : ""}
      </span>
    </button>
  )
}
