"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { SiteHeader } from "@/components/site-header"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useAuth } from "@/contexts/auth-context"
import Link from "next/link"
import { Star } from "lucide-react"

export default function AccountPage() {
  const { user, logout, isLoading } = useAuth()
  const router = useRouter()
  const [feedbackHistory, setFeedbackHistory] = useState<any[]>([])

  useEffect(() => {
    // Redirect if not logged in
    if (!isLoading && !user) {
      router.push("/login")
    }

    // Load feedback history
    if (user) {
      const storedFeedback = JSON.parse(localStorage.getItem("skinSageFeedback") || "[]")
      setFeedbackHistory(storedFeedback)
    }
  }, [user, isLoading, router])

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
    return null // Will redirect in useEffect
  }

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#daf1de" }}>
      <SiteHeader />

      <div className="container mx-auto py-12">
        <div className="max-w-4xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-bold" style={{ color: "#0b2b26" }}>
              My Account
            </h1>
            <Button
              variant="outline"
              onClick={() => {
                logout()
                router.push("/")
              }}
              className="border-[#0B2B26] text-[#0B2B26]"
            >
              Sign Out
            </Button>
          </div>

          <Card className="mb-8">
            <CardHeader>
              <CardTitle style={{ color: "#0b2b26" }}>Account Information</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                  <span className="font-medium" style={{ color: "#0b2b26" }}>
                    Name:
                  </span>
                  <span style={{ color: "#0b2b26" }}>{user.name}</span>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                  <span className="font-medium" style={{ color: "#0b2b26" }}>
                    Email:
                  </span>
                  <span style={{ color: "#0b2b26" }}>{user.email}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Tabs defaultValue="routines">
            <TabsList className="mb-6">
              <TabsTrigger value="routines">My Routines</TabsTrigger>
              <TabsTrigger value="feedback">My Feedback</TabsTrigger>
            </TabsList>

            <TabsContent value="routines">
              <Card>
                <CardHeader>
                  <CardTitle style={{ color: "#0b2b26" }}>My Skincare Routines</CardTitle>
                  <CardDescription>View and manage your personalized skincare routines</CardDescription>
                </CardHeader>
                <CardContent>
                  {localStorage.getItem("skinQuizResults") ? (
                    <div className="space-y-4">
                      <div className="flex justify-between items-center p-4 border rounded-lg">
                        <div>
                          <h3 className="font-medium" style={{ color: "#0b2b26" }}>
                            My Personalized Routine
                          </h3>
                          <p className="text-sm text-gray-500">Created: {new Date().toLocaleDateString()}</p>
                        </div>
                        <Button asChild className="bg-[#0B2B26] hover:bg-[#0a2520]">
                          <Link href="/routine-results">View Routine</Link>
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <p className="mb-4" style={{ color: "#0b2b26" }}>
                        You haven't created any skincare routines yet.
                      </p>
                      <Button asChild className="bg-[#0B2B26] hover:bg-[#0a2520]">
                        <Link href="/routine-generator">Create Your Routine</Link>
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="feedback">
              <Card>
                <CardHeader>
                  <CardTitle style={{ color: "#0b2b26" }}>My Feedback</CardTitle>
                  <CardDescription>Your feedback on recommended routines</CardDescription>
                </CardHeader>
                <CardContent>
                  {feedbackHistory.length > 0 ? (
                    <div className="space-y-4">
                      {feedbackHistory.map((feedback, index) => (
                        <div key={index} className="p-4 border rounded-lg">
                          <div className="flex items-center mb-2">
                            <div className="flex mr-2">
                              {[1, 2, 3, 4, 5].map((value) => (
                                <Star
                                  key={value}
                                  className={`h-4 w-4 ${
                                    feedback.rating >= value
                                      ? "text-yellow-400 fill-yellow-400"
                                      : "text-gray-300 fill-gray-300"
                                  }`}
                                />
                              ))}
                            </div>
                            <span className="text-sm text-gray-500">
                              {new Date(feedback.date).toLocaleDateString()}
                            </span>
                          </div>
                          <p style={{ color: "#0b2b26" }}>{feedback.comment}</p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <p style={{ color: "#0b2b26" }}>You haven't provided any feedback yet.</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
}
