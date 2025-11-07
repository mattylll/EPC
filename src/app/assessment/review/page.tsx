'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Check, Home, X } from 'lucide-react';

/**
 * EPC Assessment Review & Submit
 * Final review before submission
 */
export default function AssessmentReviewPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async () => {
    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className="flex min-h-screen flex-col bg-[#F5F5F0]">
        <main className="flex flex-1 items-center justify-center px-4 py-12">
          <div className="w-full max-w-2xl text-center">

            {/* Success Card */}
            <div className="rounded-[2.5rem] bg-primary p-12 shadow-2xl">
              <div className="mb-8 flex justify-center">
                <div className="flex h-24 w-24 items-center justify-center rounded-full bg-white/20">
                  <Check className="h-12 w-12 text-white" strokeWidth={3} />
                </div>
              </div>

              <h1 className="mb-6 text-4xl font-bold text-white md:text-5xl">
                Assessment submitted!
              </h1>

              <p className="mb-8 text-lg text-white/90">
                Thank you for completing your EPC assessment. Our accredited assessors will review your submission and complete your certificate.
              </p>

              <div className="mb-8 space-y-4 rounded-2xl bg-white/10 p-6 text-left">
                <div className="flex items-center gap-3">
                  <Check className="h-5 w-5 text-white" />
                  <span className="text-white">Property details verified</span>
                </div>
                <div className="flex items-center gap-3">
                  <Check className="h-5 w-5 text-white" />
                  <span className="text-white">Photos uploaded successfully</span>
                </div>
                <div className="flex items-center gap-3">
                  <Check className="h-5 w-5 text-white" />
                  <span className="text-white">Assessment sent to our team</span>
                </div>
              </div>

              <div className="space-y-4">
                <p className="text-sm text-white/70">
                  We'll email you within 24-48 hours with your completed EPC certificate.
                </p>
                <p className="text-sm text-white/70">
                  Reference: <span className="font-mono font-semibold">EPC-{Date.now().toString().slice(-8)}</span>
                </p>
              </div>
            </div>

            <div className="mt-8">
              <Link href="/">
                <Button
                  size="lg"
                  variant="ghost"
                  className="h-14 rounded-full px-12 text-base font-semibold"
                >
                  Return to home
                </Button>
              </Link>
            </div>

          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-background">
      {/* Header */}
      <header className="border-b">
        <div className="container mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          <Link href="/assessment/photos" className="flex items-center gap-2 text-sm font-medium text-foreground hover:text-primary">
            <ArrowLeft className="h-4 w-4" />
            Back to photos
          </Link>
          <Link href="/" className="text-sm font-medium text-foreground/70 hover:text-foreground">
            <X className="h-5 w-5" />
          </Link>
        </div>
      </header>

      {/* Main content */}
      <main className="flex flex-1 items-start justify-center px-4 py-12">
        <div className="w-full max-w-3xl">

          <div className="space-y-8">
            {/* Header */}
            <div className="space-y-4">
              <h1 className="text-3xl font-bold text-foreground md:text-4xl">
                Review your assessment
              </h1>
              <p className="text-base text-muted-foreground">
                Please check everything looks correct before submitting.
              </p>
            </div>

            {/* Property Details Summary */}
            <div className="space-y-4 rounded-2xl border-2 border-border bg-card p-6">
              <h2 className="text-xl font-semibold text-foreground">Property Details</h2>
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <p className="text-sm text-muted-foreground">Postcode</p>
                  <p className="text-base font-medium">SW1A 1AA</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Property Type</p>
                  <p className="text-base font-medium">Semi-detached house</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Age</p>
                  <p className="text-base font-medium">1996-2002</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Bedrooms</p>
                  <p className="text-base font-medium">3</p>
                </div>
              </div>
              <Link href="/assessment/start">
                <Button variant="ghost" size="sm" className="mt-2">
                  Edit details
                </Button>
              </Link>
            </div>

            {/* Photos Summary */}
            <div className="space-y-4 rounded-2xl border-2 border-border bg-card p-6">
              <h2 className="text-xl font-semibold text-foreground">Photos</h2>
              <div className="grid grid-cols-4 gap-3 md:grid-cols-7">
                {['🪟', '🪟', '🚪', '🔥', '🌡️', '💧', '🏠'].map((icon, index) => (
                  <div
                    key={index}
                    className="aspect-square rounded-xl border-2 border-primary bg-primary/10 flex items-center justify-center text-2xl"
                  >
                    {icon}
                  </div>
                ))}
              </div>
              <p className="text-sm text-muted-foreground">
                7 photos captured
              </p>
              <Link href="/assessment/photos">
                <Button variant="ghost" size="sm" className="mt-2">
                  Review photos
                </Button>
              </Link>
            </div>

            {/* Contact Details (Optional) */}
            <div className="space-y-4 rounded-2xl border-2 border-border bg-card p-6">
              <h2 className="text-xl font-semibold text-foreground">Contact Details</h2>
              <p className="text-sm text-muted-foreground">
                Where should we send your completed EPC certificate?
              </p>
              <div className="space-y-3">
                <div>
                  <label className="text-sm font-medium">Email address</label>
                  <input
                    type="email"
                    placeholder="your.email@example.com"
                    className="mt-1 w-full rounded-xl border-2 border-border bg-background px-4 py-3 text-base focus:border-primary focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Important Information */}
            <div className="rounded-2xl bg-muted/50 p-6">
              <h3 className="mb-3 text-base font-semibold">Before you submit</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="mt-0.5">•</span>
                  <span>An accredited assessor will review your photos and information</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-0.5">•</span>
                  <span>Your EPC will be completed within 24-48 hours</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-0.5">•</span>
                  <span>We may contact you if we need any clarifications</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-0.5">•</span>
                  <span>Your certificate will be valid for 10 years</span>
                </li>
              </ul>
            </div>

            {/* Submit Button */}
            <div className="flex flex-col gap-3">
              <Button
                size="lg"
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="h-14 w-full rounded-full text-base font-semibold"
              >
                {isSubmitting ? 'Submitting...' : 'Submit assessment →'}
              </Button>
              <Link href="/assessment/photos">
                <Button
                  size="lg"
                  variant="ghost"
                  className="h-14 w-full rounded-full text-base font-semibold"
                >
                  Back to photos
                </Button>
              </Link>
            </div>

          </div>

        </div>
      </main>
    </div>
  );
}
