'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X, Settings, User, LayoutDashboard } from 'lucide-react';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-neutral-200 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo - Left */}
        <Link href="/" className="flex items-center">
          <span className="text-2xl font-bold text-neutral-900">
            Design Lab
          </span>
        </Link>

        {/* Desktop Navigation - Center (optional) */}
        <nav className="hidden md:flex md:items-center md:space-x-8">
          <Link 
            href="#features" 
            className="text-sm font-medium text-neutral-600 hover:text-neutral-900 transition-colors"
          >
            Features
          </Link>
          <Link 
            href="#" 
            className="text-sm font-medium text-neutral-600 hover:text-neutral-900 transition-colors"
          >
            Pricing
          </Link>
        </nav>

        {/* Right Side - Profile & Settings */}
        <div className="flex items-center space-x-4">
          {/* Settings Icon */}
          <button 
            className="rounded-full p-2 text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900 transition-colors"
            aria-label="Settings"
          >
            <Settings className="h-5 w-5" />
          </button>

          {/* Profile Dropdown */}
          <div className="relative">
            <button
              onClick={() => setIsProfileOpen(!isProfileOpen)}
              className="flex items-center rounded-full bg-neutral-100 p-1 hover:bg-neutral-200 transition-colors"
              aria-label="Profile menu"
            >
              <div className="h-8 w-8 rounded-full bg-primary-500 flex items-center justify-center">
                <User className="h-4 w-4 text-white" />
              </div>
            </button>

            {/* Dropdown Menu */}
            {isProfileOpen && (
              <div className="absolute right-0 mt-2 w-48 rounded-lg border border-neutral-200 bg-white py-1 shadow-lg">
                <Link
                  href="/dashboard"
                  className="flex items-center gap-2 px-4 py-2 text-sm text-neutral-700 hover:bg-neutral-50 transition-colors"
                  onClick={() => setIsProfileOpen(false)}
                >
                  <LayoutDashboard className="w-4 h-4" />
                  Dashboard
                </Link>
                <Link 
                  href="/profile" 
                  className="block px-4 py-2 text-sm text-neutral-700 hover:bg-neutral-50 transition-colors"
                  onClick={() => setIsProfileOpen(false)}
                >
                  Your Profile
                </Link>
                <Link 
                  href="/settings" 
                  className="block px-4 py-2 text-sm text-neutral-700 hover:bg-neutral-50 transition-colors"
                  onClick={() => setIsProfileOpen(false)}
                >
                  Settings
                </Link>
                <hr className="my-1 border-neutral-200" />
                <button 
                  className="block w-full px-4 py-2 text-left text-sm text-neutral-700 hover:bg-neutral-50 transition-colors"
                  onClick={() => setIsProfileOpen(false)}
                >
                  Sign out
                </button>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden rounded-full p-2 text-neutral-600 hover:bg-neutral-100 transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-neutral-200 bg-white">
          <nav className="flex flex-col space-y-1 px-4 py-4">
            <Link 
              href="#features" 
              className="rounded-lg px-4 py-2 text-neutral-600 hover:bg-neutral-50 transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Features
            </Link>
            <Link 
              href="#" 
              className="rounded-lg px-4 py-2 text-neutral-600 hover:bg-neutral-50 transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Pricing
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
