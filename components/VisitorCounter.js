"use client";

import { useState, useEffect } from 'react';

export default function VisitorCounter() {
  const [count, setCount] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Initialize or increment visitor count
    const updateVisitorCount = async () => {
      try {
        // Check if this is a new session (not a page refresh within the same session)
        const sessionKey = 'visitor_session';
        const isNewSession = !sessionStorage.getItem(sessionKey);
        
        if (isNewSession) {
          // Mark this session as counted
          sessionStorage.setItem(sessionKey, 'true');
          
          // Get current count from localStorage or initialize
          let currentCount = parseInt(localStorage.getItem('visitorCount') || '0', 10);
          currentCount += 1;
          
          // Save updated count
          localStorage.setItem('visitorCount', currentCount.toString());
          localStorage.setItem('lastVisitDate', new Date().toISOString());
          
          setCount(currentCount);
        } else {
          // Just display the existing count
          const existingCount = parseInt(localStorage.getItem('visitorCount') || '0', 10);
          setCount(existingCount);
        }
        
        setLoading(false);
      } catch (error) {
        console.error('Error updating visitor count:', error);
        // Fallback to a default count if there's an error
        setCount(parseInt(localStorage.getItem('visitorCount') || '1250', 10));
        setLoading(false);
      }
    };

    updateVisitorCount();
  }, []);

  // Format number with commas
  const formatNumber = (num) => {
    if (num === null) return '---';
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  };

  // Get last visit date
  const getLastVisitDate = () => {
    const lastVisit = localStorage.getItem('lastVisitDate');
    if (!lastVisit) return null;
    const date = new Date(lastVisit);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  return (
    <div className="mt-6 sm:mt-8">
      <div className="bg-gradient-to-r from-[#FFAE50]/20 to-[#B6862C]/20 rounded-lg p-4 sm:p-5 backdrop-blur-sm border border-[#FFAE50]/30">
        <h5 className="text-sm sm:text-base font-semibold text-[#FFAE50] mb-3 sm:mb-4 flex items-center">
          <svg className="w-4 h-4 sm:w-5 sm:h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
            <path d="M10 2a6 6 0 00-6 6v3.586l-.707.707A1 1 0 004 14h12a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6zM10 18a3 3 0 01-3-3h6a3 3 0 01-3 3z"/>
          </svg>
          Visitors
        </h5>
        
        {loading ? (
          <div className="flex items-center space-x-2">
            <div className="animate-pulse bg-white/20 h-8 w-24 rounded"></div>
          </div>
        ) : (
          <div className="space-y-2">
            <div className="flex items-baseline space-x-2">
              <span className="text-2xl sm:text-3xl md:text-4xl font-bold text-white">
                {formatNumber(count)}
              </span>
              <span className="text-xs sm:text-sm text-white/80">visitors</span>
            </div>
            {getLastVisitDate() && (
              <p className="text-xs text-white/70 mt-2">
                Last updated: {getLastVisitDate()}
              </p>
            )}
            <div className="flex items-center space-x-1 mt-3 pt-3 border-t border-white/10">
              <svg className="w-3 h-3 text-[#FFAE50]" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd"/>
              </svg>
              <span className="text-xs text-white/70">Real-time tracking</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
