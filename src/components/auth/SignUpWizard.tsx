'use client';

import { useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Loader2 } from 'lucide-react';
import { useToast } from '@/components/ui/Toast';
import { GoogleAuthButton } from './GoogleAuthButton';
import { cn } from '@/lib/utils';

type Step = 1 | 2 | 3;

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

export function SignUpWizard() {
  const { toast } = useToast();
  const [step, setStep] = useState<Step>(1);
  const [direction, setDirection] = useState(1);
  const [fullName, setFullName] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [usernameChecking, setUsernameChecking] = useState(false);
  const [usernameAvailable, setUsernameAvailable] = useState<boolean | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const checkUsername = useCallback(async (value: string) => {
    if (value.length < 3) {
      setUsernameAvailable(null);
      return;
    }
    setUsernameChecking(true);
    try {
      const res = await fetch(`/api/auth/check-username?username=${encodeURIComponent(value)}`);
      const data = await res.json();
      setUsernameAvailable(data.available);
      if (!data.available) {
        toast('username already taken');
      }
    } catch {
      setUsernameAvailable(null);
    } finally {
      setUsernameChecking(false);
    }
  }, [toast]);

  const goNext = useCallback(() => {
    setDirection(1);
    setStep((s) => Math.min(s + 1, 3) as Step);
    setTimeout(() => inputRef.current?.focus(), 100);
  }, []);

  const goBack = useCallback(() => {
    setDirection(-1);
    setStep((s) => Math.max(s - 1, 1) as Step);
    setTimeout(() => inputRef.current?.focus(), 100);
  }, []);

  const shakeInput = useCallback(() => {
    const el = inputRef.current;
    if (!el) return;
    el.classList.remove('animate-shake');
    void el.offsetWidth; // force reflow
    el.classList.add('animate-shake');
  }, []);

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key !== 'Enter') return;
    e.preventDefault();

    if (step === 1) {
      if (!fullName.trim()) {
        shakeInput();
        toast('please enter your name');
        return;
      }
      goNext();
    } else if (step === 2) {
      if (!username.trim() || username.length < 3) {
        shakeInput();
        toast('username must be at least 3 characters');
        return;
      }
      if (!usernameAvailable) {
        shakeInput();
        toast('username is not available');
        return;
      }
      goNext();
    }
  }, [step, fullName, username, usernameAvailable, goNext, shakeInput, toast]);

  const handleUsernameChange = (value: string) => {
    setUsername(value);
    setUsernameAvailable(null);
    const debounce = setTimeout(() => checkUsername(value), 400);
    return () => clearTimeout(debounce);
  };

  const handleSubmit = async () => {
    if (!email.trim()) {
      toast('please enter your email');
      return;
    }
    if (!password || password.length < 6) {
      toast('password must be at least 6 characters');
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fullName, username, email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast(data.error ?? 'signup failed');
        return;
      }
      toast('account created successfully', 'success');
      // Redirect to dashboard or sign in
      window.location.href = '/auth/signin';
    } catch {
      toast('something went wrong');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto">
      {/* Step indicator */}
      <div className="flex items-center justify-center gap-2 mb-8">
        {[1, 2, 3].map((s) => (
          <div
            key={s}
            className={cn(
              'h-1 rounded-full transition-all duration-300',
              s === step ? 'w-8 bg-primary-500' : s < step ? 'w-4 bg-primary-300' : 'w-4 bg-neutral-200'
            )}
          />
        ))}
      </div>

      {/* Animated step content */}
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
                  <h2 className="text-2xl font-bold text-neutral-900 mb-1">Create your account</h2>
                  <p className="text-sm text-neutral-500">Let's start with the basics</p>
                </div>
                <div className="relative">
                  <input
                    ref={inputRef}
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="What should we call you?"
                    className="w-full text-lg bg-transparent border-b-2 border-neutral-200 focus:border-primary-500 outline-none py-3 placeholder:text-neutral-400 transition-colors"
                    autoFocus
                  />
                </div>
                <button
                  onClick={goNext}
                  className="flex items-center gap-2 text-primary-500 hover:text-primary-600 font-medium transition-colors"
                >
                  Continue <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-neutral-900 mb-1">Choose your username</h2>
                  <p className="text-sm text-neutral-500">This will be your unique identifier</p>
                </div>
                <div className="relative">
                  <input
                    ref={inputRef}
                    type="text"
                    value={username}
                    onChange={(e) => handleUsernameChange(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Choose your username"
                    className={cn(
                      'w-full text-lg bg-transparent border-b-2 outline-none py-3 placeholder:text-neutral-400 transition-colors',
                      usernameAvailable === true ? 'border-green-400' :
                      usernameAvailable === false ? 'border-red-400' : 'border-neutral-200 focus:border-primary-500'
                    )}
                    autoFocus
                  />
                  {usernameChecking && (
                    <Loader2 className="absolute right-0 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400 animate-spin" />
                  )}
                  {usernameAvailable === true && !usernameChecking && (
                    <span className="absolute right-0 top-1/2 -translate-y-1/2 text-green-500 text-sm">available</span>
                  )}
                </div>
                <div className="flex items-center gap-4">
                  <button
                    onClick={goBack}
                    className="text-neutral-500 hover:text-neutral-700 font-medium transition-colors"
                  >
                    Back
                  </button>
                  <button
                    onClick={goNext}
                    disabled={!usernameAvailable}
                    className="flex items-center gap-2 text-primary-500 hover:text-primary-600 font-medium transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    Continue <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-neutral-900 mb-1">Secure your account</h2>
                  <p className="text-sm text-neutral-500">Set up your login credentials</p>
                </div>
                <div className="space-y-4">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email address"
                    className="w-full text-lg bg-transparent border-b-2 border-neutral-200 focus:border-primary-500 outline-none py-3 placeholder:text-neutral-400 transition-colors"
                  />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    onKeyDown={(e) => { if (e.key === 'Enter') handleSubmit(); }}
                    placeholder="Password"
                    className="w-full text-lg bg-transparent border-b-2 border-neutral-200 focus:border-primary-500 outline-none py-3 placeholder:text-neutral-400 transition-colors"
                  />
                </div>
                <button
                  onClick={handleSubmit}
                  disabled={submitting}
                  className="w-full py-3 bg-primary-500 text-white font-semibold rounded-lg hover:bg-primary-600 transition-colors disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Create Account'}
                </button>
                <div className="relative flex items-center gap-4 my-2">
                  <div className="flex-1 h-px bg-neutral-200" />
                  <span className="text-xs text-neutral-400 uppercase">or</span>
                  <div className="flex-1 h-px bg-neutral-200" />
                </div>
                <GoogleAuthButton />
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
