'use client'

import { Copy, Heart, Bookmark } from 'lucide-react'
import { useState } from 'react'

const brands = [
  {
    name: 'NeuralFlow',
    tagline: 'Intelligence in Motion',
    meaning: 'Neural + Data Flow',
    why: 'Modern, tech-forward, memorable phonetically',
  },
  {
    name: 'VortexAI',
    tagline: 'Harness the Power',
    meaning: 'Vortex + AI',
    why: 'Dynamic energy, suggests powerful algorithms',
  },
  {
    name: 'SynapseHub',
    tagline: 'Connect. Create. Scale.',
    meaning: 'Synapse + Hub',
    why: 'Implies connection and centralization',
  },
  {
    name: 'NovaStack',
    tagline: 'Build Tomorrow Today',
    meaning: 'Nova (new) + Stack',
    why: 'Suggests innovation and solid foundation',
  },
  {
    name: 'PulseAI',
    tagline: 'Feel the Rhythm',
    meaning: 'Pulse + AI',
    why: 'Conveys real-time, responsive technology',
  },
  {
    name: 'ZenithCore',
    tagline: 'Peak Performance',
    meaning: 'Zenith (peak) + Core',
    why: 'Premium positioning, suggests excellence',
  },
]

export default function GeneratedNames() {
  const [copied, setCopied] = useState<string | null>(null)
  const [liked, setLiked] = useState<Set<string>>(new Set())
  const [saved, setSaved] = useState<Set<string>>(new Set())

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text)
    setCopied(text)
    setTimeout(() => setCopied(null), 2000)
  }

  const toggleLike = (name: string) => {
    const newLiked = new Set(liked)
    if (newLiked.has(name)) {
      newLiked.delete(name)
    } else {
      newLiked.add(name)
    }
    setLiked(newLiked)
  }

  const toggleSave = (name: string) => {
    const newSaved = new Set(saved)
    if (newSaved.has(name)) {
      newSaved.delete(name)
    } else {
      newSaved.add(name)
    }
    setSaved(newSaved)
  }

  return (
    <section className="relative py-20 overflow-hidden">
      {/* Alternate gradient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#021823]/20 to-transparent" />
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-[#0AB6BC]/5 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">Generated <span className="gradient-text">Brand Names</span></h2>
          <p className="text-lg text-foreground/60 max-w-2xl mx-auto">Choose from AI-generated names that perfectly capture your startup's essence</p>
        </div>

        {/* Cards grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {brands.map((brand, idx) => (
            <div
              key={brand.name}
              className="group rounded-2xl p-6 animate-fade-up border transition-all duration-300 hover:border-primary/30"
              style={{ 
                animationDelay: `${idx * 100}ms`,
                background: 'rgba(10, 10, 10, 0.7)',
                backdropFilter: 'blur(10px)',
                borderColor: 'rgba(10, 182, 188, 0.1)'
              }}
            >
              {/* Brand name */}
              <div className="mb-4">
                <h3 className="text-2xl font-bold text-foreground mb-2">{brand.name}</h3>
                <p className="text-[#0AB6BC] font-semibold">{brand.tagline}</p>
              </div>

              {/* Details */}
              <div className="space-y-3 mb-6 pb-6 border-b border-slate-800/50">
                <div>
                  <p className="text-xs text-foreground/50 uppercase tracking-wider">Meaning</p>
                  <p className="text-sm text-foreground/80">{brand.meaning}</p>
                </div>
                <div>
                  <p className="text-xs text-foreground/50 uppercase tracking-wider">Why it works</p>
                  <p className="text-sm text-foreground/80">{brand.why}</p>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-2">
                <button
                  onClick={() => handleCopy(brand.name)}
                  className="flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-slate-900/50 hover:bg-slate-800 transition-colors duration-200 text-sm text-foreground/80 hover:text-foreground"
                >
                  <Copy className="w-4 h-4" />
                  {copied === brand.name ? 'Copied!' : 'Copy'}
                </button>
                <button
                  onClick={() => toggleLike(brand.name)}
                  className={`p-2 rounded-lg transition-colors duration-200 ${
                    liked.has(brand.name)
                      ? 'bg-red-500/20 text-red-400'
                      : 'bg-slate-900/50 text-foreground/80 hover:text-red-400'
                  }`}
                >
                  <Heart className="w-4 h-4" fill={liked.has(brand.name) ? 'currentColor' : 'none'} />
                </button>
                <button
                  onClick={() => toggleSave(brand.name)}
                  className={`p-2 rounded-lg transition-colors duration-200 ${
                    saved.has(brand.name)
                      ? 'bg-[#0AB6BC]/20 text-[#0AB6BC]'
                      : 'bg-slate-900/50 text-foreground/80 hover:text-[#0AB6BC]'
                  }`}
                >
                  <Bookmark className="w-4 h-4" fill={saved.has(brand.name) ? 'currentColor' : 'none'} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
