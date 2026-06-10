'use client'

import { useState, useEffect, useCallback } from 'react'
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'

/* ─── Journal Logos (inline SVG, accurate) ─── */
function SintaLogo() {
  return (
    <div className="flex items-center gap-1.5">
      <div className="w-8 h-8 rounded-full bg-[#003d82] flex items-center justify-center flex-shrink-0">
        <svg viewBox="0 0 32 32" width="18" height="18" fill="none">
          <path d="M8 24 Q16 8 24 24" stroke="white" strokeWidth="3" strokeLinecap="round" fill="none"/>
        </svg>
      </div>
      <span className="font-black text-[#003d82] text-xl tracking-wide">sinta</span>
    </div>
  )
}

function ScopusLogo() {
  return (
    <div className="flex items-center gap-0.5">
      <span style={{ fontFamily: 'Arial', fontWeight: 900, fontSize: '22px', color: '#e87722' }}>S</span>
      <span style={{ fontFamily: 'Arial', fontWeight: 700, fontSize: '20px', color: '#003366' }}>COPUS</span>
    </div>
  )
}

function EbscoLogo() {
  return (
    <span style={{ fontFamily: 'Arial Black, Arial', fontWeight: 900, fontSize: '22px', color: '#003087', letterSpacing: '-1px' }}>
      EBSCO
    </span>
  )
}

function IssnLogo() {
  return (
    <div className="flex flex-col items-center border-2 border-[#8b1a4a] rounded-sm px-2 py-0.5">
      <span className="font-black text-[#8b1a4a] text-base tracking-[0.15em] leading-tight">ISSN</span>
      <span className="text-[#8b1a4a] text-[7px] tracking-wider leading-tight">INTERNATIONAL</span>
    </div>
  )
}

function IsbnLogo() {
  return (
    <div className="flex flex-col items-start">
      <span className="font-black text-[#1a6634] text-xl tracking-widest leading-none">ISBN</span>
      <div className="flex gap-0.5 mt-1">
        {[1,0,1,1,0,1,0,1,1,0,1].map((v, i) => (
          <div key={i} className={`h-3.5 ${v ? 'w-1 bg-[#1a6634]' : 'w-0.5 bg-[#1a6634] opacity-40'}`} />
        ))}
      </div>
    </div>
  )
}

/* ─── Slide Data ─── */
const SLIDES = [
  {
    id: 0,
    title: 'JURNAL NASIONAL TERAKREDITASI',
    logo: <SintaLogo />,
    image: '/slide-sinta.png',
    overlay: 'from-[#001f4d]/80 via-[#003d82]/50 to-transparent',
  },
  {
    id: 1,
    title: 'PUBLIKASI JURNAL INTERNASIONAL',
    logo: <ScopusLogo />,
    image: '/slide-scopus.png',
    overlay: 'from-[#1a1a1a]/80 via-[#1a1a1a]/50 to-transparent',
  },
  {
    id: 2,
    title: 'PUBLIKASI JURNAL INTERNASIONAL',
    logo: <EbscoLogo />,
    image: '/slide-ebsco.png',
    overlay: 'from-[#001a40]/85 via-[#002060]/50 to-transparent',
  },
  {
    id: 3,
    title: 'PUBLIKASI JURNAL NASIONAL',
    logo: <IssnLogo />,
    image: '/slide-issn.png',
    overlay: 'from-[#1a0a10]/85 via-[#3d0e22]/50 to-transparent',
  },
  {
    id: 4,
    title: 'PENERBITAN & PERCETAKAN BUKU',
    logo: <IsbnLogo />,
    image: '/slide-isbn.png',
    overlay: 'from-[#0a1f0d]/85 via-[#1a4020]/50 to-transparent',
  },
]

