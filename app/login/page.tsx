import { SiteHeader } from "@/components/site-header"
import { LoginForm } from "@/components/auth/login-form"

export default function LoginPage() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: "#daf1de" }}>
      <SiteHeader />

      <div className="container mx-auto py-12">
        <div className="max-w-md mx-auto">
          <h1 className="text-3xl font-bold mb-8 text-center" style={{ color: "#0b2b26" }}>
            Login to SkinSage
          </h1>

          <LoginForm />
        </div>
      </div>
    </div>
  )
}
