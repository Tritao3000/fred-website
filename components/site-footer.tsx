import { Facebook, Instagram, Twitter } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function SiteFooter() {
  return (
    <footer className="bg-muted/50 border-t">
      <div className="container px-4 md:px-6 pt-12 pb-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <Link href="/">
              <Image src="/logo-horizontal.png" alt="Fred's Cycle & Fix" width={160} height={80} />
            </Link>
            <p className="text-muted-foreground text-sm">
              Your local expert for bicycle repairs, custom builds, and premium parts. keeping you rolling since 2005.
            </p>
            <div className="flex gap-4">
              <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-transparent hover:text-primary">
                <Facebook className="h-5 w-5" />
                <span className="sr-only">Facebook</span>
              </Button>
              <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-transparent hover:text-primary">
                <Instagram className="h-5 w-5" />
                <span className="sr-only">Instagram</span>
              </Button>
              <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-transparent hover:text-primary">
                <Twitter className="h-5 w-5" />
                <span className="sr-only">Twitter</span>
              </Button>
            </div>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Services</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="#" className="hover:text-primary">Full Tune-up</Link></li>
              <li><Link href="#" className="hover:text-primary">Flat Repair</Link></li>
              <li><Link href="#" className="hover:text-primary">Wheel Building</Link></li>
              <li><Link href="#" className="hover:text-primary">Suspension Service</Link></li>
              <li><Link href="#" className="hover:text-primary">Custom Builds</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Hours</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex justify-between"><span>Mon - Fri</span> <span>9am - 6pm</span></li>
              <li className="flex justify-between"><span>Saturday</span> <span>10am - 4pm</span></li>
              <li className="flex justify-between"><span>Sunday</span> <span>Closed</span></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Newsletter</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Get the latest updates on new arrivals and workshops.
            </p>
            <form className="flex gap-2">
              <Input placeholder="Enter your email" type="email" />
              <Button type="submit">Subscribe</Button>
            </form>
          </div>
        </div>
        <div className="mt-8 pt-4 border-t text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} CycloSoin. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
