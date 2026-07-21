import Link from 'next/link'
import { AuthCard } from '@/components/auth-card'
import { SignupForm } from '@/components/signup-form'

export default function SignupPage() {
  return (
    <AuthCard
      title="Create your account"
      subtitle="Start building with zero vendor lock-in"
      footer={
        <>
          Already have an account?{' '}
          <Link
            href="/login"
            className="font-medium text-primary hover:underline"
          >
            Log in
          </Link>
        </>
      }
    >
      <SignupForm />
    </AuthCard>
  )
}
