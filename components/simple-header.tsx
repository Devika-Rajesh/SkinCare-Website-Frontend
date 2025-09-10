import Link from "next/link"
import { Button } from "@/components/ui/button"

export function SiteHeader() {
  return (
    <header className="container mx-auto py-6">
      <div className="flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="h-16 w-16 bg-teal-700 rounded-full flex items-center justify-center">
            <span className="text-white text-2xl font-bold">S</span>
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
