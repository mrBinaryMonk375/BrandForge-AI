'use client'

import { useState, useEffect } from 'react'
import { Menu, X, Moon, Sun, Copy, Heart, Bookmark, Check, Download } from 'lucide-react'
import { useTheme } from 'next-themes'
import Header from '@/components/Header'
import Hero from '@/components/Hero'
import GeneratedNames from '@/components/GeneratedNames'
import LogoPreview from '@/components/LogoPreview'
import BrandTools from '@/components/BrandTools'
import HowItWorks from '@/components/HowItWorks'
import UseCases from '@/components/UseCases'
import Pricing from '@/components/Pricing'
import EmailCapture from '@/components/EmailCapture'
import Footer from '@/components/Footer'

export default function Home() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <div className="min-h-screen bg-black overflow-hidden relative">
      <Header />
      <main className="relative z-10">
        <Hero />
        <GeneratedNames />
        <LogoPreview />
        <BrandTools />
        <HowItWorks />
        <UseCases />
        <Pricing />
        <EmailCapture />
      </main>
      <Footer />
    </div>
  )
}
