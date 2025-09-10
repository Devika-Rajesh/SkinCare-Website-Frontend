import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { AuthProvider } from "@/contexts/auth-context"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "SkinSage - Personalized Skincare Routines",
  description: "Get personalized skincare routines and product recommendations tailored to your unique needs.",
  generator: "v0.dev",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={inter.className} style={{ backgroundColor: "#daf1de", color: "#0b2b26" }}>
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  )
}
