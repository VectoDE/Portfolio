"use client"

import type React from "react"

import Link from "next/link"
import { useState } from "react"
import { ArrowUpRight, MapPin, MessageSquare, Send } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { useToast } from "@/components/ui/use-toast"
import { MainNav } from "@/components/main-nav"
import { SiteFooter } from "@/components/site-footer"
import { CopyEmail } from "@/components/copy-email"
import { useI18n } from "@/hooks/use-i18n"
import profile from "@/content/profile.json"

// Linear-time replacement for /^[^\s@]+@[^\s@]+\.[^\s@]+$/ (same acceptance, no backtracking).
function isValidEmail(value: string): boolean {
  if (/\s/.test(value)) return false
  const parts = value.split("@")
  if (parts.length !== 2) return false
  const [local, domain] = parts
  if (local.length === 0) return false
  const dot = domain.indexOf(".", 1)
  return dot !== -1 && dot < domain.length - 1
}

const fieldClass =
  "rounded-lg border-border bg-background transition-colors focus-visible:border-primary"

export default function ContactPage() {
  const { t } = useI18n()
  const { toast } = useToast()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })
  const [privacyAccepted, setPrivacyAccepted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setIsSubmitting(true)

    const trimmedData = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      subject: formData.subject.trim(),
      message: formData.message.trim(),
    }

    const errors: string[] = []
    if (trimmedData.name.length < 2) errors.push(t.contact.form.invalidName)
    if (!isValidEmail(trimmedData.email)) errors.push(t.contact.form.invalidEmail)
    if (trimmedData.message.length < 10) errors.push(t.contact.form.invalidMessage)
    if (!privacyAccepted) errors.push(t.contact.form.invalidPrivacy)

    if (errors.length > 0) {
      toast({
        title: t.contact.form.required,
        description: errors.join(" "),
        variant: "destructive",
      })
      setIsSubmitting(false)
      return
    }

    try {
      const response = await fetch("/api/contacts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: trimmedData.name,
          email: trimmedData.email,
          subject: trimmedData.subject || undefined,
          message: trimmedData.message,
        }),
      })

      if (!response.ok) {
        const error = await response.json()
        const description =
          Array.isArray(error?.details?.formErrors) && error.details.formErrors.length > 0
            ? error.details.formErrors.join(" ")
            : error?.error || t.contact.form.errorText
        throw new Error(description)
      }

      toast({ title: t.contact.form.sentTitle, description: t.contact.form.sentText })
      setFormData({ name: "", email: "", subject: "", message: "" })
      setPrivacyAccepted(false)
    } catch (error) {
      console.error("Error sending message:", error)
      toast({
        title: t.contact.form.errorTitle,
        description: error instanceof Error ? error.message : t.contact.form.errorText,
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="flex min-h-screen flex-col">
      <MainNav />

      <main id="main" className="flex-1">
        <section aria-labelledby="contact-title" className="relative overflow-hidden border-b">
          <div aria-hidden="true" className="blueprint pointer-events-none absolute inset-0" />
          <div className="container relative px-4 py-12 md:px-6 md:py-20">
            <p className="micro text-primary">{t.contact.kicker}</p>
            <h1
              id="contact-title"
              className="mt-4 font-display text-5xl leading-[0.98] md:text-7xl"
            >
              {t.contact.title}
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">
              {t.contact.lead}
            </p>
          </div>
        </section>

        <div className="container grid gap-12 px-4 py-12 md:px-6 md:py-16 lg:grid-cols-[minmax(0,22rem)_1fr] lg:gap-20">
          <aside aria-label={t.contact.direct} className="space-y-8">
            <div>
              <h2 className="micro text-muted-foreground">{t.contact.direct}</h2>
              <div className="mt-4 flex flex-col items-start gap-3">
                <CopyEmail email={profile.contact.email} />
                <a
                  href={`mailto:${profile.contact.directEmail}`}
                  className="text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
                >
                  {profile.contact.directEmail}
                </a>
              </div>
            </div>

            <div className="border-t pt-6">
              <h2 className="micro text-muted-foreground">{t.contact.location}</h2>
              <p className="mt-3 flex items-center gap-2">
                <MapPin className="h-4 w-4 text-primary" aria-hidden="true" />
                Itzehoe, Schleswig-Holstein, Deutschland
              </p>
            </div>

            <div className="border-t pt-6">
              <h2 className="micro text-muted-foreground">{t.contact.profiles}</h2>
              <ul className="mt-3 space-y-2 text-sm">
                {profile.links.map((link) => (
                  <li key={link.url}>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer me"
                      className="inline-flex items-center gap-1.5 text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
                    >
                      {link.label}
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t pt-6">
              <h2 className="micro text-muted-foreground">{t.contact.response}</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {t.contact.responseText}
              </p>
              <ol className="mt-4 space-y-3 text-sm text-muted-foreground">
                {t.contact.steps.map((step, index) => (
                  <li key={step} className="flex gap-3">
                    <span className="micro mt-1 shrink-0 text-primary">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="leading-relaxed">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </aside>

          <section aria-labelledby="form-title" className="rounded-xl border bg-card p-6 md:p-8">
            <h2 id="form-title" className="font-display text-3xl md:text-4xl">
              {t.contact.form.title}
            </h2>
            <p className="mt-2 text-muted-foreground">{t.contact.form.description}</p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-5" noValidate>
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="name">{t.contact.form.name}</Label>
                  <Input
                    id="name"
                    name="name"
                    autoComplete="name"
                    placeholder={t.contact.form.namePlaceholder}
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className={fieldClass}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">{t.contact.form.email}</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder={t.contact.form.emailPlaceholder}
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className={fieldClass}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="subject">{t.contact.form.subject}</Label>
                <Input
                  id="subject"
                  name="subject"
                  placeholder={t.contact.form.subjectPlaceholder}
                  value={formData.subject}
                  onChange={handleChange}
                  aria-describedby="subject-helper"
                  className={fieldClass}
                />
                <p id="subject-helper" className="text-xs text-muted-foreground">
                  {t.contact.form.subjectHelper}
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="message">{t.contact.form.message}</Label>
                <Textarea
                  id="message"
                  name="message"
                  placeholder={t.contact.form.messagePlaceholder}
                  rows={7}
                  required
                  value={formData.message}
                  onChange={handleChange}
                  className={fieldClass}
                />
              </div>

              <div className="flex items-start gap-3 rounded-lg border bg-background/60 p-3.5">
                <Checkbox
                  id="privacy"
                  checked={privacyAccepted}
                  onCheckedChange={(checked) => setPrivacyAccepted(checked === true)}
                />
                <Label
                  htmlFor="privacy"
                  className="text-sm font-normal leading-relaxed text-muted-foreground"
                >
                  {t.contact.form.privacyBefore}{" "}
                  <Link
                    href="/privacy"
                    className="font-medium text-primary underline-offset-4 hover:underline"
                  >
                    {t.contact.form.privacyLink}
                  </Link>
                  {t.contact.form.privacyAfter}
                </Label>
              </div>

              <div className="flex flex-wrap items-center justify-end gap-4 pt-1">
                <Button
                  type="submit"
                  size="lg"
                  className="rounded-full"
                  disabled={isSubmitting}
                  aria-disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    t.contact.form.sending
                  ) : (
                    <>
                      {t.contact.form.submit}
                      <Send className="ml-2 h-4 w-4" aria-hidden="true" />
                    </>
                  )}
                </Button>
              </div>
            </form>
          </section>
        </div>

        <section aria-labelledby="resources-title" className="border-t bg-card">
          <div className="container grid gap-8 px-4 py-12 md:grid-cols-[1fr_2fr] md:px-6 md:py-16">
            <div>
              <h2 id="resources-title" className="font-display text-3xl">
                {t.contact.resourcesTitle}
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">{t.contact.responseText}</p>
            </div>
            <ul className="grid gap-3 text-lg font-medium sm:grid-cols-3 sm:items-start">
              {[
                { href: "/projects", label: t.contact.resources.projects },
                { href: "/about", label: t.contact.resources.about },
                { href: "/#faq", label: t.contact.resources.faq },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex items-center gap-1.5 underline-offset-4 hover:text-primary hover:underline"
                  >
                    {link.label}
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="border-t">
          <div className="container flex items-center gap-3 px-4 py-8 text-sm text-muted-foreground md:px-6">
            <MessageSquare className="h-4 w-4" aria-hidden="true" />
            {t.contact.lead}
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
