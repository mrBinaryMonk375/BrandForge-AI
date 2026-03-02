'use client'

import { Globe, Share2, Palette, Type, Download, Check, X } from 'lucide-react'

const tools = [
  {
    title: 'Domain Availability',
    icon: Globe,
    items: ['.com', '.ai', '.io'],
    details: [
      { domain: 'brandname.com', available: true },
      { domain: 'brandname.ai', available: true },
      { domain: 'brandname.io', available: false },
    ],
  },
  {
    title: 'Social Usernames',
    icon: Share2,
    items: ['Twitter', 'Instagram', 'LinkedIn'],
    details: [
      { platform: '@brandname', available: true },
      { platform: '@brandname_ai', available: true },
      { platform: '@brand.name', available: false },
    ],
  },
  {
    title: 'Color Palette',
    icon: Palette,
    items: ['Primary', 'Secondary', 'Accent'],
    colors: ['#0AB6BC', '#045C43', '#021823'],
  },
  {
    title: 'Typography',
    icon: Type,
    items: ['Heading Font', 'Body Font', 'Accent Font'],
    fonts: ['Inter Bold', 'Inter Regular', 'JetBrains Mono'],
  },
]

export default function BrandTools() {
  return (
    <section className="relative py-20 overflow-hidden">
      {/* Spotlight gradient */}
      <div className="absolute inset-0 gradient-spotlight-green" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">Complete <span className="gradient-text">Brand Tools</span></h2>
          <p className="text-lg text-foreground/60">Everything you need for a cohesive brand identity</p>
        </div>

        {/* Tools grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {tools.map((tool, toolIdx) => {
            const Icon = tool.icon
            return (
              <div
                key={tool.title}
                className="rounded-2xl p-8 animate-fade-up border"
                style={{ 
                  animationDelay: `${toolIdx * 100}ms`,
                  background: 'rgba(10, 10, 10, 0.7)',
                  backdropFilter: 'blur(10px)',
                  borderColor: 'rgba(10, 182, 188, 0.1)'
                }}
              >
                {/* Header */}
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#0AB6BC] to-[#045C43] flex items-center justify-center">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground">{tool.title}</h3>
                </div>

                {/* Content based on tool type */}
                {tool.title === 'Domain Availability' && (
                  <div className="space-y-3">
                    {tool.details?.map((detail: any) => (
                      <div key={detail.domain} className="flex items-center justify-between py-2 border-b border-slate-800/50">
                        <span className="text-foreground/80">{detail.domain}</span>
                        {detail.available ? (
                          <Check className="w-5 h-5 text-green-400" />
                        ) : (
                          <X className="w-5 h-5 text-red-400" />
                        )}
                      </div>
                    ))}
                  </div>
                )}

                {tool.title === 'Social Usernames' && (
                  <div className="space-y-3">
                    {tool.details?.map((detail: any) => (
                      <div key={detail.platform} className="flex items-center justify-between py-2 border-b border-slate-800/50">
                        <span className="text-foreground/80">{detail.platform}</span>
                        {detail.available ? (
                          <Check className="w-5 h-5 text-green-400" />
                        ) : (
                          <X className="w-5 h-5 text-red-400" />
                        )}
                      </div>
                    ))}
                  </div>
                )}

                {tool.title === 'Color Palette' && (
                  <div className="space-y-3">
                    {tool.colors?.map((color: string, idx: number) => (
                      <div key={color} className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg" style={{ backgroundColor: color }} />
                        <div>
                          <p className="text-sm text-foreground/80">{tool.items[idx]}</p>
                          <p className="text-xs text-foreground/50 font-mono">{color}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {tool.title === 'Typography' && (
                  <div className="space-y-3">
                    {tool.fonts?.map((font: string, idx: number) => (
                      <div key={font} className="py-2">
                        <p className="text-sm text-foreground/80 mb-1">{tool.items[idx]}</p>
                        <p className="text-lg font-semibold" style={{ fontFamily: font === 'JetBrains Mono' ? 'monospace' : 'sans-serif' }}>
                          {font}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )
          })}
        </div>

        {/* Download button */}
        <div className="text-center">
          <button className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-[#0AB6BC] to-[#045C43] text-black font-semibold hover:shadow-lg hover:shadow-[#0AB6BC]/50 transition-all duration-300 hover:-translate-y-1">
            <Download className="w-5 h-5" />
            Download Brand Kit
          </button>
        </div>
      </div>
    </section>
  )
}
