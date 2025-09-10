"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Star } from "lucide-react"
import { useRouter } from "next/navigation"

type FeedbackFormProps = {
  routineId: string
}

export function FeedbackForm({ routineId }: FeedbackFormProps) {
  const [rating, setRating] = useState<number>(0)
  const [comment, setComment] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // In a real app, this would send the feedback to an API
    // For demo purposes, we'll simulate a successful submission
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // Save feedback to localStorage for demo purposes
    const feedback = {
      routineId,
      rating,
      comment,
      date: new Date().toISOString(),
    }

    const existingFeedback = JSON.parse(localStorage.getItem("skinSageFeedback") || "[]")
    localStorage.setItem("skinSageFeedback", JSON.stringify([...existingFeedback, feedback]))

    setIsSubmitting(false)
    setIsSubmitted(true)
  }

  if (isSubmitted) {
    return (
      <Card className="w-full max-w-2xl mx-auto">
        <CardContent className="pt-6 text-center">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
              <Star className="h-8 w-8 text-green-600 fill-green-600" />
            </div>
          </div>
          <h3 className="text-xl font-bold mb-2" style={{ color: "#0b2b26" }}>
            Thank You for Your Feedback!
          </h3>
          <p className="mb-6" style={{ color: "#0b2b26" }}>
            Your feedback helps us improve our recommendations.
          </p>
          <Button onClick={() => router.push("/account")} className="bg-[#0B2B26] hover:bg-[#0a2520]">
            Go to My Account
          </Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle style={{ color: "#0b2b26" }}>Rate Your Skincare Recommendations</CardTitle>
        <CardDescription>Let us know how well our recommendations worked for you</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-3">
            <Label style={{ color: "#0b2b26" }}>How would you rate your recommended routine?</Label>
            <div className="flex gap-2 items-center">
              {[1, 2, 3, 4, 5].map((value) => (
                <button key={value} type="button" onClick={() => setRating(value)} className="p-1 focus:outline-none">
                  <Star
                    className={`h-8 w-8 ${
                      rating >= value ? "text-yellow-400 fill-yellow-400" : "text-gray-300 fill-gray-300"
                    }`}
                  />
                </button>
              ))}
              <span className="ml-2 text-sm" style={{ color: "#0b2b26" }}>
                {rating > 0 ? `${rating} star${rating > 1 ? "s" : ""}` : "Select a rating"}
              </span>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="comment" style={{ color: "#0b2b26" }}>
              Your Feedback
            </Label>
            <Textarea
              id="comment"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Tell us what you liked or how we can improve our recommendations..."
              className="min-h-[120px]"
              style={{ color: "#0b2b26" }}
            />
          </div>

          <Button type="submit" className="bg-[#0B2B26] hover:bg-[#0a2520]" disabled={isSubmitting || rating === 0}>
            {isSubmitting ? "Submitting..." : "Submit Feedback"}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
