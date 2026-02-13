"use client"

import { Facebook, Instagram, Twitter } from "lucide-react"
import Image from "next/image"
import { Link } from "@/i18n/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useTranslations } from "next-intl"

export function SiteFooter() {
  const t = useTranslations("SiteFooter")

  return (
    <footer className="bg-muted/50 border-t">
      <div className="container px-4 md:px-6 pt-12 pb-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="py-0.5">
            <Link href="/" className="">
              <Image src="/logo-letters-only.svg" className="mb-[18px]" alt="Fred's Cycle & Fix" width={140} height={80} />
            </Link>
            <p className="text-muted-foreground text-sm">
              {t("description")}
            </p>
            <div className="flex gap-4 mt-4">
                <Facebook className="h-4 w-4" />
                <span className="sr-only">Facebook</span>

              
                <Instagram className="h-4 w-4" />
                <span className="sr-only">Instagram</span>
              
              
                <Twitter className="h-4 w-4" />
                <span className="sr-only">Twitter</span>

            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-4">{t("services")}</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="#" className="hover:text-primary">{t("fullTuneUp")}</Link></li>
              <li><Link href="#" className="hover:text-primary">{t("flatRepair")}</Link></li>
              <li><Link href="#" className="hover:text-primary">{t("wheelBuilding")}</Link></li>
              <li><Link href="#" className="hover:text-primary">{t("suspensionService")}</Link></li>
              <li><Link href="#" className="hover:text-primary">{t("customBuilds")}</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">{t("hours")}</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex justify-between"><span>{t("monFri")}</span> <span>{t("monFriHours")}</span></li>
              <li className="flex justify-between"><span>{t("saturday")}</span> <span>{t("satHours")}</span></li>
              <li className="flex justify-between"><span>{t("sunday")}</span> <span>{t("closed")}</span></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">{t("newsletter")}</h3>
            <p className="text-sm text-muted-foreground mb-4">
              {t("newsletterDescription")}
            </p>
            <form className="flex gap-2">
              <Input placeholder={t("emailPlaceholder")} type="email" />
              <Button type="submit">{t("subscribe")}</Button>
            </form>
          </div>
        </div>
        <div className="mt-8 pt-4 border-t text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} {t("copyright")}
        </div>
      </div>
    </footer>
  )
}
