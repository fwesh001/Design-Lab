import Link from 'next/link';
import { SignInForm } from '@/components/auth/SignInForm';

export default function SignInPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-neutral-50 px-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="text-2xl font-bold text-neutral-900">
            Design Lab
          </Link>
        </div>

        {/* Card */}
        <div className="bg-white rounded-2xl shadow-sm border border-neutral-200 p-8">
          <SignInForm />
        </div>

        {/* Sign up link */}
        <p className="text-center text-sm text-neutral-500 mt-6">
          Don't have an account?{' '}
          <Link href="/auth/signup" className="text-primary-500 hover:text-primary-600 font-medium transition-colors">
            Create one
          </Link>
        </p>
      </div>
    </div>
  );
}
