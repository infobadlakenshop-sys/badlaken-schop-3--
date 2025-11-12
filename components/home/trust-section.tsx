'use client'

const testimonials = [
  {
    name: 'Sarah M.',
    comment: 'De kwaliteit is werkelijk uitzonderlijk. Deze badlakens voelen aan als pure luxe en behouden hun zachtheid na vele wasbeurten.',
    location: 'Nederland'
  },
  {
    name: 'Mark de V.',
    comment: 'Eindelijk badlakens die voldoen aan mijn verwachtingen. De aandacht voor detail en vakmanschap is duidelijk zichtbaar.',
    location: 'Rotterdam'
  },
  {
    name: 'Linda K.',
    comment: 'Een investering die zichzelf terugbetaalt. Deze badlakens transformeren je dagelijkse routine tot een luxe ervaring.',
    location: 'Utrecht'
  }
]

export function TrustSection() {

  return (
    <section className="py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-4xl loro-heading text-primary mb-6">
            Wat Onze Klanten Zeggen
          </h2>
          <p className="text-lg loro-body text-muted-foreground max-w-2xl mx-auto">
            Ontdek waarom duizenden klanten kiezen voor onze Portugese badlakens 
            en deel worden van onze gemeenschap van kwaliteitsliefhebbers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="text-center">
              <blockquote className="loro-body text-muted-foreground mb-6 italic leading-relaxed">
                "{testimonial.comment}"
              </blockquote>
              <div className="text-sm">
                <div className="font-medium text-primary">{testimonial.name}</div>
                <div className="text-muted-foreground">{testimonial.location}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}