"use client"

import { useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { SiteHeader } from "@/components/site-header"
import { FeedbackForm } from "@/components/feedback-form"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/contexts/auth-context"
import Link from "next/link"

export default function FeedbackPage() {
  const { user, isLoading } = useAuth()
  const router = useRouter()
  const searchParams = useSearchParams()
  const routineId = searchParams.get("routineId") || "default"

  useEffect(() => {
    // If user is not logged in and we're done loading, redirect to login
    if (!isLoading && !user) {
      router.push(`/login?redirect=/feedback?routineId=${routineId}`)
    }
  }, [user, isLoading, router, routineId])

  if (isLoading) {
    return (
      <div className="min-h-screen" style={{ backgroundColor: "#daf1de" }}>
        <SiteHeader />
        <div className="container mx-auto py-12">
          <p className="text-center" style={{ color: "#0b2b26" }}>
            Loading...
          </p>
        </div>
      </div>
    )
  }

  if (!user) {
    return (
      <div className="min-h-screen" style={{ backgroundColor: "#daf1de" }}>
        <SiteHeader />
        <div className="container mx-auto py-12">
          <Card className="max-w-md mx-auto">
            <CardHeader>
              <CardTitle style={{ color: "#0b2b26" }}>Login Required</CardTitle>
              <CardDescription>You need to be logged in to leave feedback</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col items-center">
              <p className="mb-4 text-center" style={{ color: "#0b2b26" }}>
                Please log in or create an account to share your feedback on your skincare recommendations.
              </p>
              <div className="flex gap-4">
                <Button asChild className="bg-[#0B2B26] hover:bg-[#0a2520]">
                  <Link href={`/login?redirect=/feedback?routineId=${routineId}`}>Login</Link>
                </Button>
                <Button asChild variant="outline" className="border-[#0B2B26] text-[#0B2B26]">
                  <Link href={`/signup?redirect=/feedback?routineId=${routineId}`}>Sign Up</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#daf1de" }}>
      <SiteHeader />

      <div className="container mx-auto py-12">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-3xl font-bold mb-8 text-center" style={{ color: "#0b2b26" }}>
            Rate Your Skincare Recommendations
          </h1>

          <FeedbackForm routineId={routineId} />
        </div>
      </div>
    </div>
  )
}
