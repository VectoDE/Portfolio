import Link from "next/link"

import { Button } from "@/components/ui/button"
import { MainNav } from "@/components/main-nav"
import { SiteFooter } from "@/components/site-footer"
import { getDictionary } from "@/lib/i18n"
import { getLocale } from "@/lib/locale"

export default async function NotFound() {
  const locale = await getLocale()
  const t = getDictionary(locale).notFound

  return (
    <div data-not-found="" className="flex min-h-screen flex-col">
      <MainNav />
      <main id="main" className="container flex flex-1 flex-col justify-center px-4 py-20 md:px-6">
        <p className="micro text-primary">{t.kicker}</p>
        <p
          aria-hidden="true"
          className="mt-4 font-display text-[clamp(5rem,18vw,12rem)] leading-[0.8] text-muted-foreground/25"
        >
          404
        </p>
        <h1 className="relative mt-2 max-w-2xl font-display text-4xl md:text-6xl">{t.title}</h1>
        <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted-foreground">{t.text}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild className="rounded-full">
            <Link href="/">{t.home}</Link>
          </Button>
          <Button asChild variant="outline" className="rounded-full">
            <Link href="/projects">{t.projects}</Link>
          </Button>
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}
