'use client'

import { Check } from 'lucide-react'

const plans = [
  {
    name: 'Free',
    price: '$0',
    description: 'Perfect for getting started',
    features: [
      'Up to 5 brand names per search',
      'Basic logo variations',
      'Domain availability check',
      'Social media username search',
      'Community support',
    ],
    cta: 'Get Started',
    featured: false,
  },
  {
    name: 'Pro',
    price: '$49',
    period: '/month',
    description: 'For serious founders',
    features: [
      'Unlimited brand name generation',
      'Advanced AI logo designs',
      'Complete brand kit download',
      'Logo vector & PNG exports',
      'Priority email support',
      'Brand guidelines document',
      'Competitor name analysis',
      'Monthly brand trend insights',
    ],
    cta: 'Subscribe Now',
    featured: true,
  },
  {
    name: 'Premium',
    price: '$99',
    period: '/month',
    description: 'For agencies & teams',
    features: [
      'Everything in Pro',
      'Team collaboration (5 users)',
      'Custom brand workshops',
      'Dedicated account manager',
      '1-on-1 strategy calls',
      'White-label option',
      'API access',
      'Advanced analytics',
    ],
    cta: 'Contact Sales',
    featured: false,
  },
]

export default function Pricing() {
  return (
    <section className="relative py-20 overflow-hidden">
      {/* Spotlight background */}
      <div className="absolute inset-0 gradient-spotlight-blue" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-[#045C43]/10 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">Simple, Transparent <span className="gradient-text">Pricing</span></h2>
          <p className="text-lg text-foreground/60">Choose the perfect plan for your needs</p>
        </div>

        {/* Pricing cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, idx) => (
            <div
              key={plan.name}
              className={`relative rounded-2xl p-8 animate-fade-up transition-all duration-300 border ${
                plan.featured
                  ? 'scale-105 md:scale-110 shadow-2xl'
                  : ''
              }`}
              style={{ 
                animationDelay: `${idx * 100}ms`,
                background: 'rgba(10, 10, 10, 0.7)',
                backdropFilter: 'blur(10px)',
                borderColor: plan.featured ? 'rgba(10, 182, 188, 0.5)' : 'rgba(10, 182, 188, 0.1)',
                ...(plan.featured ? { boxShadow: '0 25px 50px -12px rgba(10, 182, 188, 0.2)' } : {})
              }}
            >
              {/* Featured badge */}
              {plan.featured && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-[#0AB6BC] to-[#045C43] text-black text-xs font-bold rounded-full">
                  MOST POPULAR
                </div>
              )}

              {/* Plan name */}
              <h3 className="text-2xl font-bold text-foreground mb-2">{plan.name}</h3>
              <p className="text-sm text-foreground/60 mb-6">{plan.description}</p>

              {/* Price */}
              <div className="mb-6">
                <span className="text-5xl font-bold gradient-text">{plan.price}</span>
                {plan.period && <span className="text-foreground/60 text-sm">{plan.period}</span>}
              </div>

              {/* CTA Button */}
              <button
                className={`w-full py-3 rounded-lg font-semibold transition-all duration-300 mb-8 ${
                  plan.featured
                    ? 'bg-gradient-to-r from-[#0AB6BC] to-[#045C43] text-black hover:shadow-lg hover:shadow-[#0AB6BC]/50 hover:-translate-y-1'
                    : 'bg-slate-900/50 text-foreground hover:bg-slate-800'
                }`}
              >
                {plan.cta}
              </button>

              {/* Divider */}
              <div className="border-b border-slate-800/50 mb-6" />

              {/* Features list */}
              <div className="space-y-4">
                {plan.features.map((feature, featureIdx) => (
                  <div key={featureIdx} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-[#0AB6BC] flex-shrink-0 mt-0.5" />
                    <span className="text-foreground/80 text-sm">{feature}</span>
                  </div>
                ))}
              </div>

              {/* Glow effect for featured plan */}
              {plan.featured && (
                <div className="absolute inset-0 rounded-2xl opacity-0 hover:opacity-100 transition-opacity duration-300 pointer-events-none" style={{ background: 'radial-gradient(circle at 50% 50%, rgba(10, 182, 188, 0.1) 0%, transparent 70%)' }} />
              )}
            </div>
          ))}
        </div>

        {/* Additional info */}
        <div className="text-center mt-12">
          <p className="text-foreground/60 mb-4">All plans include a 7-day free trial</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center text-sm">
            {['30-day money-back guarantee', 'Cancel anytime', 'No credit card required'].map((item, idx) => (
              <div key={idx} className="flex items-center justify-center gap-2">
                <Check className="w-4 h-4 text-[#0AB6BC]" />
                <span className="text-foreground/70">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
