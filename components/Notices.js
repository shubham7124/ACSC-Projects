"use client";

import { useState, useEffect, useRef } from 'react';
import DetailModal from './DetailModal';

export default function Notices({ notices = [] }) {
  const [scrollPosition, setScrollPosition] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const [selectedItem, setSelectedItem] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Default notices if none provided from backend
  const defaultNotices = [
    {
      id: 1,
      title: "Examination Schedule 2024-25 Released",
      date: new Date().toISOString().split('T')[0], // Today
      type: "Academic",
      priority: "high",
      description: "The examination schedule for the academic year 2024-25 has been released. All students are requested to check the schedule and prepare accordingly."
    },
    {
      id: 2,
      title: "Library Timings Extended During Exam Period",
      date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // Yesterday
      type: "General",
      priority: "medium",
      description: "The library will remain open from 8:00 AM to 10:00 PM during the examination period to facilitate better study environment for students."
    },
    {
      id: 3,
      title: "Sports Week Registration Open",
      date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // 3 days ago
      type: "Sports",
      priority: "medium",
      description: "Registration for the annual sports week is now open. Interested students can register at the sports department office."
    },
    {
      id: 4,
      title: "Scholarship Application Deadline Extended",
      date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // 5 days ago
      type: "Scholarship",
      priority: "high",
      description: "The deadline for scholarship applications has been extended to January 25, 2024. Submit your applications before the deadline."
    },
    {
      id: 5,
      title: "Cultural Festival Preparations Begin",
      date: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // 10 days ago (not new)
      type: "Cultural",
      priority: "low",
      description: "Preparations for the annual cultural festival have begun. Students interested in participating should contact the cultural committee."
    }
  ];

  const displayNotices = notices.length > 0 ? notices : defaultNotices;

  // Intersection Observer to detect when component becomes visible
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.1, rootMargin: '0px' }
    );

    const currentRef = containerRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, []);

  // Auto-scrolling animation with seamless loop
  useEffect(() => {
    if (displayNotices.length <= 1) return;
    
    const scrollSpeed = 0.8;
    const itemHeight = 75;
    let animationId;
    
    const animate = () => {
      setScrollPosition((prev) => {
        const totalHeight = itemHeight * displayNotices.length;
        
        if (prev >= totalHeight) {
          return 0;
        }
        
        return prev + scrollSpeed;
      });
      
      animationId = requestAnimationFrame(animate);
    };
    
    setScrollPosition(0);
    const startDelay = setTimeout(() => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        const isInViewport = rect.top < window.innerHeight && rect.bottom > 0;
        
        if (isInViewport || isVisible) {
          animationId = requestAnimationFrame(animate);
        }
      }
    }, 300);
    
    return () => {
      clearTimeout(startDelay);
      if (animationId) {
        cancelAnimationFrame(animationId);
      }
    };
  }, [displayNotices.length, isVisible]);

  const duplicatedNotices = [...displayNotices, ...displayNotices];

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return 'bg-red-500';
      case 'medium':
        return 'bg-yellow-500';
      case 'low':
        return 'bg-green-500';
      default:
        return 'bg-blue-500';
    }
  };

  const getTypeColor = (type) => {
    switch (type) {
      case 'Academic':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'General':
        return 'bg-gray-100 text-gray-800 border-gray-200';
      case 'Sports':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'Scholarship':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'Cultural':
        return 'bg-pink-100 text-pink-800 border-pink-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: 'numeric'
    });
  };

  const handleItemClick = (notice) => {
    setSelectedItem(notice);
    setIsModalOpen(true);
  };


  return (
    <>
      <div 
        ref={containerRef} 
        className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden h-full flex flex-col transition-all duration-500"
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-[#FF6B6B] to-[#FF8E53] text-white px-4 py-3 flex-shrink-0">
          <div className="flex items-center space-x-2.5">
            <svg className="w-5 h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd"/>
            </svg>
            <h3 className="text-sm font-bold tracking-wide">NOTICES</h3>
          </div>
        </div>

        {/* Scrolling Container */}
        <div className="flex-1 overflow-hidden relative">
          <div 
            className="absolute inset-0 will-change-transform"
            style={{ 
              transform: `translateY(-${scrollPosition}px)`,
              transition: 'none'
            }}
          >
            {duplicatedNotices.map((notice, index) => {
              return (
                <div 
                  key={`${notice.id}-${index}`}
                  onClick={() => handleItemClick(notice)}
                  className="px-3 py-2.5 border-b border-gray-100 hover:bg-gray-50 cursor-pointer transition-all duration-200 relative group"
                  style={{ height: '75px', minHeight: '75px' }}
                >
                  <div className="flex items-center gap-2.5 h-full">
                    {/* Priority Indicator */}
                    <div className={`w-2 h-2 ${getPriorityColor(notice.priority)} rounded-full flex-shrink-0`}></div>
                    
                    {/* Calendar Icon */}
                    <div className="flex-shrink-0">
                      <svg className="w-4 h-4 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd"/>
                      </svg>
                    </div>
                    
                    {/* Content */}
                    <div className="flex-1 min-w-0 flex flex-col justify-center gap-1">
                      {/* Type Badge */}
                      <div className="flex items-center gap-2">
                        <div className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-semibold border ${getTypeColor(notice.type)}`}>
                          {notice.type}
                        </div>
                      </div>
                      
                      {/* Title */}
                      <h4 className="text-xs font-semibold text-gray-900 line-clamp-1 leading-tight group-hover:text-[#0097B2] transition-colors duration-200">
                        {notice.title}
                      </h4>
                      
                      {/* Date */}
                      <p className="text-[10px] text-[#FF6B6B] font-medium">
                        {formatDate(notice.date)}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Modal */}
      <DetailModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedItem(null);
        }}
        item={selectedItem}
        type="notice"
      />
    </>
  );
}
