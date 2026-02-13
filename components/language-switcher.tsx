"use client"

import { useLocale } from "next-intl"
import { useRouter, usePathname } from "@/i18n/navigation"
import { routing } from "@/i18n/routing"
import { Globe } from "lucide-react"

export function LanguageSwitcher() {
  const locale = useLocale()
  const router = useRouter()
  const pathname = usePathname()

  const nextLocale = locale === "en" ? "fr" : "en"
  const label = locale === "en" ? "FR" : "EN"

  function handleSwitch() {
    router.replace(pathname, { locale: nextLocale })
  }

  return (
    <button
      onClick={handleSwitch}
      className="flex items-center gap-1.5 text-sm font-medium cursor-pointer hover:text-primary transition-colors"
    >
      <Globe className="h-4 w-4" />
      {label}
    </button>
  )
}
