'use client'

import { useState, useEffect } from 'react'
import { Sparkles } from 'lucide-react'

const placeholders = [
  'Try: AI Fitness App',
  'Try: FinTech for Students',
  'Try: SaaS for Creators',
]

export default function Hero() {
  const [placeholder, setPlaceholder] = useState(placeholders[0])
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % placeholders.length)
      setPlaceholder(placeholders[(index + 1) % placeholders.length])
    }, 4000)

    return () => clearInterval(interval)
  }, [index])

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Gradient overlay for better content readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/60 z-1" />

      {/* Gradient spotlight background */}
      <div className="absolute inset-0 gradient-spotlight-hero z-0" />

      {/* Animated floating logo mockups */}
      <div className="absolute inset-0 opacity-20 z-0">
        <div className="absolute top-20 left-10 w-32 h-32 rounded-2xl bg-gradient-to-br from-[#0AB6BC] to-[#045C43] opacity-10 blur-3xl animate-float" />
        <div className="absolute bottom-32 right-10 w-40 h-40 rounded-2xl bg-gradient-to-br from-[#045C43] to-[#0AB6BC] opacity-10 blur-3xl animate-float" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/3 right-1/4 w-24 h-24 rounded-full bg-[#0AB6BC] opacity-5 blur-2xl animate-float" style={{ animationDelay: '2s' }} />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8 animate-fade-in border" style={{ background: 'rgba(10, 10, 10, 0.7)', backdropFilter: 'blur(10px)', borderColor: 'rgba(10, 182, 188, 0.1)' }}>
          <Sparkles className="w-4 h-4 text-[#0AB6BC]" />
          <span className="text-sm text-foreground/80">AI-Powered Brand Generation</span>
        </div>

        {/* Headline */}
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 animate-fade-up text-balance leading-tight">
          Forge Powerful Startup <span className="gradient-text">Names & Logos</span> in Seconds
        </h1>

        {/* Subheading */}
        <p className="text-lg sm:text-xl text-foreground/70 mb-8 animate-fade-up max-w-2xl mx-auto text-pretty" style={{ animationDelay: '100ms' }}>
          Generate brand names, logos, taglines, and full brand kits instantly. Your complete brand identity powered by AI.
        </p>

        {/* Input and Button */}
        <div className="flex flex-col sm:flex-row gap-3 max-w-2xl mx-auto mb-12 animate-fade-up" style={{ animationDelay: '200ms' }}>
          <input
            type="text"
            placeholder={placeholder}
            className="flex-1 px-6 py-4 rounded-full bg-slate-900/50 border border-slate-800 text-foreground placeholder-foreground/40 focus:outline-none focus:border-[#0AB6BC]/50 focus:ring-2 focus:ring-[#0AB6BC]/20 transition-all duration-300"
          />
          <button className="px-8 py-4 rounded-full bg-gradient-to-r from-[#0AB6BC] to-[#045C43] text-black font-semibold hover:shadow-lg hover:shadow-[#0AB6BC]/50 transition-all duration-300 hover:-translate-y-1 whitespace-nowrap">
            Generate Brand
          </button>
        </div>

        {/* Trust indicators */}
        <div className="animate-fade-up text-sm text-foreground/50" style={{ animationDelay: '300ms' }}>
          <p>✨ Trusted by 10,000+ founders • Free tier available</p>
        </div>
      </div>
    </section>
  )
}
