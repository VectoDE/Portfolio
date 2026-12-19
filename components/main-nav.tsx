"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { signOut, useSession } from "next-auth/react"
import {
  ArrowUpRight,
  LayoutDashboard,
  LogOut,
  Menu,
  Moon,
  Settings,
  Sun,
  User,
  X,
} from "lucide-react"
import { useTheme } from "next-themes"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { useToast } from "@/components/ui/use-toast"
import { LanguageToggle } from "@/components/language-toggle"
import { useI18n } from "@/hooks/use-i18n"

const navItems = [
  { href: "/projects", key: "projects" },
  { href: "/about", key: "about" },
  { href: "/contact", key: "contact" },
  { href: "/newsletter", key: "newsletter" },
] as const

function getInitials(name: string | null | undefined, email?: string | null) {
  const source = name?.trim() || email?.trim() || "User"
  return source
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("")
    .slice(0, 2)
    .padEnd(1, "U")
}

export function MainNav() {
  const pathname = usePathname()
  const router = useRouter()
  const { toast } = useToast()
  const { locale, t } = useI18n()
  const { data: session, status } = useSession()
  const isAdmin = session?.user?.role === "Admin"
  const { setTheme, theme } = useTheme()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isMounted, setIsMounted] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    setIsMounted(true)
    const handleScroll = () => setIsScrolled(window.scrollY > 8)
    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    setIsMobileMenuOpen(false)
  }, [pathname])

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [isMobileMenuOpen])

  useEffect(() => {
    if (!isMobileMenuOpen) return
    closeButtonRef.current?.focus()
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsMobileMenuOpen(false)
    }
    document.addEventListener("keydown", handleKey)
    return () => document.removeEventListener("keydown", handleKey)
  }, [isMobileMenuOpen])

  const handleLogout = async () => {
    try {
      await signOut({ redirect: false })
      toast({ title: t.nav.logout, description: t.nav.logout })
      router.push("/")
    } catch (error) {
      console.error("Logout error:", error)
      toast({ title: t.nav.logout, variant: "destructive" })
    }
  }

  const themeIcon = !isMounted ? null : theme === "light" ? (
    <Sun className="h-[18px] w-[18px]" aria-hidden="true" />
  ) : (
    <Moon className="h-[18px] w-[18px]" aria-hidden="true" />
  )

  const themeOptions = [
    {
      value: "light",
      label: t.nav.themeLight,
      icon: <Sun className="h-4 w-4" aria-hidden="true" />,
    },
    {
      value: "dark",
      label: t.nav.themeDark,
      icon: <Moon className="h-4 w-4" aria-hidden="true" />,
    },
    {
      value: "system",
      label: t.nav.themeSystem,
      icon: <Settings className="h-4 w-4" aria-hidden="true" />,
    },
  ]

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        {t.common.skipToContent}
      </a>
      <header
        className={cn(
          "sticky top-0 z-40 w-full border-b bg-background/85 backdrop-blur-md transition-[border-color,background-color] duration-300",
          isScrolled ? "border-border" : "border-transparent",
        )}
      >
        <div className="container flex h-16 items-center justify-between gap-4 px-4 md:h-[4.5rem] md:px-6">
          <Link
            href="/"
            className="group flex items-baseline gap-2.5"
            aria-label={`${t.nav.home} – Tim Hauke`}
          >
            <span className="font-display text-[1.65rem] leading-none tracking-tight">
              Tim Hauke
            </span>
            <span className="micro hidden text-muted-foreground transition-colors group-hover:text-foreground sm:inline">
              VectoDE
            </span>
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={pathname === item.href ? "page" : undefined}
                className={cn(
                  "text-sm font-medium underline-offset-[6px] transition-colors hover:text-foreground",
                  pathname === item.href
                    ? "text-foreground underline decoration-primary decoration-2"
                    : "text-muted-foreground",
                )}
              >
                {t.nav[item.key]}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-1.5">
            <LanguageToggle locale={locale} className="hidden sm:inline-flex" />

            {isMounted ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="rounded-full"
                    aria-label={t.nav.theme}
                  >
                    {themeIcon}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  {themeOptions.map((option) => (
                    <DropdownMenuItem key={option.value} onClick={() => setTheme(option.value)}>
                      {option.icon}
                      <span className="ml-2">{option.label}</span>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <span className="inline-block h-9 w-9" aria-hidden="true" />
            )}

            {status === "authenticated" ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="rounded-full"
                    aria-label={t.nav.account}
                  >
                    <Avatar className="h-8 w-8">
                      <AvatarImage
                        src={session.user?.image || session.user?.imageUrl || undefined}
                        alt=""
                      />
                      <AvatarFallback>
                        {getInitials(session.user?.name, session.user?.email)}
                      </AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel>{session.user?.name || t.nav.account}</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => router.push("/account")}>
                    <User className="mr-2 h-4 w-4" aria-hidden="true" />
                    {t.nav.account}
                  </DropdownMenuItem>
                  {isAdmin ? (
                    <>
                      <DropdownMenuItem onClick={() => router.push("/dashboard")}>
                        <LayoutDashboard className="mr-2 h-4 w-4" aria-hidden="true" />
                        {t.nav.dashboard}
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => router.push("/dashboard/settings")}>
                        <Settings className="mr-2 h-4 w-4" aria-hidden="true" />
                        {t.nav.settings}
                      </DropdownMenuItem>
                    </>
                  ) : null}
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => void handleLogout()}>
                    <LogOut className="mr-2 h-4 w-4" aria-hidden="true" />
                    {t.nav.logout}
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Button
                asChild
                variant="ghost"
                size="icon"
                className="hidden rounded-full md:inline-flex"
              >
                <Link href="/login" aria-label={t.nav.login}>
                  <User className="h-[18px] w-[18px]" aria-hidden="true" />
                </Link>
              </Button>
            )}

            <Button asChild size="sm" className="ml-1 hidden rounded-full px-4 md:inline-flex">
              <Link href="/contact" className="gap-1.5">
                {t.nav.talk}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className="rounded-full lg:hidden"
              onClick={() => setIsMobileMenuOpen(true)}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-menu"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
              <span className="sr-only">{t.nav.menu}</span>
            </Button>
          </div>
        </div>
      </header>

      {isMobileMenuOpen ? (
        <div
          id="mobile-menu"
          className="fixed inset-0 z-50 flex flex-col bg-background lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label={t.nav.menu}
        >
          <div className="container flex h-16 items-center justify-between border-b px-4 md:h-[4.5rem] md:px-6">
            <span className="font-display text-[1.65rem] leading-none">Tim Hauke</span>
            <Button
              ref={closeButtonRef}
              variant="ghost"
              size="icon"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <X className="h-5 w-5" aria-hidden="true" />
              <span className="sr-only">{t.nav.close}</span>
            </Button>
          </div>
          <nav aria-label="Mobile" className="container flex-1 overflow-y-auto px-4 py-8 md:px-6">
            <ol className="divide-y">
              {navItems.map((item, index) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={pathname === item.href ? "page" : undefined}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="group flex items-baseline justify-between gap-4 py-5"
                  >
                    <span className="font-display text-4xl leading-none transition-colors group-hover:text-primary">
                      {t.nav[item.key]}
                    </span>
                    <span className="micro text-muted-foreground">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </Link>
                </li>
              ))}
            </ol>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <LanguageToggle locale={locale} />
              <div className="flex items-center gap-1" role="group" aria-label={t.nav.theme}>
                {themeOptions.map((option) => (
                  <Button
                    key={option.value}
                    variant="outline"
                    size="sm"
                    onClick={() => setTheme(option.value)}
                    aria-pressed={theme === option.value}
                    className="gap-1.5 rounded-full"
                  >
                    {option.icon}
                    {option.label}
                  </Button>
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3 border-t pt-6 text-sm">
              {status === "authenticated" ? (
                <>
                  <Link href="/account" className="font-medium hover:underline">
                    {t.nav.account}
                  </Link>
                  {isAdmin ? (
                    <Link href="/dashboard" className="font-medium hover:underline">
                      {t.nav.dashboard}
                    </Link>
                  ) : null}
                  <button
                    className="w-fit text-left font-medium text-destructive hover:underline"
                    onClick={() => {
                      void handleLogout()
                      setIsMobileMenuOpen(false)
                    }}
                  >
                    {t.nav.logout}
                  </button>
                </>
              ) : (
                <>
                  <Link href="/login" className="font-medium hover:underline">
                    {t.nav.login}
                  </Link>
                  <Link href="/register" className="font-medium hover:underline">
                    {t.nav.register}
                  </Link>
                </>
              )}
            </div>
          </nav>
        </div>
      ) : null}
    </>
  )
}
