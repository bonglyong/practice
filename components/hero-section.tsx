"use client"

import { Button } from "@/components/ui/button"
import { ChevronDown } from "lucide-react"
import { useState, useEffect } from "react"

export function HeroSection() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [isMobile, setIsMobile] = useState(false)
  
  // 대표적인 도시 이미지들
  const backgroundImages = [
    '/images/cities/london.jpg',
    '/images/cities/paris.jpg',
    '/images/cities/new-york.jpg',
    '/images/cities/tokyo.jpg',
    '/images/cities/sydney.jpg',
    '/images/cities/barcelona.jpg',
    '/images/cities/berlin.jpg',
    '/images/cities/amsterdam.jpg'
  ]

  // 모바일 감지
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }
    
    checkMobile()
    window.addEventListener('resize', checkMobile)
    
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  // 배경 이미지 자동 순환 (5초마다)
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % backgroundImages.length)
    }, 5000)
    
    return () => clearInterval(interval)
  }, [])

  const scrollToContent = () => {
    window.scrollTo({
      top: window.innerHeight,
      behavior: "smooth",
    })
  }

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background image with smooth transition */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-all duration-1000 ease-in-out"
        style={{
          backgroundImage: `url('${backgroundImages[currentImageIndex]}')`,
          backgroundAttachment: isMobile ? 'scroll' : 'fixed',
        }}
      />
      {/* Overlay for better text readability */}
      <div className="absolute inset-0 bg-black/50" />

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 text-balance animate-fade-in-up text-white drop-shadow-lg">
          여행 가이드 서비스
        </h1>
        <p className="text-xl md:text-2xl lg:text-3xl text-white/90 mb-8 text-balance animate-fade-in-up animation-delay-200 drop-shadow-md">
          디지털 노마드를 위한 완벽한 도시 찾기
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12 animate-fade-in-up animation-delay-400">
          <Button size="lg" className="text-lg px-8 py-6 rounded-full bg-white/20 hover:bg-white/30 text-white border border-white/30 backdrop-blur-sm" onClick={scrollToContent}>
            도시 탐색하기
          </Button>
          <p className="text-sm text-white/80">30개 도시 • 8개 대륙</p>
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={scrollToContent}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce cursor-pointer bg-transparent border-none"
        aria-label="Scroll down"
      >
        <ChevronDown className="w-8 h-8 text-white/80" />
      </button>
    </section>
  )
}
