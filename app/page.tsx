"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { SiteHeader } from "@/components/site-header"
import { ClipboardCheck, Bot, SmilePlus, CheckCircle, ShieldCheck, Sparkles } from "lucide-react"
import { initializeProducts, getRandomProductsForHomepage, type Product } from "@/lib/product-data"

export default function Home() {
  const [randomProducts, setRandomProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadProducts() {
      try {
        await initializeProducts()
        const featuredProducts = getRandomProductsForHomepage(4)
        setRandomProducts(featuredProducts)
        setLoading(false)
      } catch (error) {
        console.error("Error loading products:", error)
        setLoading(false)
      }
    }

    loadProducts()
  }, [])

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#daf1de" }}>
      <SiteHeader />

      <main>
        {/* Hero Section */}
        <div className="py-12 border-b border-green-200">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
              <div className="md:w-1/2 space-y-6 text-center md:text-left">
                <h1 className="text-4xl md:text-5xl font-bold leading-tight" style={{ color: "#0b2b26" }}>
                  Personalized Skincare Recommendations
                </h1>
                <p className="text-lg" style={{ color: "#0b2b26" }}>
                  Answer a few questions about your skin and receive personalized product recommendations tailored to
                  your unique needs.
                </p>
                <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                  <Link
                    href="/routine-generator"
                    className="inline-block bg-[#0B2B26] hover:bg-[#0a2520] text-white px-6 py-3 rounded-md font-medium text-base border-2 border-[#0B2B26] hover:border-[#0a2520] shadow-md transition-all duration-200"
                  >
                    Take Skin Quiz
                  </Link>
                </div>
              </div>

              {/* Hero Image Grid - Using 4 random products */}
              <div className="md:w-1/2 grid grid-cols-2 gap-4">
                {loading
                  ? // Loading placeholders
                    Array(4)
                      .fill(0)
                      .map((_, index) => (
                        <div
                          key={`placeholder-${index}`}
                          className={`bg-white/50 rounded-2xl shadow-md h-48 md:h-64 animate-pulse ${index % 2 !== 0 ? "mt-8" : ""}`}
                        />
                      ))
                  : randomProducts.map((product, index) => (
                      <div
                        key={product.id}
                        className={`bg-white rounded-2xl shadow-md h-48 md:h-64 overflow-hidden ${index % 2 !== 0 ? "mt-8" : ""}`}
                      >
                        <img
                          src={
                            product.product_url ||
                            `/placeholder.svg?height=300&width=300&text=${encodeURIComponent(product.label) || "/placeholder.svg"}`
                          }
                          alt={product.name}
                          className="w-full h-full object-contain p-4"
                          onError={(e) => {
                            // Fallback if image fails to load
                            e.currentTarget.src = `/placeholder.svg?height=300&width=300&text=${encodeURIComponent(
                              product.label,
                            )}`
                          }}
                        />
                      </div>
                    ))}
              </div>
            </div>
          </div>
        </div>

        {/* How It Works Section - Vertical Layout */}
        <div className="py-16 bg-white/50">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold mb-12 text-center" style={{ color: "#0b2b26" }}>
              How It Works
            </h2>

            <div className="max-w-4xl mx-auto space-y-12">
              {/* Step 1 */}
              <div className="flex items-center gap-6 bg-white p-6 rounded-xl shadow-sm">
                <div className="w-20 h-20 bg-[#0B2B26] rounded-full flex items-center justify-center flex-shrink-0">
                  <ClipboardCheck className="h-10 w-10 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2" style={{ color: "#0b2b26" }}>
                    1. Take Quiz
                  </h3>
                  <p style={{ color: "#0b2b26" }}>
                    Answer a few simple questions about your skin type, concerns, and preferences. Our quiz is designed
                    to understand your unique skincare needs.
                  </p>
                </div>
              </div>

              {/* Step 2 */}
              <div className="flex items-center gap-6 bg-white p-6 rounded-xl shadow-sm">
                <div className="w-20 h-20 bg-[#0B2B26] rounded-full flex items-center justify-center flex-shrink-0">
                  <Bot className="h-10 w-10 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2" style={{ color: "#0b2b26" }}>
                    2. AI Analysis
                  </h3>
                  <p style={{ color: "#0b2b26" }}>
                    The AI algorithm analyzes your responses to understand your unique skincare needs and identifies
                    the best products and ingredients for your skin.
                  </p>
                </div>
              </div>

              {/* Step 3 */}
              <div className="flex items-center gap-6 bg-white p-6 rounded-xl shadow-sm">
                <div className="w-20 h-20 bg-[#0B2B26] rounded-full flex items-center justify-center flex-shrink-0">
                  <SmilePlus className="h-10 w-10 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2" style={{ color: "#0b2b26" }}>
                    3. Get Recommendations 
                  </h3>
                  <p style={{ color: "#0b2b26" }}>
                    Receive a personalized skincare routine with product recommendations just for you. Your custom
                    routine will address your specific concerns and goals.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Benefits Section */}
        <div className="py-16 bg-gradient-to-b from-transparent to-green-100/50">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold mb-4 text-center" style={{ color: "#0b2b26" }}>
              Why Choose SkinSage?
            </h2>
            <p className="text-center max-w-2xl mx-auto mb-12" style={{ color: "#0b2b26" }}>
              A personalized approach that takes the guesswork out of skincare
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white p-6 rounded-xl shadow-sm text-center">
                <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Sparkles className="h-8 w-8 text-teal-700" />
                </div>
                <h3 className="text-xl font-semibold mb-2" style={{ color: "#0b2b26" }}>
                  Personalized Recommendations
                </h3>
                <p style={{ color: "#0b2b26" }}>
                  Get product recommendations tailored specifically to your skin type, concerns, and goals.
                </p>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm text-center">
                <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <ShieldCheck className="h-8 w-8 text-teal-700" />
                </div>
                <h3 className="text-xl font-semibold mb-2" style={{ color: "#0b2b26" }}>
                  Expert-Backed Advice
                </h3>
                <p style={{ color: "#0b2b26" }}>
                  The recommendations are based on dermatological research and skincare expertise.
                </p>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm text-center">
                <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="h-8 w-8 text-teal-700" />
                </div>
                <h3 className="text-xl font-semibold mb-2" style={{ color: "#0b2b26" }}>
                  Save Time & Money
                </h3>
                <p style={{ color: "#0b2b26" }}>
                  Stop wasting money on products that don't work for your skin. Get it right the first time.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
