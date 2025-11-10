"use client";

import { useState, useEffect, useRef } from 'react';
import DetailModal from './DetailModal';

export default function Announcements({ announcements = [] }) {
  const [scrollPosition, setScrollPosition] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const [selectedItem, setSelectedItem] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Default announcements if none provided from backend
  const defaultAnnouncements = [
    {
      id: 1,
      title: "Advertisement of CHB faculty for academic year 2025-2026",
      date: new Date().toISOString().split('T')[0], // Today
      type: "Academic",
      priority: "high",
      description: "Applications are invited for the position of CHB faculty for the academic year 2025-2026. Interested candidates should apply before the deadline."
    },
    {
      id: 2,
      title: "Department of Chemistry Guest Lecture - Synthesis of Nanomaterials by Chemical Route",
      date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // 2 days ago
      type: "Academic",
      priority: "medium",
      description: "One day workshop on 'Synthesis of Nanomaterials by Chemical Route' organized by Department of Chemistry in association with Internal Quality Assurance Cell under Lead College Activity."
    },
    {
      id: 3,
      title: "Annual College Day Celebration",
      date: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // 4 days ago
      type: "Cultural",
      priority: "medium",
      description: "Join us for the grand annual college day celebration with cultural performances, awards ceremony, and special guest lectures."
    },
    {
      id: 4,
      title: "Research Methodology Workshop",
      date: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // 6 days ago
      type: "Workshop",
      priority: "high",
      description: "A comprehensive workshop on research methodology for students and faculty members. Topics include data collection, analysis, and paper writing."
    },
    {
      id: 5,
      title: "Student Seminar Activity for B.Sc. CS",
      date: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // 15 days ago (not new)
      type: "Academic",
      priority: "low",
      description: "All B.Sc. Computer Science students are invited to participate in the upcoming student seminar activity."
    }
  ];

  const displayAnnouncements = announcements.length > 0 ? announcements : defaultAnnouncements;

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
    if (displayAnnouncements.length <= 1) return;
    
    const scrollSpeed = 0.8;
    const itemHeight = 75;
    let animationId;
    
    const animate = () => {
      setScrollPosition((prev) => {
        const totalHeight = itemHeight * displayAnnouncements.length;
        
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
  }, [displayAnnouncements.length, isVisible]);

  const duplicatedAnnouncements = [...displayAnnouncements, ...displayAnnouncements];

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

  const handleItemClick = (announcement) => {
    setSelectedItem(announcement);
    setIsModalOpen(true);
  };


  return (
    <>
      <div 
        ref={containerRef} 
        className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden h-full flex flex-col transition-all duration-500"
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-[#FFAE50] to-[#FF8E53] text-white px-4 py-3 flex-shrink-0">
          <div className="flex items-center space-x-2.5">
            <svg className="w-5 h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path d="M2 6a2 2 0 012-2h6a2 2 0 012 2v6a2 2 0 01-2 2H4a2 2 0 01-2-2V6zM14.553 7.106A1 1 0 0014 8v4a1 1 0 00.553.894l2 1A1 1 0 0018 13V7a1 1 0 00-1.447-.894l-2 1z"/>
            </svg>
            <h3 className="text-sm font-bold tracking-wide">ANNOUNCEMENTS</h3>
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
            {duplicatedAnnouncements.map((announcement, index) => {
              return (
                <div 
                  key={`${announcement.id}-${index}`}
                  onClick={() => handleItemClick(announcement)}
                  className="px-3 py-2.5 border-b border-gray-100 hover:bg-gray-50 cursor-pointer transition-all duration-200 relative group"
                  style={{ height: '75px', minHeight: '75px' }}
                >
                  <div className="flex items-center gap-2.5 h-full">
                    {/* Priority Indicator */}
                    <div className={`w-2 h-2 ${getPriorityColor(announcement.priority)} rounded-full flex-shrink-0`}></div>
                    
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
                        <div className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-semibold border ${getTypeColor(announcement.type)}`}>
                          {announcement.type}
                        </div>
                      </div>
                      
                      {/* Title */}
                      <h4 className="text-xs font-semibold text-gray-900 line-clamp-1 leading-tight group-hover:text-[#0097B2] transition-colors duration-200">
                        {announcement.title}
                      </h4>
                      
                      {/* Date */}
                      <p className="text-[10px] text-[#FFAE50] font-medium">
                        {formatDate(announcement.date)}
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
        type="announcement"
      />
    </>
  );
}
