import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Star } from "lucide-react"
import { SiteHeader } from "@/components/simple-header"

export default function Home() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: "#daf1de" }}>
      <SiteHeader />

      <main className="container mx-auto py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h1 className="text-4xl md:text-5xl font-bold leading-tight" style={{ color: "#0b2b26" }}>
              Personalized Skincare Routines
            </h1>
            <p className="text-lg" style={{ color: "#0b2b26" }}>
              Answer a few questions about your skin and receive a personalized skincare routine with product
              recommendations tailored to your unique needs.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <Button asChild className="bg-teal-600 hover:bg-teal-700 text-white px-6 py-6 rounded-md">
                <Link href="/routine-generator">Take Skin Quiz</Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className="border-teal-600 text-teal-600 hover:bg-teal-50 px-6 py-6 rounded-md"
              >
                <Link href="/routine-generator">Create Routine →</Link>
              </Button>
            </div>
            <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 mt-8 max-w-md">
              <p className="text-sm flex items-center gap-2" style={{ color: "#0b2b26" }}>
                <span className="flex gap-1">
                  {Array(5)
                    .fill(0)
                    .map((_, i) => (
                      <span key={i} className="h-3 w-3 rounded-full bg-teal-200"></span>
                    ))}
                </span>
                Trusted by <span className="text-teal-600 font-semibold">5,000+</span> skincare enthusiasts worldwide
              </p>
              <div className="flex items-center gap-2 mt-2">
                <div className="flex">
                  {Array(5)
                    .fill(0)
                    .map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    ))}
                </div>
                <span className="text-sm font-medium" style={{ color: "#0b2b26" }}>
                  4.8/5 rating
                </span>
                <span className="text-sm" style={{ color: "#0b2b26" }}>
                  •
                </span>
                <span className="text-sm" style={{ color: "#0b2b26" }}>
                  AI-powered recommendations
                </span>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white rounded-2xl shadow-md h-64"></div>
            <div className="bg-white rounded-2xl shadow-md h-64 mt-12"></div>
            <div className="bg-white rounded-2xl shadow-md h-64"></div>
            <div className="bg-white rounded-2xl shadow-md h-64 mt-12"></div>
          </div>
        </div>
      </main>
    </div>
  )
}
