"use client"

import type React from "react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Progress } from "@/components/ui/progress"
import { Slider } from "@/components/ui/slider"
import { ChevronLeft, ChevronRight, CheckCircle2 } from "lucide-react"
import { type SkinQuizData, defaultQuizData, saveQuizData, generateRoutine, saveRoutineResults } from "@/lib/quiz-data"

type QuizStep = {
  id: string
  title: string
  description: string
}

const quizSteps: QuizStep[] = [
  {
    id: "skin-type",
    title: "What's your skin type?",
    description: "Select the option that best describes your skin most of the time.",
  },
  {
    id: "skin-concerns",
    title: "What are your main skin concerns?",
    description: "Select all that apply to you.",
  },
  {
    id: "skin-goals",
    title: "What are your skincare goals?",
    description: "Select all that apply to you.",
  },
  {
    id: "routine-preferences",
    title: "Routine Preferences",
    description: "Tell us about your preferred routine.",
  },
  {
    id: "current-routine",
    title: "Tell us about your current routine",
    description: "What products are you currently using?",
  },
  {
    id: "additional-info",
    title: "Additional Information",
    description: "Help us create the perfect routine for you.",
  },
]

export default function SkinQuizForm() {
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState(0)
  const [formData, setFormData] = useState<SkinQuizData>({
    ...defaultQuizData,
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isComplete, setIsComplete] = useState(false)
  const [completedSteps, setCompletedSteps] = useState<number[]>([])

  const handleSkinTypeChange = (value: string) => {
    setFormData({ ...formData, skinType: value })
    if (!completedSteps.includes(0)) {
      setCompletedSteps([...completedSteps, 0])
    }
  }

  const handleConcernToggle = (value: string) => {
    const newConcerns = formData.skinConcerns.includes(value)
      ? formData.skinConcerns.filter((item) => item !== value)
      : [...formData.skinConcerns, value]

    setFormData({
      ...formData,
      skinConcerns: newConcerns,
    })

    if (newConcerns.length > 0 && !completedSteps.includes(1)) {
      setCompletedSteps([...completedSteps, 1])
    }
  }

  const handleGoalToggle = (value: string) => {
    const newGoals = formData.skinGoals.includes(value)
      ? formData.skinGoals.filter((item) => item !== value)
      : [...formData.skinGoals, value]

    setFormData({
      ...formData,
      skinGoals: newGoals,
    })

    if (newGoals.length > 0 && !completedSteps.includes(2)) {
      setCompletedSteps([...completedSteps, 2])
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })

    // Mark step as completed if user enters information
    if ((name === "currentRoutine" || name === "age") && value.trim() !== "" && !completedSteps.includes(4)) {
      setCompletedSteps([...completedSteps, 4])
    }

    if (name === "additionalInfo" && value.trim() !== "" && !completedSteps.includes(5)) {
      setCompletedSteps([...completedSteps, 5])
    }
  }

  const handleBudgetChange = (value: string) => {
    setFormData({ ...formData, budget: value })
    if (!completedSteps.includes(5)) {
      setCompletedSteps([...completedSteps, 5])
    }
  }

  const handleRoutinePreferenceChange = (value: "morning" | "evening" | "both") => {
    setFormData({ ...formData, routinePreference: value })
    if (!completedSteps.includes(3)) {
      setCompletedSteps([...completedSteps, 3])
    }
  }

  const handleStepCountChange = (value: number[]) => {
    setFormData({ ...formData, preferredStepCount: value[0] })
    if (!completedSteps.includes(3)) {
      setCompletedSteps([...completedSteps, 3])
    }
  }

  const nextStep = () => {
    if (currentStep < quizSteps.length - 1) {
      // Add current step to completed steps if not already included
      if (!completedSteps.includes(currentStep)) {
        setCompletedSteps([...completedSteps, currentStep])
      }
      setCurrentStep(currentStep + 1)
    } else {
      handleSubmit()
    }
  }

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleSubmit = () => {
    setIsSubmitting(true)

    try {
      // Save the quiz data
      saveQuizData(formData)

      // Generate a routine based on the user's input
      const generatedRoutine = generateRoutine(formData)

      // Save the routine results
      saveRoutineResults({
        skinType: formData.skinType,
        concerns: formData.skinConcerns,
        goals: formData.skinGoals,
        routine: generatedRoutine,
        preferredStepCount: formData.preferredStepCount,
        routinePreference: formData.routinePreference,
      })

      setIsSubmitting(false)
      setIsComplete(true)
    } catch (error) {
      console.error("Error saving quiz results:", error)
      setIsSubmitting(false)
    }
  }

  const viewRoutine = () => {
    // Navigate to the results page
    router.push(`/routine-results?skinType=${formData.skinType}`)
  }

  const progressPercentage = completedSteps.length > 0 ? (completedSteps.length / quizSteps.length) * 100 : 0

  if (isComplete) {
    return (
      <Card className="border-teal-200 shadow-lg">
        <CardContent className="p-8 text-center">
          <div className="flex justify-center mb-6">
            <CheckCircle2 className="h-16 w-16 text-green-500" />
          </div>
          <h2 className="text-2xl font-bold mb-4" style={{ color: "#0b2b26" }}>
            Your Personalized Routine is Ready!
          </h2>
          <p className="mb-6" style={{ color: "#0b2b26" }}>
            We've created a customized {formData.preferredStepCount}-step skincare routine based on your preferences
            just for you.
          </p>
          <Button
            onClick={viewRoutine}
            className="bg-[#0B2B26] hover:bg-[#0a2520] text-white px-6 py-6 rounded-md w-full md:w-auto"
          >
            View Your Routine
          </Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="border-teal-200 shadow-lg">
      <CardContent className="p-6 md:p-8">
        <div className="mb-6">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium" style={{ color: "#0b2b26" }}>
              Step {currentStep + 1} of {quizSteps.length}
            </span>
            <span className="text-sm font-medium text-teal-600">{Math.round(progressPercentage)}% Complete</span>
          </div>
          <Progress value={progressPercentage} className="h-2 bg-teal-100" indicatorClassName="bg-[#0B2B26]" />
        </div>

        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-2" style={{ color: "#0b2b26" }}>
            {quizSteps[currentStep].title}
          </h2>
          <p style={{ color: "#0b2b26" }}>{quizSteps[currentStep].description}</p>
        </div>

        <div className="mb-8">
          {currentStep === 0 && (
            <div className="grid gap-4">
              {[
                { value: "dry", label: "Dry", description: "Feels tight, flaky, or rough" },
                { value: "oily", label: "Oily", description: "Shiny, especially in T-zone, prone to breakouts" },
                { value: "combination", label: "Combination", description: "Oily T-zone, dry cheeks" },
                { value: "normal", label: "Normal", description: "Balanced, not too oily or dry" },
                { value: "sensitive", label: "Sensitive", description: "Easily irritated, redness, stinging" },
              ].map((type) => (
                <label
                  key={type.value}
                  className={`block border rounded-lg p-4 hover:bg-green-50 transition-colors cursor-pointer ${
                    formData.skinType === type.value ? "bg-green-50 border-green-500" : ""
                  }`}
                >
                  <div className="flex items-center">
                    <input
                      type="radio"
                      name="skinType"
                      value={type.value}
                      checked={formData.skinType === type.value}
                      onChange={() => handleSkinTypeChange(type.value)}
                      className="mr-2 h-4 w-4 text-green-600"
                    />
                    <div className="flex-1">
                      <div className="font-medium" style={{ color: "#0b2b26" }}>
                        {type.label}
                      </div>
                      <div className="text-sm" style={{ color: "#0b2b26" }}>
                        {type.description}
                      </div>
                    </div>
                  </div>
                </label>
              ))}
            </div>
          )}

          {currentStep === 1 && (
            <div className="grid gap-4">
              {[
                { id: "acne", label: "Acne & Breakouts" },
                { id: "aging", label: "Fine Lines & Wrinkles" },
                { id: "dark-spots", label: "Dark Spots & Hyperpigmentation" },
                { id: "dullness", label: "Dullness & Uneven Tone" },
                { id: "dryness", label: "Dryness & Flakiness" },
                { id: "redness", label: "Redness & Irritation" },
                { id: "large-pores", label: "Large Pores" },
                { id: "oiliness", label: "Excess Oil" },
                { id: "texture", label: "Rough Texture" },
              ].map((concern) => (
                <label
                  key={concern.id}
                  className={`block border rounded-lg p-4 hover:bg-green-50 transition-colors cursor-pointer ${
                    formData.skinConcerns.includes(concern.id) ? "bg-green-50 border-green-500" : ""
                  }`}
                >
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      name={concern.id}
                      checked={formData.skinConcerns.includes(concern.id)}
                      onChange={() => handleConcernToggle(concern.id)}
                      className="mr-2 h-4 w-4 text-green-600"
                    />
                    <div className="flex-1" style={{ color: "#0b2b26" }}>
                      {concern.label}
                    </div>
                  </div>
                </label>
              ))}
            </div>
          )}

          {currentStep === 2 && (
            <div className="grid gap-4">
              {[
                { id: "clear-skin", label: "Clear, Blemish-Free Skin" },
                { id: "hydration", label: "Deep Hydration" },
                { id: "anti-aging", label: "Anti-Aging & Wrinkle Prevention" },
                { id: "brightening", label: "Brightening & Even Tone" },
                { id: "pore-minimizing", label: "Pore Minimizing" },
                { id: "oil-control", label: "Oil Control" },
                { id: "soothing", label: "Soothing & Calming" },
                { id: "protection", label: "Sun & Environmental Protection" },
              ].map((goal) => (
                <label
                  key={goal.id}
                  className={`block border rounded-lg p-4 hover:bg-green-50 transition-colors cursor-pointer ${
                    formData.skinGoals.includes(goal.id) ? "bg-green-50 border-green-500" : ""
                  }`}
                >
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      name={goal.id}
                      checked={formData.skinGoals.includes(goal.id)}
                      onChange={() => handleGoalToggle(goal.id)}
                      className="mr-2 h-4 w-4 text-green-600"
                    />
                    <div className="flex-1" style={{ color: "#0b2b26" }}>
                      {goal.label}
                    </div>
                  </div>
                </label>
              ))}
            </div>
          )}

          {currentStep === 3 && (
            <div className="space-y-6">
              <div className="space-y-3">
                <Label style={{ color: "#0b2b26" }}>When do you prefer to do your skincare routine?</Label>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {[
                    { value: "morning", label: "Morning Routine" },
                    { value: "evening", label: "Evening Routine" },
                    { value: "both", label: "Both Morning & Evening" },
                  ].map((preference) => (
                    <label
                      key={preference.value}
                      className={`block border rounded-lg p-4 hover:bg-green-50 transition-colors cursor-pointer ${
                        formData.routinePreference === preference.value ? "bg-green-50 border-green-500" : ""
                      }`}
                    >
                      <div className="flex items-center">
                        <input
                          type="radio"
                          name="routinePreference"
                          value={preference.value}
                          checked={formData.routinePreference === preference.value}
                          onChange={() =>
                            handleRoutinePreferenceChange(preference.value as "morning" | "evening" | "both")
                          }
                          className="mr-2 h-4 w-4 text-green-600"
                        />
                        <div className="flex-1" style={{ color: "#0b2b26" }}>
                          {preference.label}
                        </div>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <Label style={{ color: "#0b2b26" }}>How many steps do you prefer in your routine?</Label>
                    <span className="font-medium text-teal-700">{formData.preferredStepCount} steps</span>
                  </div>
                  <Slider
                    defaultValue={[formData.preferredStepCount]}
                    min={3}
                    max={8}
                    step={1}
                    onValueChange={handleStepCountChange}
                    className="py-4"
                  />
                  <div className="flex justify-between text-sm text-teal-700">
                    <span>Minimalist (3)</span>
                    <span>Comprehensive (8)</span>
                  </div>
                </div>
                <div className="bg-teal-50 p-4 rounded-lg mt-4">
                  <p className="text-sm" style={{ color: "#0b2b26" }}>
                    {formData.preferredStepCount <= 4
                      ? "A minimalist routine focuses on the essentials: cleansing, moisturizing, and sun protection."
                      : formData.preferredStepCount <= 7
                        ? "A balanced routine includes targeted treatments along with the essentials."
                        : "A comprehensive routine includes multiple targeted treatments and additional steps for maximum results."}
                  </p>
                </div>
              </div>
            </div>
          )}

          {currentStep === 4 && (
            <div className="space-y-4">
              <Textarea
                name="currentRoutine"
                value={formData.currentRoutine}
                onChange={handleInputChange}
                placeholder="List the products you currently use in your morning and evening routines..."
                className="min-h-[150px]"
                style={{ color: "#0b2b26" }}
              />
              <div className="space-y-2">
                <Label htmlFor="age" style={{ color: "#0b2b26" }}>
                  Your Age (Optional)
                </Label>
                <Input
                  id="age"
                  name="age"
                  value={formData.age}
                  onChange={handleInputChange}
                  placeholder="e.g., 25"
                  style={{ color: "#0b2b26" }}
                />
              </div>
            </div>
          )}

          {currentStep === 5 && (
            <div className="space-y-6">
              <div className="space-y-3">
                <Label style={{ color: "#0b2b26" }}>Your Budget Preference</Label>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {[
                    { value: "budget", label: "Budget-Friendly", description: "Less than 60 AED" },
                    { value: "medium", label: "Mid-Range", description: "60 - 180 AED" },
                    { value: "premium", label: "Premium", description: "More than 180 AED" },
                  ].map((budget) => (
                    <label
                      key={budget.value}
                      className={`block border rounded-lg p-4 hover:bg-green-50 transition-colors cursor-pointer ${
                        formData.budget === budget.value ? "bg-green-50 border-green-500" : ""
                      }`}
                    >
                      <div className="flex items-center">
                        <input
                          type="radio"
                          name="budget"
                          value={budget.value}
                          checked={formData.budget === budget.value}
                          onChange={() => handleBudgetChange(budget.value)}
                          className="mr-2 h-4 w-4 text-green-600"
                        />
                        <div className="flex-1">
                          <div className="font-medium" style={{ color: "#0b2b26" }}>
                            {budget.label}
                          </div>
                          <div className="text-sm text-teal-700">{budget.description}</div>
                        </div>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="additionalInfo" style={{ color: "#0b2b26" }}>
                  Anything else we should know?
                </Label>
                <Textarea
                  id="additionalInfo"
                  name="additionalInfo"
                  value={formData.additionalInfo}
                  onChange={handleInputChange}
                  placeholder="Any other information that might help us create your perfect routine..."
                  className="min-h-[100px]"
                  style={{ color: "#0b2b26" }}
                />
              </div>
            </div>
          )}
        </div>

        <div className="flex justify-between">
          <Button
            type="button"
            variant="outline"
            onClick={prevStep}
            disabled={currentStep === 0}
            className="flex items-center gap-1"
          >
            <ChevronLeft className="h-4 w-4" /> Back
          </Button>
          <Button
            type="button"
            onClick={nextStep}
            disabled={
              (currentStep === 0 && !formData.skinType) ||
              (currentStep === 1 && formData.skinConcerns.length === 0) ||
              (currentStep === 2 && formData.skinGoals.length === 0) ||
              isSubmitting
            }
            className="bg-[#0B2B26] hover:bg-[#0a2520] text-white flex items-center gap-1"
          >
            {isSubmitting ? (
              "Processing..."
            ) : currentStep === quizSteps.length - 1 ? (
              "Generate My Routine"
            ) : (
              <>
                Next <ChevronRight className="h-4 w-4" />
              </>
            )}
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
