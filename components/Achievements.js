"use client";

import { useState, useEffect, useRef } from 'react';

export default function Achievements({ achievements = [] }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [imageErrors, setImageErrors] = useState({});
  const containerRef = useRef(null);

  // Default achievements if none provided from backend
  const defaultAchievements = [
    {
      id: 1,
      title: "NAAC Grade 'A+' Accreditation",
      description: "Achieved NAAC Grade 'A+' with CGPA 3.42, reflecting our commitment to quality education and continuous improvement.",
      image: null, // Will come from backend
      icon: "🏆",
      color: "from-[#0097B2] to-[#234E70]"
    },
    {
      id: 2,
      title: "Academic Excellence",
      description: "Consistently high academic performance with excellent results in university examinations and competitive exams.",
      image: null,
      icon: "⭐",
      color: "from-[#FFAE50] to-[#B6862C]"
    },
    {
      id: 3,
      title: "Placement Success",
      description: "Strong placement record with 95% success rate in student placement drives, connecting students with leading organizations.",
      image: null,
      icon: "👥",
      color: "from-[#0097B2] to-[#234E70]"
    },
    {
      id: 4,
      title: "Research & Publications",
      description: "Faculty members actively engaged in research with publications in international journals and presentations at conferences.",
      image: null,
      icon: "📄",
      color: "from-[#FFAE50] to-[#B6862C]"
    },
    {
      id: 5,
      title: "Infrastructure Development",
      description: "State-of-the-art laboratories, library, and facilities for enhanced learning and research activities.",
      image: null,
      icon: "🏗️",
      color: "from-[#0097B2] to-[#234E70]"
    },
    {
      id: 6,
      title: "Student Scholarships",
      description: "Comprehensive scholarship programs supporting deserving students and promoting educational accessibility.",
      image: null,
      icon: "💎",
      color: "from-[#FFAE50] to-[#B6862C]"
    }
  ];

  // Use backend data if provided, otherwise use defaults
  const displayAchievements = achievements.length > 0 ? achievements : defaultAchievements;

  // Auto-slide functionality
  useEffect(() => {
    if (isPaused || displayAchievements.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => {
        const nextIndex = prev + 1;
        if (nextIndex >= displayAchievements.length) {
          return 0;
        }
        return nextIndex;
      });
    }, 4000); // Change slide every 4 seconds

    return () => clearInterval(interval);
  }, [isPaused, displayAchievements.length]);

  const handlePrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? displayAchievements.length - 1 : prev - 1));
    setIsPaused(true);
    setTimeout(() => setIsPaused(false), 5000);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === displayAchievements.length - 1 ? 0 : prev + 1));
    setIsPaused(true);
    setTimeout(() => setIsPaused(false), 5000);
  };

  const handleDotClick = (index) => {
    setCurrentIndex(index);
    setIsPaused(true);
    setTimeout(() => setIsPaused(false), 5000);
  };

  const handleImageError = (achievementId) => {
    setImageErrors((prev) => ({ ...prev, [achievementId]: true }));
  };

  // Check if image should be displayed
  const shouldShowImage = (achievement) => {
    return achievement.image && !imageErrors[achievement.id] && achievement.image.trim() !== '';
  };

  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden h-full flex flex-col">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#234E70] to-[#0097B2] text-white px-4 py-3 flex-shrink-0">
        <div className="flex items-center space-x-2.5">
          <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
          </svg>
          <h3 className="text-sm font-bold tracking-wide">ACHIEVEMENTS & RECOGNITION</h3>
        </div>
      </div>

      {/* Carousel Container */}
      <div className="flex-1 relative overflow-hidden">
        {/* Scrollable Content */}
        <div 
          ref={containerRef}
          className="flex h-full transition-transform duration-500 ease-in-out"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          style={{ 
            transform: `translateX(-${currentIndex * 100}%)`,
            width: `${displayAchievements.length * 100}%`
          }}
        >
          {displayAchievements.map((achievement, index) => {
            const showImage = shouldShowImage(achievement);
            const achievementId = achievement.id || index;
            
            return (
              <div
                key={achievementId}
                className="flex-shrink-0 px-4 sm:px-5 md:px-6 py-4 sm:py-5 md:py-6"
                style={{ width: `${100 / displayAchievements.length}%` }}
              >
                <div className="h-full flex flex-col bg-gradient-to-br from-gray-50 to-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-lg transition-all duration-300">
                  {/* Image Container - Always visible */}
                  <div className="relative w-full h-48 sm:h-56 md:h-64 overflow-hidden flex-shrink-0">
                    {/* Background Image - Only if exists and valid */}
                    {showImage && (
                      <img
                        src={achievement.image}
                        alt={achievement.title || `Achievement ${index + 1}`}
                        className="absolute inset-0 w-full h-full object-cover"
                        onError={() => handleImageError(achievementId)}
                        loading="lazy"
                      />
                    )}
                    
                    {/* Fallback Gradient Background with Icon - Always visible when no image */}
                    {!showImage && (
                      <div 
                        className={`absolute inset-0 bg-gradient-to-br ${achievement.color || 'from-[#0097B2] to-[#234E70]'} flex items-center justify-center`}
                      >
                        <div className="text-center relative z-10">
                          <div className="text-6xl sm:text-7xl md:text-8xl opacity-90">
                            {achievement.icon || "🏆"}
                          </div>
                        </div>
                        <div className="absolute inset-0 bg-black/5"></div>
                      </div>
                    )}
                    
                    {/* Dark Overlay Gradient for Title Visibility */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent z-10"></div>
                    
                    {/* Title Overlay - Always visible at bottom */}
                    <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4 z-20">
                      <h4 className="text-white text-base sm:text-lg md:text-xl font-bold drop-shadow-[0_2px_10px_rgba(0,0,0,1)] line-clamp-2">
                        {achievement.title || `Achievement ${index + 1}`}
                      </h4>
                    </div>
                  </div>

                  {/* Description Section */}
                  <div className="flex-1 p-4 sm:p-5 flex flex-col justify-between min-h-0">
                    <p className="text-gray-700 text-xs sm:text-sm leading-relaxed font-normal mb-4 flex-1 overflow-y-auto">
                      {achievement.description || "No description available."}
                    </p>
                    
                    {/* Achievement Badge */}
                    <div className="flex items-center justify-center mt-auto">
                      <div className={`inline-flex items-center space-x-2 bg-gradient-to-r ${achievement.color || 'from-[#0097B2] to-[#234E70]'} text-white px-4 py-2 rounded-full shadow-md`}>
                        <span className="text-lg">{achievement.icon || "🏆"}</span>
                        <span className="text-xs sm:text-sm font-semibold">Achievement</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Navigation Arrows */}
        {displayAchievements.length > 1 && (
          <>
            <button
              onClick={handlePrevious}
              className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-[#0097B2] p-2 sm:p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 z-30 backdrop-blur-sm"
              aria-label="Previous achievement"
            >
              <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={handleNext}
              className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-[#0097B2] p-2 sm:p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 z-30 backdrop-blur-sm"
              aria-label="Next achievement"
            >
              <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </>
        )}

        {/* Dot Indicators */}
        {displayAchievements.length > 1 && (
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center space-x-2 z-30">
            {displayAchievements.map((_, index) => (
              <button
                key={index}
                onClick={() => handleDotClick(index)}
                className={`h-2 sm:h-2.5 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? 'bg-[#0097B2] w-6 sm:w-8'
                    : 'bg-gray-300 hover:bg-gray-400 w-2 sm:w-2.5'
                }`}
                aria-label={`Go to achievement ${index + 1}`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
