'use client'

import { useState } from 'react'
import { Mail, Send } from 'lucide-react'

export default function EmailCapture() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setSubmitted(true)
      setTimeout(() => {
        setEmail('')
        setSubmitted(false)
      }, 3000)
    }
  }

  return (
    <section className="relative py-20 overflow-hidden">
      {/* Radial spotlight in background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#0AB6BC]/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl p-12 text-center animate-fade-up border" style={{ background: 'rgba(10, 10, 10, 0.7)', backdropFilter: 'blur(10px)', borderColor: 'rgba(10, 182, 188, 0.1)' }}>
          {/* Header */}
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Want Even More <span className="gradient-text">Creative Ideas?</span>
          </h2>

          <p className="text-lg text-foreground/70 mb-8">
            Get 20+ exclusive brand name ideas delivered to your inbox plus weekly branding tips.
          </p>

          {/* Form */}
          {!submitted ? (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
              <div className="flex-1 relative">
                <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-foreground/40" />
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full pl-12 pr-4 py-3 rounded-full bg-slate-900/50 border border-slate-800 text-foreground placeholder-foreground/40 focus:outline-none focus:border-[#0AB6BC]/50 focus:ring-2 focus:ring-[#0AB6BC]/20 transition-all duration-300"
                />
              </div>
              <button
                type="submit"
                className="flex items-center justify-center gap-2 px-8 py-3 rounded-full bg-gradient-to-r from-[#0AB6BC] to-[#045C43] text-black font-semibold whitespace-nowrap hover:shadow-lg hover:shadow-[#0AB6BC]/50 transition-all duration-300 hover:-translate-y-1"
              >
                <Send className="w-4 h-4" />
                Subscribe
              </button>
            </form>
          ) : (
            <div className="py-4">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-green-500/20 mb-4">
                <svg className="w-6 h-6 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </div>
              <p className="text-lg font-semibold text-foreground">Thank you for subscribing!</p>
              <p className="text-sm text-foreground/60">Check your inbox for exclusive brand ideas.</p>
            </div>
          )}

          {/* Subtext */}
          <p className="text-xs text-foreground/50 mt-6">
            We respect your privacy. Unsubscribe at any time.
          </p>
        </div>
      </div>
    </section>
  )
}
