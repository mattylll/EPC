'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Camera, Check, X } from 'lucide-react';

/**
 * EPC Assessment Photos - Guided Photo Capture
 * Motorway-style photo guide with visual overlays
 */

interface PhotoRequirement {
  id: string;
  title: string;
  description: string;
  icon: string;
  instructions: string[];
  captured: boolean;
}

export default function AssessmentPhotosPage() {
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);
  const [showInstructions, setShowInstructions] = useState(true);
  const [photos, setPhotos] = useState<PhotoRequirement[]>([
    {
      id: 'front-windows',
      title: 'Front Windows',
      description: 'All windows on the front of your property',
      icon: '🪟',
      instructions: [
        'Take photo in good daylight',
        'Show all windows clearly',
        'Include window frames',
        'Stand back to capture full view'
      ],
      captured: false
    },
    {
      id: 'back-windows',
      title: 'Back Windows',
      description: 'All windows at the rear of your property',
      icon: '🪟',
      instructions: [
        'Take photo in good daylight',
        'Show all windows clearly',
        'Include window frames'
      ],
      captured: false
    },
    {
      id: 'front-door',
      title: 'Front Door',
      description: 'Your main entrance door',
      icon: '🚪',
      instructions: [
        'Show full door and frame',
        'Include any glazing',
        'Capture door material clearly'
      ],
      captured: false
    },
    {
      id: 'boiler',
      title: 'Boiler',
      description: 'Your heating system boiler',
      icon: '🔥',
      instructions: [
        'Open boiler cupboard',
        'Show front panel with controls',
        'Include any visible model/serial numbers',
        'Take close-up photo'
      ],
      captured: false
    },
    {
      id: 'thermostat',
      title: 'Thermostat',
      description: 'Your heating thermostat',
      icon: '🌡️',
      instructions: [
        'Show thermostat clearly',
        'Include controls and display',
        'Capture make/model if visible'
      ],
      captured: false
    },
    {
      id: 'hot-water-cylinder',
      title: 'Hot Water Cylinder',
      description: 'Your hot water tank (if you have one)',
      icon: '💧',
      instructions: [
        'Show cylinder in airing cupboard',
        'Include any insulation jacket',
        'Capture full height if possible'
      ],
      captured: false
    },
    {
      id: 'loft-access',
      title: 'Loft Access',
      description: 'Loft hatch and insulation (if accessible)',
      icon: '🏠',
      instructions: [
        'Open loft hatch',
        'Photo of insulation depth',
        'Show loft space if safe to access',
        'Skip if not safely accessible'
      ],
      captured: false
    }
  ]);

  const currentPhoto = photos[currentPhotoIndex];
  const progress = ((currentPhotoIndex + 1) / photos.length) * 100;

  const handleCapture = () => {
    const updatedPhotos = [...photos];
    updatedPhotos[currentPhotoIndex].captured = true;
    setPhotos(updatedPhotos);

    if (currentPhotoIndex < photos.length - 1) {
      setCurrentPhotoIndex(currentPhotoIndex + 1);
      setShowInstructions(true);
    }
  };

  const handleSkip = () => {
    if (currentPhotoIndex < photos.length - 1) {
      setCurrentPhotoIndex(currentPhotoIndex + 1);
      setShowInstructions(true);
    }
  };

  const allPhotosComplete = photos.every(p => p.captured);

  return (
    <div className="flex min-h-screen flex-col bg-background">
      {/* Header */}
      <header className="border-b">
        <div className="container mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          <button
            onClick={() => currentPhotoIndex > 0 && setCurrentPhotoIndex(currentPhotoIndex - 1)}
            className="flex items-center gap-2 text-sm font-medium text-foreground hover:text-primary disabled:opacity-50"
            disabled={currentPhotoIndex === 0}
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </button>
          <span className="text-sm font-medium text-muted-foreground">
            {currentPhotoIndex + 1} of {photos.length}
          </span>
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
      <main className="flex flex-1 items-center justify-center px-4 py-8">
        <div className="w-full max-w-2xl">

          {showInstructions ? (
            /* Instructions Screen - Motorway style */
            <div className="space-y-8">
              <div className="text-center">
                <div className="mb-6 flex justify-center">
                  <div className="flex h-24 w-24 items-center justify-center rounded-full bg-primary/10 text-5xl">
                    {currentPhoto.icon}
                  </div>
                </div>
                <h1 className="mb-3 text-3xl font-bold text-foreground md:text-4xl">
                  {currentPhoto.title}
                </h1>
                <p className="text-lg text-muted-foreground">
                  {currentPhoto.description}
                </p>
              </div>

              <div className="rounded-2xl bg-muted/30 p-8">
                <h2 className="mb-4 text-lg font-semibold text-foreground">
                  How to take this photo:
                </h2>
                <ul className="space-y-3">
                  {currentPhoto.instructions.map((instruction, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <div className="mt-1 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-primary/20">
                        <Check className="h-4 w-4 text-primary" />
                      </div>
                      <span className="text-base text-foreground">{instruction}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col gap-3">
                <Button
                  size="lg"
                  onClick={() => setShowInstructions(false)}
                  className="h-14 w-full rounded-full text-base font-semibold"
                >
                  <Camera className="mr-2 h-5 w-5" />
                  Take photo
                </Button>
                <Button
                  size="lg"
                  variant="ghost"
                  onClick={handleSkip}
                  className="h-14 w-full rounded-full text-base font-semibold"
                >
                  Skip this photo
                </Button>
              </div>
            </div>
          ) : (
            /* Camera View - Placeholder for actual camera implementation */
            <div className="space-y-8">
              <div className="relative aspect-[3/4] overflow-hidden rounded-3xl bg-black">
                {/* Camera overlay guide */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="border-4 border-white/50 rounded-3xl" style={{ width: '80%', height: '60%' }}>
                    <div className="absolute inset-x-0 top-0 flex justify-center -translate-y-8">
                      <div className="rounded-full bg-black/70 px-4 py-2 text-sm font-medium text-white">
                        Frame {currentPhoto.title.toLowerCase()} here
                      </div>
                    </div>
                  </div>
                </div>

                {/* Camera controls */}
                <div className="absolute bottom-8 inset-x-0 flex justify-center gap-4">
                  <Button
                    size="lg"
                    variant="secondary"
                    onClick={() => setShowInstructions(true)}
                    className="rounded-full"
                  >
                    Cancel
                  </Button>
                  <button
                    onClick={handleCapture}
                    className="h-20 w-20 rounded-full border-4 border-white bg-white/30 transition-all hover:bg-white/50"
                  />
                </div>
              </div>

              <p className="text-center text-sm text-muted-foreground">
                Position your device to frame the {currentPhoto.title.toLowerCase()} in the guide
              </p>
            </div>
          )}

          {/* Photo grid - show captured photos */}
          {showInstructions && (
            <div className="mt-8 border-t pt-8">
              <h3 className="mb-4 text-sm font-semibold text-foreground">Your photos</h3>
              <div className="grid grid-cols-4 gap-3">
                {photos.map((photo, index) => (
                  <button
                    key={photo.id}
                    onClick={() => {
                      setCurrentPhotoIndex(index);
                      setShowInstructions(true);
                    }}
                    className={`aspect-square rounded-xl border-2 transition-all ${
                      photo.captured
                        ? 'border-primary bg-primary/10'
                        : 'border-border bg-muted/30'
                    } ${index === currentPhotoIndex ? 'ring-2 ring-primary ring-offset-2' : ''}`}
                  >
                    <div className="flex h-full items-center justify-center text-2xl">
                      {photo.captured ? (
                        <Check className="h-6 w-6 text-primary" />
                      ) : (
                        photo.icon
                      )}
                    </div>
                  </button>
                ))}
              </div>

              {allPhotosComplete && (
                <div className="mt-8">
                  <Link href="/assessment/review">
                    <Button
                      size="lg"
                      className="h-14 w-full rounded-full text-base font-semibold"
                    >
                      Review & Submit →
                    </Button>
                  </Link>
                </div>
              )}
            </div>
          )}

        </div>
      </main>
    </div>
  );
}
