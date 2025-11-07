'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { ArrowLeft, X } from 'lucide-react';

/**
 * EPC Assessment Start - Property Details Flow
 * Motorway-style one-question-per-screen approach
 */
export default function AssessmentStartPage() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    postcode: '',
    propertyType: '',
    propertyAge: '',
    bedrooms: '',
  });

  const updateFormData = (key: string, value: string) => {
    setFormData({ ...formData, [key]: value });
  };

  const handleNext = () => {
    setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const totalSteps = 4;
  const progress = (step / totalSteps) * 100;

  return (
    <div className="flex min-h-screen flex-col bg-background">
      {/* Header with navigation */}
      <header className="border-b">
        <div className="container mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          <button onClick={handleBack} className="flex items-center gap-2 text-sm font-medium text-foreground hover:text-primary">
            {step > 1 && (
              <>
                <ArrowLeft className="h-4 w-4" />
                Back
              </>
            )}
          </button>
          <Link href="/" className="text-sm font-medium text-foreground/70 hover:text-foreground">
            <X className="h-5 w-5" />
          </Link>
        </div>
      </header>

      {/* Progress bar */}
      <div className="border-b">
        <div className="h-1 bg-muted">
          <div
            className="h-full bg-primary transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Main content */}
      <main className="flex flex-1 items-center justify-center px-4 py-12">
        <div className="w-full max-w-2xl">

          {/* Step 1: Postcode */}
          {step === 1 && (
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-3xl font-bold text-foreground md:text-4xl">
                  What's your property postcode?
                </h1>
                <p className="text-base text-muted-foreground">
                  We'll use this to understand your property location.
                </p>
              </div>

              <div className="space-y-4">
                <Label htmlFor="postcode" className="text-base font-medium">
                  Postcode
                </Label>
                <Input
                  id="postcode"
                  type="text"
                  placeholder="e.g. SW1A 1AA"
                  value={formData.postcode}
                  onChange={(e) => updateFormData('postcode', e.target.value.toUpperCase())}
                  className="h-14 text-lg"
                  autoFocus
                />
              </div>

              <Button
                size="lg"
                onClick={handleNext}
                disabled={!formData.postcode}
                className="h-14 w-full rounded-full text-base font-semibold md:w-auto md:px-16"
              >
                Next →
              </Button>
            </div>
          )}

          {/* Step 2: Property Type */}
          {step === 2 && (
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-3xl font-bold text-foreground md:text-4xl">
                  What type of property is it?
                </h1>
                <p className="text-base text-muted-foreground">
                  Select the option that best describes your property.
                </p>
              </div>

              <RadioGroup
                value={formData.propertyType}
                onValueChange={(value) => updateFormData('propertyType', value)}
                className="space-y-3"
              >
                {['Detached house', 'Semi-detached house', 'Terraced house', 'Flat / Apartment', 'Bungalow'].map((type) => (
                  <label
                    key={type}
                    className="flex cursor-pointer items-center space-x-4 rounded-2xl border-2 border-border p-6 transition-all hover:border-primary has-[:checked]:border-primary has-[:checked]:bg-primary/5"
                  >
                    <RadioGroupItem value={type} id={type} />
                    <span className="flex-1 text-base font-medium">{type}</span>
                  </label>
                ))}
              </RadioGroup>

              <Button
                size="lg"
                onClick={handleNext}
                disabled={!formData.propertyType}
                className="h-14 w-full rounded-full text-base font-semibold md:w-auto md:px-16"
              >
                Next →
              </Button>
            </div>
          )}

          {/* Step 3: Property Age */}
          {step === 3 && (
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-3xl font-bold text-foreground md:text-4xl">
                  When was your property built?
                </h1>
                <p className="text-base text-muted-foreground">
                  An approximate age is fine - this helps us understand insulation standards.
                </p>
              </div>

              <RadioGroup
                value={formData.propertyAge}
                onValueChange={(value) => updateFormData('propertyAge', value)}
                className="space-y-3"
              >
                {[
                  'Before 1900',
                  '1900-1929',
                  '1930-1949',
                  '1950-1966',
                  '1967-1975',
                  '1976-1982',
                  '1983-1990',
                  '1991-1995',
                  '1996-2002',
                  '2003-2006',
                  '2007 onwards'
                ].map((age) => (
                  <label
                    key={age}
                    className="flex cursor-pointer items-center space-x-4 rounded-2xl border-2 border-border p-6 transition-all hover:border-primary has-[:checked]:border-primary has-[:checked]:bg-primary/5"
                  >
                    <RadioGroupItem value={age} id={age} />
                    <span className="flex-1 text-base font-medium">{age}</span>
                  </label>
                ))}
              </RadioGroup>

              <Button
                size="lg"
                onClick={handleNext}
                disabled={!formData.propertyAge}
                className="h-14 w-full rounded-full text-base font-semibold md:w-auto md:px-16"
              >
                Next →
              </Button>
            </div>
          )}

          {/* Step 4: Number of Bedrooms */}
          {step === 4 && (
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-3xl font-bold text-foreground md:text-4xl">
                  How many bedrooms does your property have?
                </h1>
                <p className="text-base text-muted-foreground">
                  Include all bedrooms, even if they're currently used for other purposes.
                </p>
              </div>

              <RadioGroup
                value={formData.bedrooms}
                onValueChange={(value) => updateFormData('bedrooms', value)}
                className="grid grid-cols-2 gap-4 md:grid-cols-4"
              >
                {['1', '2', '3', '4', '5', '6', '7', '8+'].map((num) => (
                  <label
                    key={num}
                    className="flex cursor-pointer items-center justify-center rounded-2xl border-2 border-border p-8 transition-all hover:border-primary has-[:checked]:border-primary has-[:checked]:bg-primary/5"
                  >
                    <RadioGroupItem value={num} id={`bed-${num}`} className="sr-only" />
                    <span className="text-2xl font-bold">{num}</span>
                  </label>
                ))}
              </RadioGroup>

              <Link href="/assessment/photos">
                <Button
                  size="lg"
                  disabled={!formData.bedrooms}
                  className="h-14 w-full rounded-full text-base font-semibold md:w-auto md:px-16"
                >
                  Continue to photos →
                </Button>
              </Link>
            </div>
          )}

        </div>
      </main>
    </div>
  );
}