/* ─── Single Card ─── */
function SlideCard({ slide, faded = false }: { slide: typeof SLIDES[0]; faded?: boolean }) {
  return (
    <div
      className={`relative rounded-2xl overflow-hidden h-64 flex-1 shadow-xl transition-all duration-500 ${faded ? 'opacity-75' : 'opacity-100'}`}
      style={{
        backgroundImage: `url(${slide.image})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className={`absolute inset-0 bg-gradient-to-t ${slide.overlay}`} />
      <div className="absolute inset-0 z-10 p-6 flex flex-col justify-between">
        <h2 className="text-white font-black text-2xl leading-tight uppercase drop-shadow-md">
          {slide.title}
        </h2>
        <div className="bg-white rounded-xl px-3 py-2 w-fit shadow-lg">
          {slide.logo}
        </div>
      </div>
    </div>
  )
}

/* ─── Hero Section ─── */
export default function HeroSection() {
  const [current, setCurrent] = useState(0)
  const [animating, setAnimating] = useState(false)

  const goTo = useCallback(
    (index: number) => {
      if (animating) return
      setAnimating(true)
      setCurrent(index)
      setTimeout(() => setAnimating(false), 400)
    },
    [animating]
  )

  const prev = () => goTo((current - 1 + SLIDES.length) % SLIDES.length)
  const next = () => goTo((current + 1) % SLIDES.length)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((c) => (c + 1) % SLIDES.length)
    }, 4000)
    return () => clearInterval(interval)
  }, [])

  const leftIdx = current
  const rightIdx = (current + 1) % SLIDES.length

  return (
    <section id="home" className="relative pt-6 pb-16 lg:py-32 px-4 sm:px-6 lg:px-8 bg-white overflow-hidden">
      {/* Decorative blobs — pushed behind content */}
      <div className="absolute top-0 right-0 w-72 lg:w-96 h-72 lg:h-96 rounded-full bg-cyan-50 opacity-60 translate-x-1/3 -translate-y-1/3 pointer-events-none -z-10" />
      <div className="absolute bottom-0 right-0 w-48 lg:w-64 h-48 lg:h-64 rounded-full bg-cyan-50 opacity-40 translate-x-1/4 translate-y-1/4 pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-5">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-foreground leading-tight">
              Mitra Akademik{' '}
              <span className="text-primary">Terpercaya</span> untuk Penelitian, Publikasi Ilmiah, dan Penerbitan Buku
            </h1>
            <p className="text-base lg:text-lg text-muted-foreground leading-relaxed">
              Kami siap mendampingi setiap tahapan penelitian Anda secara profesional, sistematis, dan terarah dengan pengalaman lebih dari satu dekade.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button className="bg-primary text-primary-foreground px-6 py-3 rounded-lg font-semibold hover:bg-orange-700 transition-colors flex items-center justify-center gap-2 text-sm sm:text-base">
                Mulai Konsultasi Sekarang
                <ArrowRight size={18} />
              </button>
              <button className="border-2 border-primary text-primary px-6 py-3 rounded-lg font-semibold hover:bg-orange-50 transition-colors text-sm sm:text-base">
                Pelajari Lebih Lanjut
              </button>
            </div>
          </div>

          {/* Mobile: Journal badge strip */}
          <div className="md:hidden flex flex-wrap gap-2 pt-2">
            {['SINTA', 'SCOPUS', 'EBSCO', 'ISSN', 'ISBN'].map((badge) => (
              <span key={badge} className="px-3 py-1.5 bg-foreground text-white text-xs font-bold rounded-full tracking-wider">
                {badge}
              </span>
            ))}
          </div>

          {/* Right – Carousel (desktop only) */}
          <div className="hidden md:block relative">
            <div className="relative flex items-stretch gap-3">
              {/* Prev */}
              <button
                onClick={prev}
                className="absolute left-0 top-1/2 -translate-y-1/2 z-20 -translate-x-1/2 bg-white shadow-lg rounded-full p-2 hover:bg-gray-100 transition-colors"
                aria-label="Previous"
              >
                <ChevronLeft size={20} className="text-gray-700" />
              </button>

              <SlideCard slide={SLIDES[leftIdx]} />
              <SlideCard slide={SLIDES[rightIdx]} faded />

              {/* Next */}
              <button
                onClick={next}
                className="absolute right-0 top-1/2 -translate-y-1/2 z-20 translate-x-1/2 bg-white shadow-lg rounded-full p-2 hover:bg-gray-100 transition-colors"
                aria-label="Next"
              >
                <ChevronRight size={20} className="text-gray-700" />
              </button>
            </div>

            {/* Dots */}
            <div className="flex justify-center gap-2 mt-5">
              {SLIDES.map((_, i) => (
                <button
                  key={i}
                  onClick={() => goTo(i)}
                  className={`rounded-full transition-all duration-300 ${
                    i === current
                      ? 'w-6 h-2.5 bg-primary'
                      : 'w-2.5 h-2.5 bg-gray-300 hover:bg-gray-400'
                  }`}
                  aria-label={`Slide ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 sm:gap-8 mt-10 lg:mt-16 pt-8 lg:pt-12 border-t border-border">
          <div className="text-center">
            <div className="text-2xl sm:text-4xl font-bold text-primary mb-1">1.099+</div>
            <p className="text-muted-foreground font-medium text-xs sm:text-base">Klien Terpercaya</p>
          </div>
          <div className="text-center">
            <div className="text-2xl sm:text-4xl font-bold text-primary mb-1">10+</div>
            <p className="text-muted-foreground font-medium text-xs sm:text-base">Tahun Pengalaman</p>
          </div>
          <div className="text-center">
            <div className="text-2xl sm:text-4xl font-bold text-primary mb-1">Ribuan</div>
            <p className="text-muted-foreground font-medium text-xs sm:text-base">Artikel Didampingi</p>
          </div>
        </div>
      </div>
    </section>
  )
}
