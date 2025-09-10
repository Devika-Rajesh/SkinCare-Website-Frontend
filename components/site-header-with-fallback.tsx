"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { useState } from "react"

export function SiteHeaderWithFallback() {
  const [imageError, setImageError] = useState(false)

  return (
    <header className="container mx-auto py-6">
      <div className="flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          {!imageError ? (
            <img src="/logo.png" alt="SkinSage Logo" className="h-16 w-16" onError={() => setImageError(true)} />
          ) : (
            <div className="h-16 w-16 rounded-full bg-[#0b2b26] flex items-center justify-center">
              <span className="text-white text-2xl font-bold">S</span>
            </div>
          )}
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
