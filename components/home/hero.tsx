'use client'

import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Button } from '@/components/ui/button'

export function Hero() {

  return (
    <section className="relative bg-white py-24 md:py-32 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center min-h-[70vh]">
          {/* Text Section */}
          <div className="animate-slide-up order-2 lg:order-1">
            <div className="max-w-xl">
              <h1 className="text-4xl md:text-5xl lg:text-6xl loro-heading text-primary mb-8 leading-tight">
                Luxe Badlakens van 100% Katoen uit Portugal
              </h1>
              <p className="text-lg md:text-xl loro-body text-muted-foreground mb-12 max-w-lg">
                Koop extra zachte en absorerende badlakens, handgemaakt met vakmanschap in Portugal.
                Duurzaam, kleurvast en snel drogend. Gratis verzending vanaf €100.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 mb-16">
                <Button asChild className="loro-button">
                  <Link href="/shop">
                    Ontdek Collectie
                  </Link>
                </Button>
                <Button variant="outline" asChild className="loro-button-outline">
                  <Link href="/over-ons">
                    Ons Verhaal
                  </Link>
                </Button>
              </div>

              {/* Minimal features */}
              <div className="grid grid-cols-2 gap-6 text-sm" style={{ color: 'rgb(139 116 102)' }}>
                <div className="space-y-3">
                  <div>100% Katoen</div>
                  <div>Sneldrogend</div>
                </div>
                <div className="space-y-3">
                  <div>Kleurvast</div>
                  <div>Eerlijk Geproduceerd</div>
                </div>
              </div>
            </div>
          </div>

          {/* Image Section */}
          <div className="relative order-1 lg:order-2">
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src="/IMG_0140.JPG"
                alt="Luxe katoenen badlaken uit Portugal - Zacht en absorberend"
                fill
                className="object-cover"
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}