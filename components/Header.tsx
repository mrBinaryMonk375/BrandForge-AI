'use client'

import { useState, useEffect } from 'react'
import { Menu, X, Moon, Sun } from 'lucide-react'
import { useTheme } from 'next-themes'

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <header className="fixed top-0 w-full z-50 backdrop-blur-md border-b border-slate-800/50" style={{ background: 'rgba(10, 10, 10, 0.7)', backdropFilter: 'blur(10px)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#0AB6BC] to-[#045C43] flex items-center justify-center">
              <span className="text-white font-bold text-lg">B</span>
            </div>
            <span className="hidden sm:inline font-bold text-lg gradient-text">BrandForge AI</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex gap-8">
            {['Home', 'Features', 'Pricing', 'Dashboard'].map((item) => (
              <a
                key={item}
                href="#"
                className="text-sm text-foreground/70 hover:text-foreground transition-colors duration-200"
              >
                {item}
              </a>
            ))}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-4">
            {/* Theme toggle */}
            {mounted && (
              <button
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                className="p-2 hover:bg-white/10 rounded-lg transition-colors duration-200"
              >
                {theme === 'dark' ? (
                  <Sun className="w-5 h-5 text-amber-400" />
                ) : (
                  <Moon className="w-5 h-5 text-slate-600" />
                )}
              </button>
            )}

            {/* CTA Button */}
            <button className="hidden sm:block px-6 py-2 rounded-full bg-gradient-to-r from-[#0AB6BC] to-[#045C43] text-black font-semibold text-sm hover:shadow-lg hover:shadow-[#0AB6BC]/50 transition-all duration-300 hover:-translate-y-0.5">
              Generate Brand
            </button>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 hover:bg-white/10 rounded-lg transition-colors duration-200"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <nav className="md:hidden pb-4 border-t border-slate-800/50">
            <div className="flex flex-col gap-3 pt-4">
              {['Home', 'Features', 'Pricing', 'Dashboard'].map((item) => (
                <a
                  key={item}
                  href="#"
                  className="text-sm text-foreground/70 hover:text-foreground transition-colors duration-200 py-2"
                >
                  {item}
                </a>
              ))}
              <button className="w-full px-6 py-2 rounded-full bg-gradient-to-r from-[#0AB6BC] to-[#045C43] text-black font-semibold text-sm hover:shadow-lg hover:shadow-[#0AB6BC]/50 transition-all duration-300 mt-4">
                Generate Brand
              </button>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
