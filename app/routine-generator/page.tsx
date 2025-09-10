import type { Metadata } from "next"
import SkinQuizForm from "@/components/skin-quiz-form"
import { SiteHeader } from "@/components/site-header"

export const metadata: Metadata = {
  title: "Skin Routine Generator | SkinSage",
  description: "Generate a personalized skincare routine based on your skin type, concerns, and goals.",
}

export default function RoutineGeneratorPage() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: "#daf1de" }}>
      <SiteHeader />

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: "#0b2b26" }}>
              Create Your Personalized Skincare Routine
            </h1>
            <p className="text-lg max-w-2xl mx-auto" style={{ color: "#0b2b26" }}>
              Answer a few questions about your skin and we'll generate a customized routine with product
              recommendations tailored to your unique needs.
            </p>
          </div>

          <SkinQuizForm />
        </div>
      </div>
    </div>
  )
}
