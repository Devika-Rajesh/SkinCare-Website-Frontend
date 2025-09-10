"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/contexts/auth-context"
import { User, Menu } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { useState } from "react"

export function SiteHeader() {
  const { user, logout } = useAuth()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [logoError, setLogoError] = useState(false)

  return (
    <header className="container mx-auto py-6">
      <div className="flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          {!logoError ? (
            <div className="h-16 w-16 relative">
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/cropped_image-Mzs4Bb9cF2Xa9s0lRfPecribazK75K.png"
                alt="SkinSage Logo"
                className="h-full w-full object-contain"
                onError={() => setLogoError(true)}
              />
            </div>
          ) : (
            <div className="h-16 w-16 bg-teal-700 rounded-full flex items-center justify-center">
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

          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="border-[#0B2B26] text-[#0B2B26] flex items-center gap-2">
                  <User className="h-4 w-4" />
                  {user.name}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem asChild>
                  <Link href="/account">My Account</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/routine-results">My Routine</Link>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => logout()}>Sign Out</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Link
              href="/login"
              className="px-4 py-2 bg-white text-[#0B2B26] rounded-md border-2 border-[#0B2B26] hover:bg-[#0B2B26] hover:text-white transition-all duration-200 font-medium"
            >
              Sign In
            </Link>
          )}
        </nav>

        <div className="md:hidden flex items-center">
          {user && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="border-[#0B2B26] text-[#0B2B26] mr-2">
                  <User className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem asChild>
                  <Link href="/account">My Account</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/routine-results">My Routine</Link>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => logout()}>Sign Out</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}

          <Button
            variant="outline"
            className="border-[#0B2B26] text-[#0B2B26]"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <Menu className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="md:hidden mt-4 p-4 bg-white/90 backdrop-blur-sm rounded-lg">
          <nav className="flex flex-col space-y-4">
            <Link
              href="/"
              className="hover:text-teal-700 font-medium p-2"
              style={{ color: "#0b2b26" }}
              onClick={() => setMobileMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              href="/routine-generator"
              className="hover:text-teal-700 font-medium p-2"
              style={{ color: "#0b2b26" }}
              onClick={() => setMobileMenuOpen(false)}
            >
              Skin Routine Generator
            </Link>
            <Link
              href="/products"
              className="hover:text-teal-700 font-medium p-2"
              style={{ color: "#0b2b26" }}
              onClick={() => setMobileMenuOpen(false)}
            >
              Popular Products
            </Link>

            {!user && (
              <Link
                href="/login"
                className="block px-4 py-2 text-[#0B2B26] hover:bg-[#0B2B26] hover:text-white rounded-md border-2 border-[#0B2B26] transition-all duration-200 font-medium"
                onClick={() => setMobileMenuOpen(false)}
              >
                Sign In
              </Link>
            )}
          </nav>
        </div>
      )}
    </header>
  )
}
