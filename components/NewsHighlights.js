"use client";

import { useState, useEffect, useRef } from 'react';

export default function NewsHighlights({ newsItems = [] }) {
  const [scrollPosition, setScrollPosition] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const containerRef = useRef(null);
  const contentRef = useRef(null);

  // Default news items if none provided from backend
  const defaultNewsItems = [
    {
      id: 1,
      title: "NAAC Grade 'A+' Accreditation Achieved with CGPA 3.42",
      category: "Achievement",
      date: "2024",
      priority: 1,
      type: "breaking"
    },
    {
      id: 2,
      title: "New Advanced Science Laboratory Inaugurated",
      category: "Infrastructure", 
      date: "Dec 2024",
      priority: 2,
      type: "featured"
    },
    {
      id: 3,
      title: "Annual Sports Day Celebration - Over 500 Students Participated",
      category: "Events",
      date: "Jan 2025",
      priority: 3,
      type: "event"
    },
    {
      id: 4,
      title: "Research Paper Published in International Journal by Faculty",
      category: "Research",
      date: "Jan 2025",
      priority: 1,
      type: "academic"
    },
    {
      id: 5,
      title: "Student Placement Drive - 95% Success Rate Achieved",
      category: "Placements",
      date: "Jan 2025",
      priority: 2,
      type: "success"
    },
    {
      id: 6,
      title: "Cultural Fest 'Rangoli 2025' Successfully Organized",
      category: "Cultural",
      date: "Feb 2025",
      priority: 3,
      type: "event"
    },
    {
      id: 7,
      title: "Guest Lecture by Eminent Professor from IIT Mumbai",
      category: "Academic",
      date: "Feb 2025",
      priority: 2,
      type: "academic"
    },
    {
      id: 8,
      title: "College Website Redesign and Digital Transformation Launched",
      category: "Technology",
      date: "Feb 2025",
      priority: 1,
      type: "featured"
    },
    {
      id: 9,
      title: "Library Digital Resources Expanded - 10,000+ E-books Added",
      category: "Academic",
      date: "Feb 2025",
      priority: 2,
      type: "academic"
    },
    {
      id: 10,
      title: "Student Scholarship Program - 50 Students Benefited",
      category: "Scholarship",
      date: "Mar 2025",
      priority: 1,
      type: "success"
    }
  ];

  const displayItems = newsItems.length > 0 ? newsItems : defaultNewsItems;

  // Continuous horizontal ticker animation
  useEffect(() => {
    if (displayItems.length <= 1 || isPaused || !contentRef.current) return;
    
    const scrollSpeed = 1.5;
    let animationId;
    
    const animate = () => {
      setScrollPosition((prev) => {
        // Calculate actual content width for seamless loop
        const contentWidth = contentRef.current?.scrollWidth || 0;
        const visibleWidth = containerRef.current?.clientWidth || 0;
        
        // Reset when we've scrolled through all content
        if (prev >= contentWidth / 2) {
          return 0;
        }
        
        return prev + scrollSpeed;
      });
      
      animationId = requestAnimationFrame(animate);
    };
    
    // Start animation after a brief delay
    const startDelay = setTimeout(() => {
      if (containerRef.current && contentRef.current) {
        animationId = requestAnimationFrame(animate);
      }
    }, 300);
    
    return () => {
      clearTimeout(startDelay);
      if (animationId) {
        cancelAnimationFrame(animationId);
      }
    };
  }, [displayItems.length, isPaused]);

  // Duplicate items for seamless loop
  const duplicatedItems = [...displayItems, ...displayItems];

  // Navigation handlers
  const handlePrevious = () => {
    setScrollPosition((prev) => {
      const itemWidth = 600; // Approximate item width
      const newPos = Math.max(0, prev - itemWidth);
      return newPos;
    });
    setIsPaused(true);
    setTimeout(() => setIsPaused(false), 3000);
  };

  const handleNext = () => {
    setScrollPosition((prev) => {
      const itemWidth = 600; // Approximate item width
      const totalWidth = (itemWidth * displayItems.length);
      const newPos = Math.min(totalWidth, prev + itemWidth);
      return newPos;
    });
    setIsPaused(true);
    setTimeout(() => setIsPaused(false), 3000);
  };

  const handleTogglePause = () => {
    setIsPaused(!isPaused);
  };

  return (
    <section className="relative w-full bg-white shadow-lg overflow-visible news-highlights-border">
      <div className="flex flex-row items-stretch h-12 sm:h-14 md:h-16 relative z-10">
        {/* Left Section - Red Background with News Highlights Label */}
        <div className="bg-gradient-to-r from-red-600 to-red-700 flex-shrink-0 px-2 py-2 sm:px-4 sm:py-0 sm:px-6 flex items-center justify-center shadow-lg relative overflow-hidden h-full">
          {/* Animated Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent transform -skew-x-12 animate-pulse"></div>
          </div>
          
          <div className="relative z-10 flex items-center gap-1 sm:gap-2 md:gap-3 w-full justify-center sm:justify-start">
            {/* Speaker Icon */}
            <div className="bg-white/20 backdrop-blur-sm rounded-lg p-1 sm:p-1.5 md:p-2 flex items-center justify-center flex-shrink-0">
              <svg className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 text-white animate-pulse" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M9.383 3.076A1 1 0 0110 4v12a1 1 0 01-1.707.707L4.586 13H2a1 1 0 01-1-1V8a1 1 0 011-1h2.586l3.707-3.707a1 1 0 011.09-.217zM14.657 2.929a1 1 0 011.414 0A9.972 9.972 0 0119 10a9.972 9.972 0 01-2.929 7.071 1 1 0 01-1.414-1.414A7.971 7.971 0 0017 10c0-2.21-.894-4.208-2.343-5.657a1 1 0 010-1.414zm-2.829 2.828a1 1 0 011.415 0A5.983 5.983 0 0115 10a5.984 5.984 0 01-1.757 4.243 1 1 0 01-1.415-1.415A3.984 3.984 0 0013 10a3.983 3.983 0 00-1.172-2.828 1 1 0 010-1.415z" clipRule="evenodd"/>
              </svg>
            </div>
            
            {/* News Highlights Text */}
            <span className="text-white font-bold text-[9px] sm:text-xs md:text-sm lg:text-base tracking-wide uppercase whitespace-nowrap">
              <span className="hidden sm:inline">News Highlights</span>
              <span className="sm:hidden">News</span>
            </span>
            
            {/* Double Arrow - Hidden on mobile */}
            <div className="hidden sm:flex items-center text-white">
              <svg className="w-3 h-3 md:w-4 md:h-4 animate-pulse" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd"/>
              </svg>
              <svg className="w-3 h-3 md:w-4 md:h-4 animate-pulse ml-0.5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd"/>
              </svg>
            </div>
          </div>
        </div>

        {/* Main Section - Theme Gold/Orange Background with Scrolling News */}
        <div 
          ref={containerRef}
          className="flex-1 bg-gradient-to-r from-[#FFAE50] via-[#FFB862] to-[#FFAE50] overflow-hidden relative h-full"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setTimeout(() => setIsPaused(false), 2000)}
        >
          {/* Gradient Overlays for Smooth Fade */}
          <div className="absolute left-0 top-0 bottom-0 w-6 sm:w-12 md:w-16 bg-gradient-to-r from-[#FFAE50] to-transparent z-10 pointer-events-none"></div>
          <div className="absolute right-0 top-0 bottom-0 w-6 sm:w-12 md:w-16 bg-gradient-to-l from-[#FFAE50] to-transparent z-10 pointer-events-none"></div>
          
          {/* Animated Background Pattern */}
          <div className="absolute inset-0 opacity-5">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent transform -skew-x-12"></div>
          </div>
          
          {/* Scrolling Content */}
          <div 
            ref={contentRef}
            className="flex items-center h-full whitespace-nowrap will-change-transform"
            style={{ 
              transform: `translateX(-${scrollPosition}px)`,
              transition: 'none'
            }}
          >
            {duplicatedItems.map((item, index) => (
              <div 
                key={`${item.id}-${index}`} 
                className="flex items-center gap-2 sm:gap-4 md:gap-6 px-2 sm:px-4 md:px-6 lg:px-8 flex-shrink-0 h-full"
              >
                {/* News Title - White Text */}
                <span className="text-white font-bold text-[9px] sm:text-xs md:text-sm lg:text-base tracking-wide hover:text-[#FFF5E6] transition-colors duration-300 drop-shadow-lg">
                  {item.title}
                </span>
                
                {/* Separator - Hidden on mobile */}
                <div className="hidden sm:flex items-center gap-0.5 md:gap-1">
                  <div className="w-1 h-1 sm:w-1.5 sm:h-1.5 bg-[#FFE5B4] rounded-full animate-pulse"></div>
                  <div className="w-0.5 h-0.5 sm:w-1 sm:h-1 bg-white rounded-full opacity-60"></div>
                  <div className="w-0.5 h-0.5 sm:w-1 sm:h-1 bg-white rounded-full opacity-40"></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Section - Blue Background with Navigation Controls - Hidden on Mobile */}
        <div className="hidden sm:flex bg-gradient-to-r from-[#0097B2] via-[#0085A3] to-[#0097B2] flex-shrink-0 px-2 sm:px-3 md:px-4 items-center justify-center gap-1.5 sm:gap-2 md:gap-3 shadow-lg relative overflow-hidden h-full">
          {/* Animated Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent transform -skew-x-12 animate-pulse"></div>
          </div>
          
          <div className="relative z-10 flex items-center gap-1.5 sm:gap-2 md:gap-3 w-full justify-center">
            {/* Previous Button */}
            <button
              onClick={handlePrevious}
              className="text-white hover:text-[#FFE5B4] transition-colors duration-200 p-1.5 sm:p-1.5 md:p-2 hover:bg-white/20 rounded-lg active:scale-95 touch-manipulation min-w-[36px] min-h-[36px] flex items-center justify-center"
              aria-label="Previous news"
            >
              <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            
            {/* Pause/Play Button */}
            <button
              onClick={handleTogglePause}
              className="text-white hover:text-[#FFE5B4] transition-colors duration-200 p-1.5 sm:p-1.5 md:p-2 hover:bg-white/20 rounded-lg active:scale-95 touch-manipulation min-w-[36px] min-h-[36px] flex items-center justify-center"
              aria-label={isPaused ? "Play news ticker" : "Pause news ticker"}
            >
              {isPaused ? (
                <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 md:w-5 md:h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd"/>
                </svg>
              ) : (
                <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 md:w-5 md:h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zM7 8a1 1 0 012 0v4a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v4a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd"/>
                </svg>
              )}
            </button>
            
            {/* Next Button */}
            <button
              onClick={handleNext}
              className="text-white hover:text-[#FFE5B4] transition-colors duration-200 p-1.5 sm:p-1.5 md:p-2 hover:bg-white/20 rounded-lg active:scale-95 touch-manipulation min-w-[36px] min-h-[36px] flex items-center justify-center"
              aria-label="Next news"
            >
              <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
