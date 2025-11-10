"use client";

import { useState, useEffect } from 'react';

export default function UpcomingEvents({ events = [] }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Default events if none provided from backend
  const defaultEvents = [
    {
      id: 1,
      title: "Annual Sports Day",
      date: "2025-03-15",
      description: "Join us for an exciting day of sports competitions and cultural activities",
      category: "Sports"
    },
    {
      id: 2,
      title: "Science Exhibition",
      date: "2025-03-20",
      description: "Showcase of innovative projects and research by students",
      category: "Academic"
    },
    {
      id: 3,
      title: "Cultural Festival",
      date: "2025-03-25",
      description: "Celebration of arts, music, and cultural diversity",
      category: "Cultural"
    },
    {
      id: 4,
      title: "Career Guidance Workshop",
      date: "2025-04-01",
      description: "Expert session on career opportunities and skill development",
      category: "Workshop"
    }
  ];

  const displayEvents = events.length > 0 ? events : defaultEvents;

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return {
      day: date.getDate(),
      month: date.toLocaleDateString('en-US', { month: 'short' }),
      year: date.getFullYear(),
      full: date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
    };
  };

  const getCategoryColor = (category) => {
    switch (category) {
      case 'Sports':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'Academic':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'Cultural':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'Workshop':
        return 'bg-orange-100 text-orange-800 border-orange-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className={`bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden h-full flex flex-col transition-all duration-500 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
      {/* Header */}
      <div className="bg-gradient-to-r from-[#0097B2] to-[#234E70] text-white px-4 py-3 flex-shrink-0">
        <div className="flex items-center space-x-2.5">
          <svg className="w-5 h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd"/>
          </svg>
          <h3 className="text-sm font-bold tracking-wide">UPCOMING EVENTS</h3>
        </div>
      </div>

      {/* Events List */}
      <div className="flex-1 overflow-y-auto p-3 sm:p-4 space-y-3 sm:space-y-4">
        {displayEvents.length > 0 ? (
          displayEvents.map((event, index) => {
            const dateInfo = formatDate(event.date);
            return (
              <div
                key={event.id}
                className={`group bg-gradient-to-br from-white to-gray-50 rounded-lg border border-gray-200 hover:border-[#B9965B] p-3 sm:p-4 transition-all duration-300 hover:shadow-md ${mounted ? 'opacity-100' : 'opacity-0'}`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Date Badge */}
                <div className="flex items-start justify-between mb-2 sm:mb-3">
                  <div className="flex items-center space-x-2">
                    <div className="bg-gradient-to-br from-[#0097B2] to-[#234E70] text-white rounded-lg p-2 sm:p-2.5 text-center min-w-[50px] sm:min-w-[60px] shadow-sm">
                      <div className="text-lg sm:text-xl font-bold leading-tight">{dateInfo.day}</div>
                      <div className="text-xs sm:text-sm font-medium uppercase">{dateInfo.month}</div>
                    </div>
                    <div className="text-xs sm:text-sm text-gray-600 font-medium pt-1">
                      {dateInfo.year}
                    </div>
                  </div>
                  
                  {/* Category Badge */}
                  {event.category && (
                    <span className={`px-2 py-1 text-xs font-medium rounded-full border ${getCategoryColor(event.category)}`}>
                      {event.category}
                    </span>
                  )}
                </div>

                {/* Title */}
                <h4 className="text-sm sm:text-base font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-[#0097B2] transition-colors duration-300">
                  {event.title}
                </h4>

                {/* Description */}
                {event.description && (
                  <p className="text-xs sm:text-sm text-gray-600 line-clamp-2 leading-relaxed">
                    {event.description}
                  </p>
                )}

                {/* Hover Indicator */}
                <div className="mt-2 sm:mt-3 flex items-center text-xs text-[#B9965B] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="font-medium">View Details</span>
                  <svg className="w-3 h-3 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            );
          })
        ) : (
          <div className="text-center py-8 text-gray-500">
            <svg className="w-12 h-12 mx-auto mb-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <p className="text-sm">No upcoming events scheduled</p>
          </div>
        )}
      </div>
    </div>
  );
}

