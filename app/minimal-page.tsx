import Link from "next/link"
import { MinimalHeader } from "@/components/minimal-header"

export default function Home() {
  return (
    <div style={{ backgroundColor: "#daf1de", minHeight: "100vh" }}>
      <MinimalHeader />

      <main className="container mx-auto py-12">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl font-bold mb-6" style={{ color: "#0b2b26" }}>
            Personalized Skincare Routines
          </h1>
          <p className="text-lg mb-8" style={{ color: "#0b2b26" }}>
            Answer a few questions about your skin and receive a personalized skincare routine with product
            recommendations tailored to your unique needs.
          </p>
          <div className="flex gap-4">
            <Link href="/routine-generator" className="px-6 py-3 bg-teal-600 text-white rounded-md hover:bg-teal-700">
              Take Skin Quiz
            </Link>
            <Link
              href="/routine-generator"
              className="px-6 py-3 border border-teal-600 text-teal-600 rounded-md hover:bg-teal-50"
            >
              Create Routine →
            </Link>
          </div>
        </div>
      </main>
    </div>
  )
}
