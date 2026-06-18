'use client';

import { useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Loader2 } from 'lucide-react';
import { useToast } from '@/components/ui/Toast';
import { GoogleAuthButton } from './GoogleAuthButton';
import { cn } from '@/lib/utils';

type Step = 1 | 2;

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 80 : -80,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction > 0 ? -80 : 80,
    opacity: 0,
  }),
};

export function SignInForm() {
  const { toast } = useToast();
  const [step, setStep] = useState<Step>(1);
  const [direction, setDirection] = useState(1);
  const [emailOrUsername, setEmailOrUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isGoogleAccount, setIsGoogleAccount] = useState(false);
  const [detecting, setDetecting] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const detectAccount = useCallback(async (value: string) => {
    if (!value.includes('@') || value.length < 5) return;
    setDetecting(true);
    try {
      const res = await fetch(`/api/auth/detect-account?email=${encodeURIComponent(value)}`);
      const data = await res.json();
      if (data.found && data.isGoogle) {
        setIsGoogleAccount(true);
      } else {
        setIsGoogleAccount(false);
      }
    } catch {
      setIsGoogleAccount(false);
    } finally {
      setDetecting(false);
    }
  }, []);

  const shakeInput = useCallback(() => {
    const el = inputRef.current;
    if (!el) return;
    el.classList.remove('animate-shake');
    void el.offsetWidth;
    el.classList.add('animate-shake');
  }, []);

  const handleStep1Submit = useCallback(() => {
    if (!emailOrUsername.trim()) {
      shakeInput();
      toast('please enter your email or username');
      return;
    }

    if (isGoogleAccount) {
      // Show Google sign-in prompt
      return;
    }

    setDirection(1);
    setStep(2);
    setTimeout(() => inputRef.current?.focus(), 100);
  }, [emailOrUsername, isGoogleAccount, shakeInput, toast]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key !== 'Enter') return;
    e.preventDefault();
    if (step === 1) {
      handleStep1Submit();
    } else if (step === 2) {
      handlePasswordSubmit();
    }
  }, [step, handleStep1Submit]);

  const handlePasswordSubmit = async () => {
    if (!password) {
      toast('please enter your password');
      return;
    }
    setSubmitting(true);
    try {
      const { signIn: nextAuthSignIn } = await import('next-auth/react');
      const result = await nextAuthSignIn('credentials', {
        email: emailOrUsername,
        password,
        redirect: false,
      });
      if (result?.error) {
        toast('invalid email or password');
        return;
      }
      window.location.href = '/dashboard';
    } catch {
      toast('sign in failed');
    } finally {
      setSubmitting(false);
    }
  };

  const goBack = useCallback(() => {
    setDirection(-1);
    setStep(1);
    setTimeout(() => inputRef.current?.focus(), 100);
  }, []);

  return (
    <div className="w-full max-w-md mx-auto">
      {/* Step indicator */}
      <div className="flex items-center justify-center gap-2 mb-8">
        {[1, 2].map((s) => (
          <div
            key={s}
            className={cn(
              'h-1 rounded-full transition-all duration-300',
              s === step ? 'w-8 bg-primary-500' : s < step ? 'w-4 bg-primary-300' : 'w-4 bg-neutral-200'
            )}
          />
        ))}
      </div>

      <div className="relative overflow-hidden min-h-[180px]">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={step}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
            className="w-full"
          >
            {step === 1 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-neutral-900 mb-1">Welcome back</h2>
                  <p className="text-sm text-neutral-500">Sign in to your account</p>
                </div>
                <div className="relative">
                  <input
                    ref={inputRef}
                    type="text"
                    value={emailOrUsername}
                    onChange={(e) => {
                      setEmailOrUsername(e.target.value);
                      setIsGoogleAccount(false);
                      const debounce = setTimeout(() => detectAccount(e.target.value), 500);
                      return () => clearTimeout(debounce);
                    }}
                    onKeyDown={handleKeyDown}
                    placeholder="Email or username"
                    className="w-full text-lg bg-transparent border-b-2 border-neutral-200 focus:border-primary-500 outline-none py-3 placeholder:text-neutral-400 transition-colors"
                    autoFocus
                  />
                  {detecting && (
                    <Loader2 className="absolute right-0 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400 animate-spin" />
                  )}
                </div>

                {/* Google account detected banner */}
                {isGoogleAccount && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="rounded-lg bg-primary-50 border border-primary-200 p-4 space-y-3"
                  >
                    <p className="text-sm text-primary-800">
                      Looks like you usually sign in with Google!
                    </p>
                    <GoogleAuthButton />
                  </motion.div>
                )}

                {!isGoogleAccount && (
                  <button
                    onClick={handleStep1Submit}
                    className="flex items-center gap-2 text-primary-500 hover:text-primary-600 font-medium transition-colors"
                  >
                    Continue <ArrowRight className="h-4 w-4" />
                  </button>
                )}
              </div>
            )}

            {step === 2 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-neutral-900 mb-1">Enter your password</h2>
                  <p className="text-sm text-neutral-500">Welcome back, {emailOrUsername}</p>
                </div>
                <input
                  ref={inputRef}
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Password"
                  className="w-full text-lg bg-transparent border-b-2 border-neutral-200 focus:border-primary-500 outline-none py-3 placeholder:text-neutral-400 transition-colors"
                  autoFocus
                />
                <button
                  onClick={handlePasswordSubmit}
                  disabled={submitting}
                  className="w-full py-3 bg-primary-500 text-white font-semibold rounded-lg hover:bg-primary-600 transition-colors disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Sign in with Flux'}
                </button>
                <button
                  onClick={goBack}
                  className="w-full text-neutral-500 hover:text-neutral-700 font-medium transition-colors text-sm"
                >
                  Back
                </button>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
