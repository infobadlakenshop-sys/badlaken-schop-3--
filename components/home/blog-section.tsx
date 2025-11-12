'use client'

import React from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ExternalLink } from 'lucide-react'

export function BlogSection() {
  return (
    <section className="py-24 bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-primary loro-subheading mb-4">
            Volg ons op Pinterest
          </h2>
          <p className="text-lg loro-body text-primary max-w-2xl mx-auto">
            Ontdek de nieuwste trends, onderhoudstips en inspiratie
            voor het perfecte badlaken ervaring.
          </p>
        </div>

        <div className="text-center">
          <div className="bg-white rounded-lg p-8 mb-8">
            <div className="flex items-center justify-center mb-6">
              <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center mr-4">
                <span className="text-white font-bold text-2xl">P</span>
              </div>
              <div className="text-left">
                <h3 className="text-xl font-semibold text-primary loro-subheading">floorence</h3>
                <p className="text-sm text-muted-foreground">@floorence</p>
              </div>
            </div>
            <p className="loro-body text-primary mb-8 max-w-2xl mx-auto">
              Straal zelfvertrouwen en charme uit met de luxe badlakens van Floorence.
              Ontdek dagelijks nieuwe inspiratie voor jouw badkamer en lifestyle.
            </p>
            <Button asChild variant="outline" className="loro-button-outline mb-12">
              <Link href="https://nl.pinterest.com/floorence/" target="_blank" rel="noopener noreferrer">
                <ExternalLink className="mr-2 h-4 w-4" />
                Bekijk Pinterest
              </Link>
            </Button>

            <div className="w-full max-w-5xl mx-auto">
              <a
                data-pin-do="embedUser"
                data-pin-board-width="900"
                data-pin-scale-height="600"
                data-pin-scale-width="115"
                href="https://nl.pinterest.com/floorence/"
              ></a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}