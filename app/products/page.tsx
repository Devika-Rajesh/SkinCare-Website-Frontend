"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { SiteHeader } from "@/components/site-header"
import Link from "next/link"
import { Slider } from "@/components/ui/slider"
import {
  initializeProducts,
  getAllProductTypes,
  extractSkinBenefits,
  formatPrice,
  parsePriceToNumber,
  getAllProducts,
  type Product,
} from "@/lib/product-data"

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [productTypes, setProductTypes] = useState<string[]>([])
  const [loading, setLoading] = useState(true)
  const [activeFilter, setActiveFilter] = useState<string>("all")
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 60])
  const [maxPrice, setMaxPrice] = useState<number>(60)
  const [showFilters, setShowFilters] = useState(false)

  useEffect(() => {
    async function loadProducts() {
      try {
        await initializeProducts()

        // Get all products without filtering
        const allProducts = getAllProducts()
        setProducts(allProducts)
        setProductTypes(getAllProductTypes())

        // Set fixed price range with max of 60 AED
        setPriceRange([0, 60])
      } catch (error) {
        console.error("Error loading products:", error)
      } finally {
        setLoading(false)
      }
    }

    loadProducts()
  }, [])

  // Filter products based on active filter and price range
  const filteredProducts = products.filter((product) => {
    // Filter by type
    if (activeFilter !== "all") {
      const productType = product.label.toLowerCase()
      const filterType = activeFilter.toLowerCase()
      const isMatchingType =
        productType === filterType ||
        (productType === "moisturiser" && filterType === "moisturizer") ||
        (productType === "moisturizer" && filterType === "moisturiser")

      if (!isMatchingType) return false
    }

    // Filter by price
    const productPrice = parsePriceToNumber(product.price)
    return productPrice >= priceRange[0] && productPrice <= priceRange[1]
  })

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#daf1de" }}>
      <SiteHeader />

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: "#0b2b26" }}>
              Popular Products
            </h1>
            <p className="text-lg max-w-2xl mx-auto" style={{ color: "#0b2b26" }}>
              Discover top-rated skincare products recommended by our AI for various skin types and concerns.
            </p>
          </div>

          {/* Filter toggle for mobile */}
          <div className="md:hidden mb-4">
            <Button
              variant="outline"
              className="w-full border-2 border-[#0B2B26] text-[#0B2B26] hover:bg-[#0B2B26] hover:text-white transition-all duration-200"
              onClick={() => setShowFilters(!showFilters)}
            >
              {showFilters ? "Hide Filters" : "Show Filters"}
            </Button>
          </div>

          <div className={`md:flex gap-8 ${showFilters ? "block" : "hidden md:block"}`}>
            {/* Filters sidebar */}
            <div className="md:w-1/4 mb-6 md:mb-0">
              <div className="bg-white p-4 rounded-lg shadow-sm">
                <h2 className="font-semibold text-lg mb-4" style={{ color: "#0b2b26" }}>
                  Filters
                </h2>

                {/* Product type filter */}
                <div className="mb-6">
                  <h3 className="font-medium mb-2" style={{ color: "#0b2b26" }}>
                    Product Type
                  </h3>
                  <div className="space-y-2">
                    <div
                      className={`cursor-pointer p-2 rounded-md ${activeFilter === "all" ? "bg-teal-100" : "hover:bg-teal-50"}`}
                      onClick={() => setActiveFilter("all")}
                    >
                      <span style={{ color: "#0b2b26" }}>All Products</span>
                    </div>
                    {productTypes.map((type) => (
                      <div
                        key={type}
                        className={`cursor-pointer p-2 rounded-md ${activeFilter === type ? "bg-teal-100" : "hover:bg-teal-50"}`}
                        onClick={() => setActiveFilter(type)}
                      >
                        <span style={{ color: "#0b2b26" }}>{type}s</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Price range filter */}
                <div>
                  <h3 className="font-medium mb-2" style={{ color: "#0b2b26" }}>
                    Price Range
                  </h3>
                  <div className="px-2">
                    <Slider
                      defaultValue={[0, 60]}
                      min={0}
                      max={60}
                      step={1}
                      value={priceRange}
                      onValueChange={(value) => setPriceRange(value as [number, number])}
                      className="my-6"
                    />
                    <div className="flex justify-between text-sm" style={{ color: "#0b2b26" }}>
                      <span>AED {priceRange[0]}</span>
                      <span>AED {priceRange[1]}</span>
                    </div>
                  </div>

                  <div className="mt-4 text-center">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setPriceRange([0, maxPrice])}
                      className="text-xs border-2 border-[#0B2B26] text-[#0B2B26] hover:bg-[#0B2B26] hover:text-white transition-all duration-200"
                    >
                      Reset Filters
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            {/* Product grid */}
            <div className="md:w-3/4">
              <div className="mb-4">
                <p className="text-sm" style={{ color: "#0b2b26" }}>
                  Showing {filteredProducts.length} {filteredProducts.length === 1 ? "product" : "products"}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {loading ? (
                  // Loading placeholders
                  Array(6)
                    .fill(0)
                    .map((_, index) => (
                      <Card key={`placeholder-${index}`} className="border-teal-100">
                        <div className="h-64 bg-white/50 animate-pulse" />
                        <CardContent className="p-5 space-y-3">
                          <div className="h-4 bg-teal-100/50 rounded-full w-1/4 animate-pulse" />
                          <div className="h-6 bg-gray-100 rounded-md w-3/4 animate-pulse" />
                          <div className="h-4 bg-gray-100 rounded-full w-1/2 animate-pulse" />
                          <div className="h-6 bg-teal-100/50 rounded-full w-1/4 animate-pulse" />
                        </CardContent>
                        <CardFooter className="p-5 pt-0">
                          <div className="h-10 bg-teal-100/50 rounded-md w-full animate-pulse" />
                        </CardFooter>
                      </Card>
                    ))
                ) : filteredProducts.length > 0 ? (
                  filteredProducts.map((product) => {
                    // Extract benefits from ingredients
                    const benefits = extractSkinBenefits(product.ingredients)

                    return (
                      <Card
                        key={product.id}
                        className="border-teal-100 hover:border-teal-300 transition-colors overflow-hidden"
                      >
                        <div className="relative h-64 bg-gray-50 flex items-center justify-center">
                          <img
                            src={
                              product.product_url ||
                              `/placeholder.svg?height=300&width=300&text=${encodeURIComponent(product.label) || "/placeholder.svg"}`
                            }
                            alt={product.name}
                            className="h-full w-full object-contain p-4"
                            onError={(e) => {
                              // Fallback if image fails to load
                              e.currentTarget.src = `/placeholder.svg?height=300&width=300&text=${encodeURIComponent(
                                product.label,
                              )}`
                            }}
                          />
                          <div className="absolute top-3 left-3 flex gap-2">
                            <Badge variant="secondary" className="bg-white/90 text-teal-700 hover:bg-white">
                              {product.label}
                            </Badge>
                            {benefits.length > 0 && (
                              <Badge variant="secondary" className="bg-white/90 text-teal-700 hover:bg-white">
                                {benefits[0]}
                              </Badge>
                            )}
                          </div>
                        </div>
                        <CardContent className="p-5">
                          <div className="mb-1 text-sm" style={{ color: "#0b2b26" }}>
                            {product.label}
                          </div>
                          <h3 className="text-lg font-semibold mb-2" style={{ color: "#0b2b26" }}>
                            {product.name}
                          </h3>
                          <div className="text-sm mb-3" style={{ color: "#0b2b26" }}>
                            For: {product.skinTypes?.join(", ") || "All Skin Types"}
                          </div>
                          <div className="text-lg font-semibold text-teal-700">{formatPrice(product.price)}</div>
                        </CardContent>
                        <CardFooter className="flex justify-center p-4">
                          <Link
                            href={`/products/${product.id}`}
                            className="bg-[#0B2B26] text-white px-4 py-2 rounded-md border-2 border-[#0B2B26] hover:bg-transparent hover:text-[#0B2B26] transition-all duration-200"
                          >
                            View Details
                          </Link>
                        </CardFooter>
                      </Card>
                    )
                  })
                ) : (
                  <div className="col-span-full text-center py-12">
                    <p className="text-lg" style={{ color: "#0b2b26" }}>
                      No products found matching your filters.
                    </p>
                    <Button
                      variant="outline"
                      className="mt-4 border-2 border-[#0B2B26] text-[#0B2B26] hover:bg-[#0B2B26] hover:text-white transition-all duration-200"
                      onClick={() => {
                        setActiveFilter("all")
                        setPriceRange([0, maxPrice])
                      }}
                    >
                      Reset Filters
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
