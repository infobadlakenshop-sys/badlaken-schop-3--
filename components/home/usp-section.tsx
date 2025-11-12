'use client'

import React from 'react'
import { Truck, RotateCcw, Award, Leaf } from 'lucide-react'

const features = [
  {
    icon: Award,
    title: 'Gemaakt in Portugal',
    description: 'Traditioneel vakmanschap gecombineerd met moderne kwaliteitsnormen.'
  },
  {
    icon: Truck,
    title: 'Gratis verzending',
    description: 'Gratis bezorging in Nederland en België vanaf €100.'
  },
  {
    icon: RotateCcw,
    title: '14 dagen retour',
    description: 'Niet tevreden? Stuur je bestelling kostenloos terug.'
  },
  {
    icon: Leaf,
    title: 'Duurzaam geproduceerd',
    description: 'Milieuvriendelijk gemaakt met respect voor mens en natuur.'
  }
]

export function USPSection() {

  return (
    <section className="py-24 bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-4xl font-bold text-[#3c3c3c] mb-6 font-playfair">
            Waarom Badlakenshop.nl?
          </h2>
          <p className="text-lg text-[#3c3c3c] max-w-2xl mx-auto">
            We geloven in kwaliteit, eerlijkheid en service. Daarom kiezen duizenden klanten voor onze badlakens.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div key={index} className="text-center group">
                <div className="w-16 h-16 mx-auto mb-6 bg-[#d2b48c]/10 rounded-full flex items-center justify-center group-hover:bg-[#d2b48c]/20 transition-colors">
                  <Icon className="w-8 h-8 text-[#d2b48c]" />
                </div>
                <h3 className="text-xl font-semibold text-[#3c3c3c] mb-4 font-playfair">
                  {feature.title}
                </h3>
                <p className="text-[#3c3c3c] leading-relaxed">
                  {feature.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}