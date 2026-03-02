'use client'

import { Building2, Users, Sparkles, ShoppingCart, Smartphone } from 'lucide-react'

const useCases = [
  {
    title: 'Startups',
    description: 'Launch your vision with a brand that stands out',
    icon: Building2,
  },
  {
    title: 'SaaS Founders',
    description: 'Create professional brands for B2B products',
    icon: Users,
  },
  {
    title: 'Creators',
    description: 'Build personal brands with AI precision',
    icon: Sparkles,
  },
  {
    title: 'eCommerce Brands',
    description: 'Generate memorable names for online stores',
    icon: ShoppingCart,
  },
  {
    title: 'Mobile Apps',
    description: 'Perfect branding for your next app launch',
    icon: Smartphone,
  },
]

export default function UseCases() {
  return (
    <section className="relative py-20 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 gradient-spotlight-hero opacity-50" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">Built for <span className="gradient-text">Everyone</span></h2>
          <p className="text-lg text-foreground/60">Whatever your project, BrandForge AI has you covered</p>
        </div>

        {/* Use cases grid - responsive */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {useCases.map((useCase, idx) => {
            const Icon = useCase.icon
            return (
              <div
                key={useCase.title}
                className="group rounded-xl p-6 cursor-pointer animate-fade-up hover:translate-y-2 transition-all duration-300 flex flex-col items-center text-center border"
                style={{ 
                  animationDelay: `${idx * 80}ms`,
                  background: 'rgba(10, 10, 10, 0.7)',
                  backdropFilter: 'blur(10px)',
                  borderColor: 'rgba(10, 182, 188, 0.1)'
                }}
              >
                {/* Icon */}
                <div className="w-14 h-14 rounded-lg bg-gradient-to-br from-[#0AB6BC] to-[#045C43] flex items-center justify-center mb-4 group-hover:shadow-lg group-hover:shadow-[#0AB6BC]/30 transition-all duration-300">
                  <Icon className="w-7 h-7 text-white" />
                </div>

                {/* Content */}
                <h3 className="text-lg font-bold text-foreground mb-2">{useCase.title}</h3>
                <p className="text-sm text-foreground/70 leading-relaxed">{useCase.description}</p>

                {/* Subtle tilt effect on hover */}
                <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" style={{ background: 'radial-gradient(circle at 50% 50%, rgba(10, 182, 188, 0.1) 0%, transparent 70%)' }} />
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
