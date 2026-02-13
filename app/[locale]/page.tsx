import Image from "next/image";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Wrench,
  Bike,
  ShoppingBag,
  Clock,
  MapPin,
  CheckCircle2,
  ArrowRight,
  Phone,
  Mail,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("HomePage");

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center bg-muted overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/bicicleta.jpg"
            alt="Bicycle"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-zinc-900/50" />
        </div>

        <div className="container relative z-10 px-4 md:px-6 text-center space-y-6 max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-6xl text-white font-bold tracking-tighter animate-in fade-in slide-in-from-bottom-8 duration-700">
            {t("hero.title")} <br className="hidden sm:inline" />
            <span className="text-white">{t("hero.titleHighlight")}</span>
          </h1>
          <p className="text-base md:text-lg lg:text-xl text-muted/80 max-w-[600px] mx-auto animate-in fade-in slide-in-from-bottom-6 duration-700 delay-150">
            {t("hero.subtitle")}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4 animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-300 fill-mode-both">
            <Button
              size="lg"
              variant="outline"
              className="cursor-pointer px-8 text-base"
            >
              {t("hero.shopBikes")}
            </Button>
          </div>
        </div>
      </section>

      {/* Brands Section */}
      <section className="py-10 bg-muted/50 border-b">
        <div className="container px-4 md:px-6">
          <p className="text-center text-sm font-semibold text-muted-foreground mb-6 uppercase tracking-wider">
            {t("brands.title")}
          </p>
          <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-70 grayscale hover:grayscale-0 transition-all duration-500">
            {["Trek", "Specialized", "Cannondale", "Santa Cruz", "Shimano"].map(
              (brand) => (
                <span
                  key={brand}
                  className="text-xl md:text-2xl font-bold font-serif"
                >
                  {brand}
                </span>
              )
            )}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-background">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tighter md:text-4xl">
              {t("services.title")}
            </h2>
            <p className="text-muted-foreground max-w-[700px]">
              {t("services.description")}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="group hover:border-primary/50 transition-all duration-300">
              <CardHeader>
                <div className="mb-4 p-3 bg-blue-400/10 w-fit rounded-lg group-hover:bg-blue-400/20 transition-colors">
                  <Wrench className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>{t("services.tuneUps.title")}</CardTitle>
                <CardDescription>
                  {t("services.tuneUps.description")}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-blue-400" />{" "}
                    {t("services.tuneUps.item1")}
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-blue-400" />{" "}
                    {t("services.tuneUps.item2")}
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-blue-400" />{" "}
                    {t("services.tuneUps.item3")}
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="group hover:border-primary/50 transition-all duration-300">
              <CardHeader>
                <div className="mb-4 p-3 bg-blue-400/10 w-fit rounded-lg group-hover:bg-blue-400/20 transition-colors">
                  <Bike className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>{t("services.suspension.title")}</CardTitle>
                <CardDescription>
                  {t("services.suspension.description")}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-blue-400" />{" "}
                    {t("services.suspension.item1")}
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-blue-400" />{" "}
                    {t("services.suspension.item2")}
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-blue-400" />{" "}
                    {t("services.suspension.item3")}
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="group hover:border-primary/50 transition-all duration-300">
              <CardHeader>
                <div className="mb-4 p-3 bg-blue-400/10 w-fit rounded-lg group-hover:bg-blue-400/20 transition-colors">
                  <ShoppingBag className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>{t("services.customBuilds.title")}</CardTitle>
                <CardDescription>
                  {t("services.customBuilds.description")}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-blue-400" />{" "}
                    {t("services.customBuilds.item1")}
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-blue-400" />{" "}
                    {t("services.customBuilds.item2")}
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-blue-400" />{" "}
                    {t("services.customBuilds.item3")}
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="group hover:border-primary/50 transition-all duration-300">
              <CardHeader>
                <div className="mb-4 p-3 bg-blue-400/10 w-fit rounded-lg group-hover:bg-blue-400/20 transition-colors">
                  <Clock className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>{t("services.quickFixes.title")}</CardTitle>
                <CardDescription>
                  {t("services.quickFixes.description")}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-blue-400" />{" "}
                    {t("services.quickFixes.item1")}
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-blue-400" />{" "}
                    {t("services.quickFixes.item2")}
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-blue-400" />{" "}
                    {t("services.quickFixes.item3")}
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Featured Bikes Section */}
      <section id="bikes" className="py-20 bg-muted/30">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col md:flex-row items-center justify-between mb-12 gap-4">
            <div className="space-y-2 text-center md:text-left">
              <h2 className="text-3xl font-bold tracking-tighter">
                {t("bikes.title")}
              </h2>
              <p className="text-muted-foreground">{t("bikes.subtitle")}</p>
            </div>
            <Button variant="ghost" className="group hover:bg-blue-400/10">
              {t("bikes.viewAll")}{" "}
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <Card
                key={i}
                className="overflow-hidden border-none pt-0 shadow-md hover:shadow-xl transition-shadow duration-300"
              >
                <div className="aspect-4/3 bg-muted relative">
                  <div className="absolute inset-0 flex items-center justify-center text-muted-foreground/20">
                    <Bike className="h-24 w-24" />
                  </div>
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-background/80 text-foreground backdrop-blur hover:bg-background/90">
                      {t("bikes.new")}
                    </Badge>
                  </div>
                </div>
                <CardHeader>
                  <CardTitle className="flex justify-between items-start">
                    <span>Mountain Shredder {i}000</span>
                    <span className="text-primary text-lg">$2,499</span>
                  </CardTitle>
                  <CardDescription>{t("bikes.bikeDescription")}</CardDescription>
                </CardHeader>
                <CardFooter>
                  <Button className="w-full">{t("bikes.viewDetails")}</Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-24 bg-primary text-primary-foreground">
        <div className="container px-4 md:px-6 text-center space-y-6">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tighter">
            {t("cta.title")}
          </h2>
          <p className="text-primary-foreground/80 max-w-[600px] mx-auto text-lg">
            {t("cta.subtitle")}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Button size="lg" variant="secondary" className="h-12 px-8">
              <MapPin className="h-4 w-4" /> {t("cta.getDirections")}
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="h-12 px-8 bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
            >
              <Phone className="h-4 w-4" /> {t("cta.callUs")}
            </Button>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-20 bg-muted/30">
        <div className="container px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <Card>
              <CardHeader>
                <CardTitle>{t("contact.sendMessage")}</CardTitle>
                <CardDescription>{t("contact.responseTime")}</CardDescription>
              </CardHeader>
              <CardContent>
                <form className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">{t("contact.name")}</Label>
                      <Input
                        id="name"
                        placeholder={t("contact.namePlaceholder")}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">{t("contact.email")}</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder={t("contact.emailPlaceholder")}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="subject">{t("contact.subject")}</Label>
                    <Input
                      id="subject"
                      placeholder={t("contact.subjectPlaceholder")}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="message">{t("contact.message")}</Label>
                    <Textarea
                      id="message"
                      placeholder={t("contact.messagePlaceholder")}
                      className="min-h-[120px]"
                    />
                  </div>
                  <Button type="submit" className="w-full">
                    <Mail className="h-4 w-4" /> {t("contact.send")}
                  </Button>
                </form>
              </CardContent>
            </Card>

            <div className="space-y-6">
              <h2 className="text-3xl font-bold tracking-tighter">
                {t("contact.getInTouch")}
              </h2>
              <p className="text-muted-foreground text-lg">
                {t("contact.getInTouchDescription")}
              </p>
              <div className="flex items-start gap-4">
                <div className="p-2 bg-blue-400/10 rounded-lg">
                  <Mail className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold">{t("contact.emailLabel")}</h3>
                  <p className="text-muted-foreground">hello@cyclosoin.com</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-2 bg-blue-400/10 rounded-lg">
                  <Phone className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold">{t("contact.phoneLabel")}</h3>
                  <p className="text-muted-foreground">(555) 123-4567</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Info Section */}
      <section id="contact" className="py-20 bg-background">
        <div className="container px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl font-bold tracking-tighter">
                {t("visit.title")}
              </h2>
              <p className="text-muted-foreground text-lg">
                {t("visit.description")}
              </p>

              <div className="grid gap-6">
                <div className="flex items-start gap-4">
                  <div className="p-2 bg-blue-400/10 rounded-lg">
                    <MapPin className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold">{t("visit.address")}</h3>
                    <p className="text-muted-foreground">
                      {t("visit.addressValue")}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-2 bg-blue-400/10 rounded-lg">
                    <Clock className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold">{t("visit.hours")}</h3>
                    <p className="text-muted-foreground">
                      {t("visit.hoursMF")}
                    </p>
                    <p className="text-muted-foreground">
                      {t("visit.hoursSat")}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-2 bg-blue-400/10 rounded-lg">
                    <Phone className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold">{t("visit.contactLabel")}</h3>
                    <p className="text-muted-foreground">(555) 123-4567</p>
                    <p className="text-muted-foreground">
                      hello@fredscycle.com
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative h-[400px] bg-muted rounded-2xl overflow-hidden shadow-lg border">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2625.797158491166!2d2.4771765768714484!3d48.84300767133015!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e60d528ebb1a61%3A0xe737f8fb21b74fa7!2sCycloSoin!5e0!3m2!1spt-PT!2ses!4v1767917511063!5m2!1spt-PT!2ses"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
