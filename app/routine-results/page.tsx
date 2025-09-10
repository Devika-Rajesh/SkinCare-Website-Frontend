"use client"

import { useEffect, useState } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import { SiteHeader } from "@/components/site-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { getLatestRoutineResult, getRoutineResultById } from "@/lib/quiz-data"
import { useAuth } from "@/contexts/auth-context"

// Define the types we need for this component
type RoutineProduct = {
  id: string
  name: string
  description: string
  type: string
  price: number
  imageUrl: string
}

type RoutineStep = {
  step: number
  type: string
  product: RoutineProduct
  instructions: string
}

type RoutineResults = {
  id: string
  timestamp: number
  skinType: string
  concerns: string[]
  goals: string[]
  routine: RoutineStep[]
  preferredStepCount: number
  routinePreference: "morning" | "evening" | "both"
}

export default function RoutineResultsPage() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const routineId = searchParams.get("id")
  const { user } = useAuth()

  const [routineData, setRoutineData] = useState<RoutineResults | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // This function will run only once when the component mounts
    const loadRoutineData = () => {
      try {
        // Try to get the routine by ID if provided
        if (routineId) {
          const result = getRoutineResultById(routineId)
          if (result) {
            setRoutineData(result)
            setLoading(false)
            return
          }
        }

        // If no ID or no result found, try to get the latest result
        const latestResult = getLatestRoutineResult()
        if (latestResult) {
          setRoutineData(latestResult)
          setLoading(false)
          return
        }

        // If no results found, create example data
        setRoutineData(getExampleRoutineData())
        setLoading(false)
      } catch (error) {
        console.error("Error loading routine data:", error)
        // Fallback to example data
        setRoutineData(getExampleRoutineData())
        setLoading(false)
      }
    }

    loadRoutineData()
  }, [routineId])

  // Example routine data for when no data is available
  const getExampleRoutineData = (): RoutineResults => {
    return {
      id: "example-routine",
      timestamp: Date.now(),
      skinType: "combination",
      concerns: ["hydration", "anti-aging"],
      goals: ["clear-skin", "protection"],
      preferredStepCount: 5,
      routinePreference: "both",
      routine: [
        {
          step: 1,
          type: "cleanser",
          product: {
            id: "cleanser-1",
            name: "Gentle Foaming Cleanser",
            description: "A gentle cleanser that removes impurities without stripping your skin.",
            type: "cleanser",
            price: 45.99,
            imageUrl: "https://www.lookfantastic.com/cerave-hydrating-cleanser-236ml/11798700.html",
          },
          instructions: "Apply to damp skin, massage gently, and rinse thoroughly with lukewarm water.",
        },
        {
          step: 2,
          type: "toner",
          product: {
            id: "toner-1",
            name: "Hydrating Toner",
            description: "A gentle, hydrating toner that balances skin's pH and prepares it for the next steps.",
            type: "toner",
            price: 42.5,
            imageUrl: "https://www.lookfantastic.com/holika-holika-aloe-soothing-essence-98-toner/12061936.html",
          },
          instructions: "Apply to clean skin with a cotton pad or pat directly onto skin with hands.",
        },
        {
          step: 3,
          type: "serum",
          product: {
            id: "serum-1",
            name: "Vitamin C Brightening Serum",
            description: "A powerful serum to brighten skin and fade dark spots.",
            type: "serum",
            price: 95.0,
            imageUrl: "https://www.lookfantastic.com/sukin-super-greens-recovery-serum-30ml/11142350.html",
          },
          instructions: "Apply a few drops to clean skin and gently pat in until absorbed.",
        },
        {
          step: 4,
          type: "moisturizer",
          product: {
            id: "moisturizer-1",
            name: "Hydrating Daily Moisturizer",
            description: "A lightweight moisturizer for everyday hydration.",
            type: "moisturizer",
            price: 65.0,
            imageUrl: "https://www.lookfantastic.com/cerave-facial-moisturising-lotion-spf-25-52ml/11798689.html",
          },
          instructions: "Apply a small amount to face and neck, gently massaging until absorbed.",
        },
        {
          step: 5,
          type: "sunscreen",
          product: {
            id: "sunscreen-1",
            name: "Daily Defense SPF 50",
            description: "A lightweight sunscreen for daily protection.",
            type: "sunscreen",
            price: 75.0,
            imageUrl: "https://www.lookfantastic.com/weleda-skin-food-30ml/10540679.html",
          },
          instructions: "Apply generously to face and neck as the final step of your morning routine.",
        },
      ],
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen" style={{ backgroundColor: "#daf1de" }}>
        <SiteHeader />
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-lg" style={{ color: "#0b2b26" }}>
              Loading your personalized routine...
            </p>
          </div>
        </div>
      </div>
    )
  }

  // Safety check - if routineData is still null after loading
  if (!routineData) {
    return (
      <div className="min-h-screen" style={{ backgroundColor: "#daf1de" }}>
        <SiteHeader />
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: "#0b2b26" }}>
              No Routine Found
            </h1>
            <p className="text-lg max-w-2xl mx-auto mb-8" style={{ color: "#0b2b26" }}>
              We couldn't find a skincare routine for you. Please take the quiz to get personalized recommendations.
            </p>
            <Button asChild className="bg-[#0B2B26] hover:bg-[#0a2520]">
              <Link href="/routine-generator">Take Skin Quiz</Link>
            </Button>
          </div>
        </div>
      </div>
    )
  }

  // Determine which routines to show based on user preference
  const showMorningRoutine = routineData.routinePreference === "morning" || routineData.routinePreference === "both"
  const showEveningRoutine = routineData.routinePreference === "evening" || routineData.routinePreference === "both"

  // Filter routine steps for morning and evening
  const morningSteps = routineData.routine.filter(
    (step) => routineData.routinePreference === "morning" || routineData.routinePreference === "both",
  )

  const eveningSteps = routineData.routine.filter((step) => {
    // Include all steps except sunscreen for evening routine
    return (
      (routineData.routinePreference === "evening" || routineData.routinePreference === "both") &&
      step.type !== "sunscreen"
    )
  })

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#daf1de" }}>
      <SiteHeader />

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: "#0b2b26" }}>
              Your Personalized Skincare Routine
            </h1>
            <p className="text-lg max-w-2xl mx-auto mb-4" style={{ color: "#0b2b26" }}>
              Based on your {routineData.skinType} skin type and concerns, we've created a customized{" "}
              {routineData.preferredStepCount}-step routine for you.
            </p>
            {routineData.concerns && routineData.concerns.length > 0 && (
              <div className="flex flex-wrap gap-2 justify-center mb-8">
                {routineData.concerns.map((concern) => (
                  <span key={concern} className="bg-teal-100 text-teal-800 px-3 py-1 rounded-full text-sm">
                    {concern}
                  </span>
                ))}
              </div>
            )}
          </div>

          {showMorningRoutine && (
            <div className="mb-8">
              <h2 className="text-2xl font-bold mb-4" style={{ color: "#0b2b26" }}>
                Morning Routine
              </h2>
              <div className="space-y-4">
                {morningSteps.map((step, index) => (
                  <Card key={`morning-${step.step}`} className="border-teal-100">
                    <CardHeader className="pb-2">
                      <CardTitle className="flex items-center">
                        <span className="bg-[#0B2B26] text-white w-8 h-8 rounded-full flex items-center justify-center mr-3">
                          {index + 1}
                        </span>
                        {step.product.name}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="flex flex-col md:flex-row gap-4">
                        <div className="md:w-1/4">
                          <img
                            src={
                              step.product.imageUrl ||
                              `/placeholder.svg?height=200&width=200&text=${encodeURIComponent(step.type) || "/placeholder.svg"}`
                            }
                            alt={step.product.name}
                            className="rounded-lg border border-teal-100 w-full h-auto"
                          />
                        </div>
                        <div className="md:w-3/4">
                          <p className="mb-2" style={{ color: "#0b2b26" }}>
                            {step.instructions}
                          </p>
                          <p className="font-medium text-teal-700 mb-1">{step.product.description}</p>
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-teal-700">AED {step.product.price.toFixed(2)}</span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {showEveningRoutine && (
            <div className="mb-8">
              <h2 className="text-2xl font-bold mb-4" style={{ color: "#0b2b26" }}>
                Evening Routine
              </h2>
              <div className="space-y-4">
                {eveningSteps.map((step, index) => (
                  <Card key={`evening-${step.step}`} className="border-teal-100">
                    <CardHeader className="pb-2">
                      <CardTitle className="flex items-center">
                        <span className="bg-[#0B2B26] text-white w-8 h-8 rounded-full flex items-center justify-center mr-3">
                          {index + 1}
                        </span>
                        {step.product.name}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="flex flex-col md:flex-row gap-4">
                        <div className="md:w-1/4">
                          <img
                            src={
                              step.product.imageUrl ||
                              `/placeholder.svg?height=200&width=200&text=${encodeURIComponent(step.type) || "/placeholder.svg"}`
                            }
                            alt={step.product.name}
                            className="rounded-lg border border-teal-100 w-full h-auto"
                          />
                        </div>
                        <div className="md:w-3/4">
                          <p className="mb-2" style={{ color: "#0b2b26" }}>
                            {step.instructions}
                          </p>
                          <p className="font-medium text-teal-700 mb-1">{step.product.description}</p>
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-teal-700">AED {step.product.price.toFixed(2)}</span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          <div className="flex justify-center gap-4 mt-12">
            <Button
              onClick={() => router.push("/feedback?routineId=default")}
              className="bg-[#0B2B26] hover:bg-[#0a2520]"
            >
              Leave Feedback
            </Button>
            <Button asChild variant="outline" className="border-[#0B2B26] text-[#0B2B26] hover:bg-[#e6f0ee]">
              <Link href="/routine-generator">Retake Quiz</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
