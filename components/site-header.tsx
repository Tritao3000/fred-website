"use client"

import Image from "next/image"
import { Link } from "@/i18n/navigation"
import { Button } from "@/components/ui/button"
import { Phone } from "lucide-react"
import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"
import { useTranslations } from "next-intl"
import { LanguageSwitcher } from "@/components/language-switcher"

export function SiteHeader() {
  const [isScrolled, setIsScrolled] = useState(false)
  const t = useTranslations("SiteHeader")

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header className="sticky top-0 z-50 w-full">
      <div className="px-2 transition-[padding] duration-500 ease-out">
        <div
          className={cn(
            "mx-auto flex h-16 items-center justify-between backdrop-blur-lg transition-all duration-500 ease-out",
            isScrolled
              ? "max-w-5xl mt-2 bg-background/50 px-4 rounded-full shadow-lg"
              : "max-w-7xl mt-0 bg-transparent px-0 rounded-none shadow-none"
          )}
        >
          <Link href="/">
            <Image
              src="/logo-horizontal.png"
              alt="CycloSoin"
              width={160}
              height={80}
            />
          </Link>
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            <Link href="#services" className="hover:text-primary transition-colors">
              {t("services")}
            </Link>
            <Link href="#bikes" className="hover:text-primary transition-colors">
              {t("bikes")}
            </Link>
            <Link href="#parts" className="hover:text-primary transition-colors">
              {t("parts")}
            </Link>
            <Link href="#about" className="hover:text-primary transition-colors">
              {t("about")}
            </Link>
            <span className=" w-px h-4 bg-border" />
            <LanguageSwitcher />
          </nav>
          <div className="flex items-center gap-4">
            <Button variant="outline" className={cn("hidden sm:flex", isScrolled && "hidden lg:flex")}>
              <Phone className="h-4 w-4" />
              (555) 123-4567
            </Button>
            <Button>{t("bookService")}</Button>
          </div>
        </div>
      </div>
    </header>
  )
}
