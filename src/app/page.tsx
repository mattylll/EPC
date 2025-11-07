import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Home } from 'lucide-react';

/**
 * EPC Assessment Platform - Landing Page
 * Inspired by Motorway's clean, conversion-focused design
 */
export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F5F5F0]">
      {/* Simple clean navigation - no visible header bar */}
      <div className="absolute top-0 left-0 right-0 z-10 px-6 py-6">
        <div className="flex items-center justify-end">
          <Link href="/sign-in" className="text-sm font-medium text-foreground/70 hover:text-foreground">
            Sign in
          </Link>
        </div>
      </div>

      {/* Hero Section - Large card like Motorway */}
      <main className="flex flex-1 items-center justify-center px-4 py-8 md:px-8">
        <div className="w-full max-w-2xl">

          {/* Large Hero Card - fills most of viewport */}
          <div className="relative overflow-hidden rounded-[2.5rem] bg-primary shadow-2xl">

            {/* House Image Section - Top portion like Motorway's car image */}
            <div className="relative flex items-center justify-center bg-gradient-to-b from-white/5 to-transparent px-8 pt-12 pb-8">
              <div className="flex h-52 w-full max-w-lg items-center justify-center">
                <Home className="h-40 w-40 text-white/40" strokeWidth={1.2} />
              </div>
            </div>

            {/* Content Section */}
            <div className="px-8 pb-12 pt-4 md:px-16 md:pb-16">

              {/* Main Heading */}
              <h1 className="mb-5 text-center font-bold leading-[1.15] text-white" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}>
                Get your EPC. Fast, fair and no fuss.
              </h1>

              {/* Subheading */}
              <p className="mx-auto mb-8 max-w-xl text-center text-base leading-relaxed text-white/90 md:text-lg">
                Complete your Energy Performance Certificate from home. Take guided photos, answer questions, and get certified results.
              </p>

              {/* CTA Button - Large and prominent */}
              <div className="mb-6 flex justify-center">
                <Link href="/assessment/start">
                  <Button
                    size="lg"
                    className="h-14 rounded-full bg-foreground px-14 text-base font-semibold text-primary hover:bg-foreground/95"
                  >
                    Get started →
                  </Button>
                </Link>
              </div>

              {/* Trust Message */}
              <p className="text-center text-xs text-white/60">
                By using the EPC Assessment app, you are agreeing to our <Link href="/terms" className="underline">Terms</Link> and <Link href="/privacy" className="underline">Privacy Policy</Link>.
              </p>
            </div>
          </div>

        </div>
      </main>

      {/* Minimal Footer */}
      <footer className="py-6">
        <div className="text-center text-xs text-foreground/40">
          <p>With ❤️ from 🇬🇧</p>
        </div>
      </footer>
    </div>
  );
}
