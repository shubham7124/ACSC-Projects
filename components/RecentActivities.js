"use client";

import { useState, useEffect, useRef } from 'react';

export default function RecentActivities({ activities = [] }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [imageErrors, setImageErrors] = useState({});
  const containerRef = useRef(null);

  // Default activities if none provided from backend
  const defaultActivities = [
    {
      id: 1,
      title: "Annual Sports Day Celebration",
      description: "Students participated enthusiastically in various sports events including athletics, cricket, and basketball competitions.",
      image: null,
      icon: "🏃",
      color: "from-[#0097B2] to-[#234E70]",
      date: "2024-12-15"
    },
    {
      id: 2,
      title: "Science Exhibition 2024",
      description: "Innovative science projects and models displayed by students showcasing their creativity and scientific knowledge.",
      image: null,
      icon: "🔬",
      color: "from-[#FFAE50] to-[#B6862C]",
      date: "2024-12-10"
    },
    {
      id: 3,
      title: "Cultural Fest 'Rangoli 2024'",
      description: "A vibrant celebration of culture with music, dance, drama, and art performances by talented students.",
      image: null,
      icon: "🎭",
      color: "from-[#0097B2] to-[#234E70]",
      date: "2024-12-05"
    },
    {
      id: 4,
      title: "Guest Lecture Series",
      description: "Eminent speakers from industry and academia shared insights on career development and academic excellence.",
      image: null,
      icon: "🎤",
      color: "from-[#FFAE50] to-[#B6862C]",
      date: "2024-11-28"
    },
    {
      id: 5,
      title: "Tree Plantation Drive",
      description: "Students and faculty came together to plant saplings, promoting environmental awareness and sustainability.",
      image: null,
      icon: "🌳",
      color: "from-[#0097B2] to-[#234E70]",
      date: "2024-11-20"
    },
    {
      id: 6,
      title: "Blood Donation Camp",
      description: "A successful blood donation camp organized in collaboration with local hospitals, saving lives through community service.",
      image: null,
      icon: "🩸",
      color: "from-[#FFAE50] to-[#B6862C]",
      date: "2024-11-15"
    }
  ];

  const displayActivities = activities.length > 0 ? activities : defaultActivities;

  useEffect(() => {
    if (isPaused || displayActivities.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => {
        const nextIndex = prev + 1;
        if (nextIndex >= displayActivities.length) {
          return 0;
        }
        return nextIndex;
      });
    }, 4000);

    return () => clearInterval(interval);
  }, [isPaused, displayActivities.length]);

  const handlePrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? displayActivities.length - 1 : prev - 1));
    setIsPaused(true);
    setTimeout(() => setIsPaused(false), 5000);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === displayActivities.length - 1 ? 0 : prev + 1));
    setIsPaused(true);
    setTimeout(() => setIsPaused(false), 5000);
  };

  const handleDotClick = (index) => {
    setCurrentIndex(index);
    setIsPaused(true);
    setTimeout(() => setIsPaused(false), 5000);
  };

  const handleImageError = (activityId) => {
    setImageErrors((prev) => ({ ...prev, [activityId]: true }));
  };

  const shouldShowImage = (activity) => {
    return activity.image && !imageErrors[activity.id] && activity.image.trim() !== '';
  };

  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden h-full flex flex-col">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#234E70] to-[#0097B2] text-white p-2 flex-shrink-0">
        <div className="flex items-center space-x-2">
          <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <h3 className="text-xs font-medium">RECENT ACTIVITIES</h3>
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
            width: `${displayActivities.length * 100}%`
          }}
        >
          {displayActivities.map((activity, index) => {
            const showImage = shouldShowImage(activity);
            const activityId = activity.id || index;
            
            return (
              <div
                key={activityId}
                className="flex-shrink-0 px-4 sm:px-5 md:px-6 py-4 sm:py-5 md:py-6"
                style={{ width: `${100 / displayActivities.length}%` }}
              >
                <div className="h-full flex flex-col bg-gradient-to-br from-gray-50 to-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-lg transition-all duration-300">
                  {/* Image Container */}
                  <div className="relative w-full h-40 sm:h-48 md:h-56 overflow-hidden flex-shrink-0">
                    {/* Background Image - Only if exists and valid */}
                    {showImage && (
                      <img
                        src={activity.image}
                        alt={activity.title || `Activity ${index + 1}`}
                        className="absolute inset-0 w-full h-full object-cover"
                        onError={() => handleImageError(activityId)}
                        loading="lazy"
                      />
                    )}
                    
                    {/* Fallback Gradient Background with Icon - Always visible when no image */}
                    {!showImage && (
                      <div 
                        className={`absolute inset-0 bg-gradient-to-br ${activity.color || 'from-[#0097B2] to-[#234E70]'} flex items-center justify-center`}
                      >
                        <div className="text-center relative z-10">
                          <div className="text-5xl sm:text-6xl md:text-7xl opacity-90">
                            {activity.icon || "📅"}
                          </div>
                        </div>
                        <div className="absolute inset-0 bg-black/5"></div>
                      </div>
                    )}
                    
                    {/* Dark Overlay Gradient for Title Visibility */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent z-10"></div>
                    
                    {/* Title Overlay - Always visible at bottom */}
                    <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4 z-20">
                      <h4 className="text-white text-sm sm:text-base md:text-lg font-bold drop-shadow-[0_2px_10px_rgba(0,0,0,1)] line-clamp-2">
                        {activity.title || `Activity ${index + 1}`}
                      </h4>
                    </div>
                  </div>

                  {/* Description Section */}
                  <div className="flex-1 p-4 sm:p-5 flex flex-col justify-between min-h-0">
                    <p className="text-gray-700 text-xs sm:text-sm leading-relaxed font-normal mb-3 flex-1 overflow-y-auto">
                      {activity.description || "No description available."}
                    </p>
                    
                    {/* Date Badge */}
                    <div className="flex items-center justify-between mt-auto">
                      <div className="flex items-center space-x-2 text-xs text-gray-600">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        <span>{activity.date ? new Date(activity.date).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }) : 'Date not available'}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Navigation Arrows */}
        {displayActivities.length > 1 && (
          <>
            <button
              onClick={handlePrevious}
              className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-[#0097B2] p-2 sm:p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 z-30 backdrop-blur-sm"
              aria-label="Previous activity"
            >
              <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={handleNext}
              className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-[#0097B2] p-2 sm:p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 z-30 backdrop-blur-sm"
              aria-label="Next activity"
            >
              <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </>
        )}

        {/* Dot Indicators */}
        {displayActivities.length > 1 && (
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center space-x-2 z-30">
            {displayActivities.map((_, index) => (
              <button
                key={index}
                onClick={() => handleDotClick(index)}
                className={`h-2 sm:h-2.5 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? 'bg-[#0097B2] w-6 sm:w-8'
                    : 'bg-gray-300 hover:bg-gray-400 w-2 sm:w-2.5'
                }`}
                aria-label={`Go to activity ${index + 1}`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

