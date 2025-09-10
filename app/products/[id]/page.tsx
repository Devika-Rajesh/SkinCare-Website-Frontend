"use client"

import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { SiteHeader } from "@/components/site-header"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ChevronLeft, ChevronDown, ChevronUp } from "lucide-react"
import { initializeProducts, formatPrice, extractSkinBenefits, type Product } from "@/lib/product-data"

export default function ProductDetailPage() {
  const params = useParams()
  const router = useRouter()
  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)
  const [showIngredients, setShowIngredients] = useState(false)

  useEffect(() => {
    async function loadProduct() {
      try {
        const allProducts = await initializeProducts()
        const productId = params.id as string
        const foundProduct = allProducts.find((p) => p.id === productId)

        if (foundProduct) {
          setProduct(foundProduct)
        } else if (allProducts.length > 0) {
          // If product not found, use the first one as a fallback
          setProduct(allProducts[0])
        }
      } catch (error) {
        console.error("Error loading product:", error)
      } finally {
        setLoading(false)
      }
    }

    loadProduct()
  }, [params.id])

  if (loading) {
    return (
      <div className="min-h-screen" style={{ backgroundColor: "#daf1de" }}>
        <SiteHeader />
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white/50 rounded-xl h-[400px] animate-pulse" />
              <div className="space-y-4">
                <div className="h-6 bg-teal-100/50 rounded-full w-1/4 animate-pulse" />
                <div className="h-10 bg-gray-100 rounded-md w-3/4 animate-pulse" />
                <div className="h-6 bg-gray-100 rounded-full w-1/2 animate-pulse" />
                <div className="h-8 bg-teal-100/50 rounded-full w-1/3 animate-pulse" />
                <div className="space-y-2">
                  <div className="h-6 bg-gray-100 rounded-full w-1/4 animate-pulse" />
                  <div className="flex gap-2">
                    {Array(3)
                      .fill(0)
                      .map((_, i) => (
                        <div key={i} className="h-8 bg-teal-100/50 rounded-full w-24 animate-pulse" />
                      ))}
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="h-6 bg-gray-100 rounded-full w-1/4 animate-pulse" />
                  <div className="h-6 bg-gray-100 rounded-full w-1/2 animate-pulse" />
                </div>
                <div className="h-40 bg-white/50 rounded-md animate-pulse" />
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="min-h-screen" style={{ backgroundColor: "#daf1de" }}>
        <SiteHeader />
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-6xl mx-auto text-center">
            <h1 className="text-3xl font-bold mb-4" style={{ color: "#0b2b26" }}>
              Product Not Found
            </h1>
            <p className="mb-6" style={{ color: "#0b2b26" }}>
              Sorry, we couldn't find the product you're looking for.
            </p>
            <Button onClick={() => router.push("/products")} className="bg-[#0B2B26] hover:bg-[#0a2520]">
              Browse All Products
            </Button>
          </div>
        </div>
      </div>
    )
  }

  const benefits = extractSkinBenefits(product.ingredients)

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#daf1de" }}>
      <SiteHeader />

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          <Button variant="ghost" className="mb-6 flex items-center gap-2 text-teal-700" onClick={() => router.back()}>
            <ChevronLeft className="h-4 w-4" />
            Back to Products
          </Button>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Product Image */}
            <div className="bg-white rounded-xl p-8 flex items-center justify-center">
              <img
                src={
                  product.product_url ||
                  `/placeholder.svg?height=400&width=400&text=${encodeURIComponent(product.label) || "/placeholder.svg"}`
                }
                alt={product.name}
                className="max-h-[400px] object-contain"
                onError={(e) => {
                  // Fallback if image fails to load
                  e.currentTarget.src = `/placeholder.svg?height=400&width=400&text=${encodeURIComponent(
                    product.label,
                  )}`
                }}
              />
            </div>

            {/* Product Details */}
            <div>
              <Badge className="mb-2 bg-teal-100 text-teal-800">{product.label}</Badge>
              <h1 className="text-3xl font-bold mb-2" style={{ color: "#0b2b26" }}>
                {product.name}
              </h1>

              <div className="text-2xl font-bold mb-6 text-teal-700">{formatPrice(product.price)}</div>

              <div className="space-y-4 mb-8">
                <div>
                  <h3 className="font-semibold mb-2" style={{ color: "#0b2b26" }}>
                    Key Benefits:
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {benefits.length > 0 ? (
                      benefits.map((benefit, index) => (
                        <Badge key={index} variant="outline" className="bg-teal-50">
                          {benefit}
                        </Badge>
                      ))
                    ) : (
                      <span style={{ color: "#0b2b26" }}>No specific benefits identified</span>
                    )}
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold mb-2" style={{ color: "#0b2b26" }}>
                    Suitable For:
                  </h3>
                  <p style={{ color: "#0b2b26" }}>{product.skinTypes?.join(", ") || "All Skin Types"}</p>
                </div>
              </div>

              {/* Ingredients Dropdown */}
              <Card className="mb-8">
                <Button
                  variant="ghost"
                  className="w-full flex justify-between items-center p-4"
                  onClick={() => setShowIngredients(!showIngredients)}
                >
                  <span className="font-semibold" style={{ color: "#0b2b26" }}>
                    Ingredients
                  </span>
                  {showIngredients ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
                </Button>
                {showIngredients && (
                  <CardContent className="pt-0">
                    <p className="text-sm" style={{ color: "#0b2b26" }}>
                      {product.ingredients || "Ingredients information not available"}
                    </p>
                  </CardContent>
                )}
              </Card>

              <div className="flex justify-center">
                <Button onClick={() => router.push("/routine-generator")} className="bg-[#0B2B26] hover:bg-[#0a2520]">
                  Find Your Perfect Routine
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
