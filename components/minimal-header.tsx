import Link from "next/link"

export function MinimalHeader() {
  return (
    <header className="container mx-auto py-6">
      <div className="flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="h-16 w-16 bg-teal-700 rounded-full"></div>
          <span className="text-2xl font-semibold" style={{ color: "#051f20" }}>
            SkinSage
          </span>
        </Link>
        <nav className="hidden md:flex items-center gap-8">
          <Link href="/" style={{ color: "#0b2b26" }}>
            Home
          </Link>
          <Link href="/routine-generator" style={{ color: "#0b2b26" }}>
            Skin Routine Generator
          </Link>
          <Link href="/products" style={{ color: "#0b2b26" }}>
            Popular Products
          </Link>
        </nav>
        <button className="md:hidden px-4 py-2 border rounded">Menu</button>
      </div>
    </header>
  )
}
