'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-tse-border bg-tse-bg/80 backdrop-blur-xl">
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-teal-400 to-teal-600">
              <span className="text-lg font-bold text-white">T</span>
            </div>
            <span className="text-xl font-bold text-white">TSE Finance</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center space-x-8 md:flex">
            <Link
              href="#features"
              className="text-tse-primary-300 transition-colors hover:text-white"
            >
              Features
            </Link>
            <Link href="#stats" className="text-tse-primary-300 transition-colors hover:text-white">
              Stats
            </Link>
            <Link
              href="#testimonials"
              className="text-tse-primary-300 transition-colors hover:text-white"
            >
              Testimonials
            </Link>
            <Link
              href="#pricing"
              className="text-tse-primary-300 transition-colors hover:text-white"
            >
              Pricing
            </Link>
          </div>

          {/* CTA Buttons */}
          <div className="hidden items-center space-x-4 md:flex">
            <button className="px-4 py-2 text-tse-primary-300 transition-colors hover:text-white">
              Sign In
            </button>
            <button className="rounded-lg bg-gradient-to-r from-teal-500 to-teal-600 px-6 py-2 font-medium text-white shadow-lg shadow-teal-500/25 transition-all duration-200 hover:from-teal-400 hover:to-teal-500">
              Get Started
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="text-tse-primary-300 md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="border-t border-tse-border py-4 md:hidden">
            <div className="flex flex-col space-y-4">
              <Link
                href="#features"
                className="text-tse-primary-300 transition-colors hover:text-white"
              >
                Features
              </Link>
              <Link
                href="#stats"
                className="text-tse-primary-300 transition-colors hover:text-white"
              >
                Stats
              </Link>
              <Link
                href="#testimonials"
                className="text-tse-primary-300 transition-colors hover:text-white"
              >
                Testimonials
              </Link>
              <Link
                href="#pricing"
                className="text-tse-primary-300 transition-colors hover:text-white"
              >
                Pricing
              </Link>
              <div className="flex flex-col space-y-2 border-t border-tse-border pt-4">
                <button className="px-4 py-2 text-left text-tse-primary-300 transition-colors hover:text-white">
                  Sign In
                </button>
                <button className="rounded-lg bg-gradient-to-r from-teal-500 to-teal-600 px-4 py-2 font-medium text-white">
                  Get Started
                </button>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
