'use client'

import { useState } from 'react'
import { Download, RotateCcw, Sun, Moon } from 'lucide-react'

export default function LogoPreview() {
  const [previewMode, setPreviewMode] = useState<'light' | 'dark'>('dark')
  const [showLocked, setShowLocked] = useState(true)

  return (
    <section className="relative py-20 overflow-hidden">
      {/* Spotlight gradient */}
      <div className="absolute inset-0 gradient-spotlight-blue" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">AI-Generated <span className="gradient-text">Logo Design</span></h2>
          <p className="text-lg text-foreground/60">Professional logos that match your brand identity</p>
        </div>

        {/* Logo preview container */}
        <div className="rounded-3xl p-12 sm:p-16 mb-8 border" style={{ background: 'rgba(10, 10, 10, 0.7)', backdropFilter: 'blur(10px)', borderColor: 'rgba(10, 182, 188, 0.1)' }}>
          {/* Preview background toggle */}
          <div className="flex justify-between items-center mb-8">
            <span className="text-sm text-foreground/70">Preview</span>
            <div className="flex gap-2">
              <button
                onClick={() => setPreviewMode('dark')}
                className={`p-2 rounded-lg transition-all duration-200 ${
                  previewMode === 'dark'
                    ? 'bg-[#0AB6BC]/20 text-[#0AB6BC]'
                    : 'bg-slate-900/50 text-foreground/50'
                }`}
              >
                <Moon className="w-4 h-4" />
              </button>
              <button
                onClick={() => setPreviewMode('light')}
                className={`p-2 rounded-lg transition-all duration-200 ${
                  previewMode === 'light'
                    ? 'bg-[#0AB6BC]/20 text-[#0AB6BC]'
                    : 'bg-slate-900/50 text-foreground/50'
                }`}
              >
                <Sun className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Logo display */}
          <div
            className={`min-h-96 rounded-2xl flex items-center justify-center mb-8 transition-all duration-300 ${
              previewMode === 'dark'
                ? 'bg-gradient-to-br from-slate-900/50 to-black'
                : 'bg-gradient-to-br from-slate-50 to-white'
            }`}
          >
            <div className="animate-blur-clear">
              <svg viewBox="0 0 200 200" className="w-40 h-40 sm:w-56 sm:h-56">
                <defs>
                  <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#0AB6BC" />
                    <stop offset="100%" stopColor="#045C43" />
                  </linearGradient>
                </defs>
                {/* Geometric logo design */}
                <circle cx="100" cy="100" r="95" fill="none" stroke="url(#logoGradient)" strokeWidth="2" />
                <circle cx="100" cy="100" r="75" fill="none" stroke="url(#logoGradient)" strokeWidth="1.5" opacity="0.5" />
                <path d="M 100 50 Q 150 100 100 150 Q 50 100 100 50" fill="url(#logoGradient)" opacity="0.9" />
                <circle cx="100" cy="100" r="20" fill={previewMode === 'dark' ? '#000000' : '#ffffff'} />
              </svg>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3">
            <button className="flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-slate-900/50 hover:bg-slate-800 transition-colors duration-200 text-foreground">
              <RotateCcw className="w-4 h-4" />
              Regenerate Logo
            </button>
            <button
              onClick={() => setShowLocked(!showLocked)}
              className={`flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-lg transition-all duration-200 ${
                showLocked
                  ? 'bg-slate-900/50 text-foreground/50 cursor-not-allowed opacity-60'
                  : 'bg-gradient-to-r from-[#0AB6BC] to-[#045C43] text-black font-semibold hover:shadow-lg hover:shadow-[#0AB6BC]/50'
              }`}
              disabled={showLocked}
            >
              <Download className="w-4 h-4" />
              Download PNG
            </button>
          </div>

          {showLocked && (
            <p className="text-xs text-foreground/50 text-center mt-4">💎 Download available on Pro plan</p>
          )}
        </div>

        {/* Feature highlights */}
        <div className="grid md:grid-cols-3 gap-4">
          {[
            { title: 'Vector Format', desc: 'Scalable to any size' },
            { title: 'Multiple Variations', desc: '10+ design options' },
            { title: 'Brand Guidelines', desc: 'Usage documentation' },
          ].map((feature, idx) => (
            <div key={feature.title} className="rounded-xl p-4 text-center animate-fade-up border" style={{ animationDelay: `${idx * 100}ms`, background: 'rgba(10, 10, 10, 0.7)', backdropFilter: 'blur(10px)', borderColor: 'rgba(10, 182, 188, 0.1)' }}>
              <p className="font-semibold text-foreground mb-1">{feature.title}</p>
              <p className="text-sm text-foreground/60">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
