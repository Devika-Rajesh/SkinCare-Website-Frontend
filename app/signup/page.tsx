import { SiteHeader } from "@/components/site-header"
import { SignupForm } from "@/components/auth/signup-form"

export default function SignupPage() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: "#daf1de" }}>
      <SiteHeader />

      <div className="container mx-auto py-12">
        <div className="max-w-md mx-auto">
          <h1 className="text-3xl font-bold mb-8 text-center" style={{ color: "#0b2b26" }}>
            Create a SkinSage Account
          </h1>

          <SignupForm />
        </div>
      </div>
    </div>
  )
}
