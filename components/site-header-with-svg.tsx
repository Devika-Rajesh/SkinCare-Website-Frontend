import Link from "next/link"
import { Button } from "@/components/ui/button"

export function SiteHeaderWithSvg() {
  return (
    <header className="container mx-auto py-6">
      <div className="flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="h-16 w-16">
            <svg viewBox="0 0 100 100" className="h-full w-full">
              <circle cx="50" cy="50" r="50" fill="#0b2b26" />
              <path d="M35,30 C35,30 45,35 50,50 C55,65 65,70 65,70" stroke="white" strokeWidth="2" fill="none" />
              <path d="M40,40 L60,40 L60,70 L40,70 Z" stroke="white" strokeWidth="2" fill="none" />
              <circle cx="30" cy="30" r="2" fill="white" />
              <circle cx="70" cy="30" r="2" fill="white" />
              <circle cx="30" cy="70" r="2" fill="white" />
              <circle cx="70" cy="70" r="2" fill="white" />
            </svg>
          </div>
          <span className="text-2xl font-semibold" style={{ color: "#051f20" }}>
            SkinSage
          </span>
        </Link>
        <nav className="hidden md:flex items-center gap-8">
          <Link href="/" className="hover:text-teal-700 font-medium" style={{ color: "#0b2b26" }}>
            Home
          </Link>
          <Link href="/routine-generator" className="hover:text-teal-700 font-medium" style={{ color: "#0b2b26" }}>
            Skin Routine Generator
          </Link>
          <Link href="/products" className="hover:text-teal-700 font-medium" style={{ color: "#0b2b26" }}>
            Popular Products
          </Link>
        </nav>
        <Button variant="outline" className="md:hidden">
          Menu
        </Button>
      </div>
    </header>
  )
}
