'use client'

import { FileText, Zap, Rocket } from 'lucide-react'

const steps = [
  {
    number: '01',
    title: 'Describe',
    description: 'Tell us about your startup or product. Share your vision, industry, and target audience.',
    icon: FileText,
  },
  {
    number: '02',
    title: 'Generate',
    description: 'Our AI analyzes your input and generates hundreds of brand name options instantly.',
    icon: Zap,
  },
  {
    number: '03',
    title: 'Launch',
    description: 'Choose your favorite, download assets, and launch your brand to the world.',
    icon: Rocket,
  },
]

export default function HowItWorks() {
  return (
    <section className="relative py-20 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#021823]/10 to-transparent" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">How It <span className="gradient-text">Works</span></h2>
          <p className="text-lg text-foreground/60">Three simple steps to your perfect brand</p>
        </div>

        {/* Steps grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, idx) => {
            const Icon = step.icon
            return (
              <div
                key={step.number}
                className="group rounded-2xl p-8 animate-fade-up relative border transition-all duration-300 hover:border-primary/30"
                style={{ 
                  animationDelay: `${idx * 100}ms`,
                  background: 'rgba(10, 10, 10, 0.7)',
                  backdropFilter: 'blur(10px)',
                  borderColor: 'rgba(10, 182, 188, 0.1)'
                }}
              >
                {/* Step number badge */}
                <div className="absolute -top-6 left-8 text-7xl font-bold text-[#0AB6BC]/10 group-hover:text-[#0AB6BC]/20 transition-colors duration-300">
                  {step.number}
                </div>

                {/* Icon */}
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-[#0AB6BC] to-[#045C43] flex items-center justify-center mb-6 group-hover:shadow-lg group-hover:shadow-[#0AB6BC]/20 transition-all duration-300">
                  <Icon className="w-8 h-8 text-white" />
                </div>

                {/* Content */}
                <h3 className="text-2xl font-bold text-foreground mb-3">{step.title}</h3>
                <p className="text-foreground/70 leading-relaxed">{step.description}</p>

                {/* Glow effect on hover */}
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-br from-[#0AB6BC]/5 to-transparent pointer-events-none" />
              </div>
            )
          })}
        </div>

        {/* Connection line visual (desktop only) */}
        <div className="hidden md:block absolute top-1/2 left-1/4 right-1/4 h-1 bg-gradient-to-r from-transparent via-[#0AB6BC]/30 to-transparent transform -translate-y-1/2 z-0" style={{ top: '45%' }} />
      </div>
    </section>
  )
}
