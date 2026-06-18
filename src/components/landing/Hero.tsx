'use client';

import Link from 'next/link';

export function Hero() {
  return (
    <section className="flex-1 w-full bg-white">
      <div className="mx-auto max-w-7xl px-4 py-32 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-8 text-center">
          {/* Main Headline */}
          <h1 
            className="animate-fade-in-up text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-neutral-900 max-w-3xl"
          >
            Professional design tools made simple
          </h1>

          {/* Subheadline */}
          <p 
            className="animate-fade-in-up animation-delay-100 text-lg sm:text-xl text-neutral-600 max-w-2xl"
          >
            Erase backgrounds, swap scenes, and generate custom-sized designs instantly—all in one clean, simple workspace.
          </p>

          {/* Three Core Capabilities */}
          <div 
            className="animate-fade-in-up animation-delay-200 grid grid-cols-1 sm:grid-cols-3 gap-6 w-full max-w-2xl text-sm text-neutral-600 mt-6"
          >
            <div className="flex flex-col items-center gap-2">
              <div className="h-8 w-8 rounded-full bg-primary-100 flex items-center justify-center text-primary-600">
                ✂
              </div>
              <span>Erase backgrounds</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="h-8 w-8 rounded-full bg-primary-100 flex items-center justify-center text-primary-600">
                🔄
              </div>
              <span>Swap scenes</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="h-8 w-8 rounded-full bg-primary-100 flex items-center justify-center text-primary-600">
                ✨
              </div>
              <span>Generate designs</span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div 
            className="animate-fade-in-up animation-delay-300 flex flex-col sm:flex-row gap-4 mt-8"
          >
            <Link 
              href="/signup"
              className="px-8 py-3 bg-primary-500 text-white font-semibold rounded-lg hover:bg-primary-600 transition-colors"
            >
              Get Started
            </Link>
            <Link 
              href="#features"
              className="px-8 py-3 border-2 border-neutral-300 text-neutral-900 font-semibold rounded-lg hover:border-neutral-400 hover:bg-neutral-50 transition-colors"
            >
              Learn More
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
