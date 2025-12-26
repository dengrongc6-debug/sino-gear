import { useState, useEffect } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const Hero = () => {
  // Carousel Image Data
  const slides = [
    {
      image: '/jetour-traveler-sunset.jpg',
      title: 'JETOUR TRAVELER',
      link: '/vehicle/jetour-traveler',
    },
    {
      image: '/avita-06.jpg',
      title: 'AVITA 06',
      link: '/vehicle/avita-06',
    },
    {
      image: '/shenlan-s05.jpg',
      title: 'DEEPAL S05',
      link: '/vehicle/deepal-s05',
    },
    {
      image: '/tank-400.jpg',
      title: 'TANK 400',
      link: '/vehicle/tank-400',
    },
  ]

  // Current Carousel Index
  const [currentIndex, setCurrentIndex] = useState(0)

  // Next Slide
  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex === slides.length - 1 ? 0 : prevIndex + 1))
  }

  // Previous Slide
  const prevSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex === 0 ? slides.length - 1 : prevIndex - 1))
  }

  // Go to Specific Slide
  const goToSlide = (index: number) => {
    setCurrentIndex(index)
  }

  // Auto Carousel
  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide()
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Carousel Image Container */}
      <div className="absolute inset-0 w-full h-full">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 bg-cover bg-center bg-no-repeat transition-opacity duration-1000 ${
              index === currentIndex ? 'opacity-100' : 'opacity-0'
            }`}
            style={{
              backgroundImage: `url(${slide.image})`,
              filter: 'brightness(0.7)',
              zIndex: index === currentIndex ? 1 : 0,
            }}
          />
        ))}
      </div>
      
      {/* Content Overlay */}
      <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-6">
        {/* Main Slogan - Two lines to emphasize key points */}
        <div className="text-center">
          <h1 className="text-6xl md:text-8xl font-bold mb-2 tracking-wider">
            YOUR TRUSTED PARTNER
          </h1>
          <h2 className="text-2xl md:text-4xl font-semibold tracking-wide">
            IN GLOBAL AUTOMOTIVE EXPORT.
          </h2>
        </div>
        
        {/* CTA Button - Dynamically shows current model with link */}
        <a 
          href={slides[currentIndex].link} 
          className="inline-block bg-white text-black px-8 py-4 text-lg font-semibold uppercase tracking-wider hover:bg-gray-200 transition-colors mt-8"
        >
          {slides[currentIndex].title}
        </a>
      </div>
      
      {/* Carousel Navigation */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3 z-20">
        {slides.map((_, index) => (
          <button
            key={index}
            className={`w-3 h-3 rounded-full transition-all ${index === currentIndex ? 'bg-white w-6' : 'bg-gray-500 hover:bg-gray-300'}`}
            onClick={() => goToSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
      
      {/* Left and Right Arrows */}
      <button 
        className="absolute left-6 top-1/2 transform -translate-y-1/2 text-white hover:text-gray-300 transition-colors z-20"
        onClick={prevSlide}
        aria-label="Previous slide"
      >
        <ChevronLeft size={40} />
      </button>
      <button 
        className="absolute right-6 top-1/2 transform -translate-y-1/2 text-white hover:text-gray-300 transition-colors z-20"
        onClick={nextSlide}
        aria-label="Next slide"
      >
        <ChevronRight size={40} />
      </button>
    </section>
  )
}

export default Hero
