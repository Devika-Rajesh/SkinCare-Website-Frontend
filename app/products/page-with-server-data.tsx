import type { Metadata } from "next"
import { fetchProductsFromCSV } from "@/lib/product-data"

export const metadata: Metadata = {
  title: "Popular Products | SkinSage",
  description: "Discover top-rated skincare products recommended by our AI for various skin types and concerns.",
}

// The URL of your CSV file
const CSV_URL = "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/popular-S32BIEPBV7geRKR07JMu59ITxI21a4.csv"

export default async function ProductsPage() {
  // Fetch products from CSV
  const products = await fetchProductsFromCSV(CSV_URL)

  // Group products by type
  const productsByType = products.reduce(
    (acc, product) => {
      const type = product.label
      if (!acc[type]) {
        acc[type] = []
      }
      acc[type].push(product)
      return acc
    },
    {} as Record<string, (typeof products)[number][]>,
  )

  // Get all product types
  const productTypes = Object.keys(productsByType)

  return (
    // Rest of the component remains the same
    // ...
  )
}
