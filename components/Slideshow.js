"use client";

import { useState, useEffect } from 'react';

export default function Slideshow({ slides = [] }) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [touchStart, setTouchStart] = useState(null);
  const [touchEnd, setTouchEnd] = useState(null);
  const [isPlaying, setIsPlaying] = useState(true);
  
  // Professional college slides data
  const defaultSlides = [
    {
      id: 1,
      image: "/slider/1.jpg",
      title: "College Campus Entrance",
      description: "Welcome to our beautiful campus entrance with traditional decorations"
    },
    {
      id: 2,
      image: "/slider/2.jpg",
      title: "Main Academic Building",
      description: "Modern infrastructure providing quality education"
    },
    {
      id: 3,
      image: "/slider/3.jpg",
      title: "Swami Vivekanand Statue",
      description: "Honoring the great spiritual leader and philosopher Swami Vivekanand"
    },
    {
      id: 4,
      image: "/slider/4.jpg",
      title: "Award Ceremony",
      description: "Celebrating student achievements and excellence"
    },
    {
      id: 5,
      image: "/slider/5.jpg",
      title: "College Community",
      description: "Building strong relationships and academic excellence"
    }
  ];

  const displaySlides = slides.length > 0 ? slides : defaultSlides;

  // Auto-advance functionality
  useEffect(() => {
    if (!isPlaying) return;
    
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % displaySlides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [displaySlides.length, isPlaying]);

  // Touch handling for mobile swipe
  const minSwipeDistance = 50;

  const onTouchStart = (e) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (isLeftSwipe) {
      nextSlide();
    } else if (isRightSwipe) {
      prevSlide();
    }
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
    setIsPlaying(false);
    setTimeout(() => setIsPlaying(true), 2000);
  };

  const nextSlide = () => {
    setCurrentSlide((currentSlide + 1) % displaySlides.length);
    setIsPlaying(false);
    setTimeout(() => setIsPlaying(true), 2000);
  };

  const prevSlide = () => {
    setCurrentSlide(currentSlide === 0 ? displaySlides.length - 1 : currentSlide - 1);
    setIsPlaying(false);
    setTimeout(() => setIsPlaying(true), 2000);
  };

  return (
    <section 
      className="relative w-full h-64 sm:h-80 md:h-96 lg:h-[500px] xl:h-[600px] overflow-hidden shadow-2xl rounded-xl border border-gray-200 bg-white"
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
    >
      {/* Slides Container */}
      <div className="relative w-full h-full">
        {displaySlides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
              index === currentSlide ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
            }`}
          >
            {/* Image */}
            <div className="w-full h-full relative">
              <img
                src={slide.image}
                alt={slide.title}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'flex';
                }}
              />
              
              {/* Professional Fallback */}
              <div className="w-full h-full bg-gradient-to-br from-[#234E70] via-[#0097B2] to-[#B6862C] flex items-center justify-center text-white text-center p-8 hidden">
                <div className="max-w-md">
                  <div className="text-4xl mb-4">🏛️</div>
                  <div className="text-2xl font-bold mb-2">{slide.title}</div>
                  <div className="text-sm opacity-90">{slide.description}</div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Enhanced Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 sm:left-6 md:left-8 top-1/2 transform -translate-y-1/2 bg-gradient-to-r from-[#234E70]/90 to-[#0097B2]/90 hover:from-[#FFAE50] hover:to-[#B6862C] backdrop-blur-sm text-white p-2 sm:p-3 md:p-4 rounded-full transition-all duration-300 z-20 group shadow-lg border border-white/20"
        aria-label="Previous slide"
      >
        <svg className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 transition-transform group-hover:scale-110" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd"/>
        </svg>
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-4 sm:right-6 md:right-8 top-1/2 transform -translate-y-1/2 bg-gradient-to-r from-[#234E70]/90 to-[#0097B2]/90 hover:from-[#FFAE50] hover:to-[#B6862C] backdrop-blur-sm text-white p-2 sm:p-3 md:p-4 rounded-full transition-all duration-300 z-20 group shadow-lg border border-white/20"
        aria-label="Next slide"
      >
        <svg className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 transition-transform group-hover:scale-110" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd"/>
        </svg>
      </button>

      {/* Enhanced Slide Indicators */}
      <div className="absolute bottom-4 sm:bottom-6 md:bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2 sm:space-x-3 z-20">
        {displaySlides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-2 h-2 sm:w-3 sm:h-3 md:w-4 md:h-4 rounded-full transition-all duration-300 backdrop-blur-sm border border-white/20 ${
              index === currentSlide 
                ? 'bg-gradient-to-r from-[#FFAE50] to-[#B6862C] scale-125 shadow-lg shadow-[#FFAE50]/50' 
                : 'bg-white/60 hover:bg-white/80 hover:scale-110 hover:border-[#FFAE50]/50'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Enhanced Play/Pause Button */}
      <button
        onClick={() => setIsPlaying(!isPlaying)}
        className="absolute top-4 sm:top-6 right-4 sm:right-6 bg-gradient-to-r from-[#234E70]/90 to-[#0097B2]/90 hover:from-[#FFAE50] hover:to-[#B6862C] backdrop-blur-sm text-white p-2 sm:p-3 rounded-full transition-all duration-300 z-20 shadow-lg border border-white/20"
        aria-label={isPlaying ? "Pause slideshow" : "Play slideshow"}
      >
        {isPlaying ? (
          <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zM7 8a1 1 0 012 0v4a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v4a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd"/>
          </svg>
        ) : (
          <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd"/>
          </svg>
        )}
      </button>
    </section>
  );
}