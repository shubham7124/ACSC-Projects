"use client";

import { useState, useEffect } from 'react';
import Topbar from "@/components/Topbar";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function POsPSOsCOsPage() {
  const [posData, setPosData] = useState([]);
  const [psosData, setPsosData] = useState([]);
  const [cosData, setCosData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('pos');

  // Default data structure - will be replaced by backend data
  const defaultPosData = [
    { id: 1, name: "B. A. Program Outcomes", pdfUrl: null },
    { id: 2, name: "B. Com. Program Outcomes", pdfUrl: null },
    { id: 3, name: "B. Sc. Program Outcomes", pdfUrl: null },
  ];

  const defaultPsosData = [
    { id: 1, name: "B. A. Program Specific Outcomes", pdfUrl: null },
    { id: 2, name: "B. Com. Program Specific Outcomes", pdfUrl: null },
    { id: 3, name: "B. Sc. Program Specific Outcomes", pdfUrl: null },
  ];

  const defaultCosData = [
    { id: 1, name: "B. A. I Course Outcomes", pdfUrl: null },
    { id: 2, name: "B. A. II Course Outcomes", pdfUrl: null },
    { id: 3, name: "B. A. III Course Outcomes", pdfUrl: null },
    { id: 4, name: "B. Com. I Course Outcomes", pdfUrl: null },
    { id: 5, name: "B. Com. II Course Outcomes", pdfUrl: null },
    { id: 6, name: "B. Com. III Course Outcomes", pdfUrl: null },
  ];

  // Fetch data from backend
  useEffect(() => {
    const fetchData = async () => {
      try {
        // TODO: Replace with actual backend API endpoints
        // Expected API response format:
        // {
        //   pos: [
        //     { id: 1, name: "B. A. Program Outcomes", pdfUrl: "https://example.com/pos/ba.pdf" },
        //     ...
        //   ],
        //   psos: [
        //     { id: 1, name: "B. A. Program Specific Outcomes", pdfUrl: "https://example.com/psos/ba.pdf" },
        //     ...
        //   ],
        //   cos: [
        //     { id: 1, name: "B. A. I Course Outcomes", pdfUrl: "https://example.com/cos/ba1.pdf" },
        //     ...
        //   ]
        // }
        // const response = await fetch('/api/pos-psos-cos');
        // const data = await response.json();
        // setPosData(data.pos || []);
        // setPsosData(data.psos || []);
        // setCosData(data.cos || []);
        
        // For now, use default data
        setPosData(defaultPosData);
        setPsosData(defaultPsosData);
        setCosData(defaultCosData);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching POs, PSOs & COs data:', error);
        setPosData(defaultPosData);
        setPsosData(defaultPsosData);
        setCosData(defaultCosData);
        setLoading(false);
      }
    };

    fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handlePdfClick = (item) => {
    if (item.pdfUrl) {
      // Open PDF in new tab
      window.open(item.pdfUrl, '_blank');
    } else {
      // If PDF URL is not available, show alert or handle accordingly
      alert(`PDF for ${item.name} is not available yet. Please check back later.`);
    }
  };

  const renderContent = () => {
    const currentData = activeTab === 'pos' ? posData : activeTab === 'psos' ? psosData : cosData;
    const title = activeTab === 'pos' ? 'Program Outcomes (POs)' : activeTab === 'psos' ? 'Program Specific Outcomes (PSOs)' : 'Course Outcomes (COs)';
    const description = activeTab === 'pos' 
      ? 'Program Outcomes describe what students are expected to know and be able to do by the time of graduation.'
      : activeTab === 'psos'
      ? 'Program Specific Outcomes are statements that describe what the graduates of a specific program should be able to do.'
      : 'Course Outcomes are statements that describe what students should be able to do at the end of a course.';

    return (
      <div>
        <div className="bg-white rounded-lg border border-[#234E70] shadow-lg p-4 sm:p-6 mb-6 sm:mb-8">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-[#234E70] mb-3">{title}</h2>
          <p className="text-sm sm:text-base text-gray-700">{description}</p>
        </div>

        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#0097B2]"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6">
            {currentData.map((item) => (
              <div
                key={item.id}
                onClick={() => handlePdfClick(item)}
                className={`
                  bg-white rounded-lg border-2 transition-all duration-300 cursor-pointer
                  ${item.pdfUrl 
                    ? 'border-[#234E70] hover:border-[#FFAE50] hover:shadow-xl hover:scale-105' 
                    : 'border-gray-300 opacity-75 cursor-not-allowed'
                  }
                  shadow-md hover:shadow-lg
                  p-5 sm:p-6
                  group
                `}
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <h3 className="text-base sm:text-lg font-bold text-[#234E70] mb-2 group-hover:text-[#FFAE50] transition-colors duration-300">
                      {item.name}
                    </h3>
                    {item.pdfUrl ? (
                      <div className="flex items-center text-sm text-[#0097B2] group-hover:text-[#FFAE50] transition-colors duration-300">
                        <svg 
                          className="w-5 h-5 mr-2" 
                          fill="none" 
                          stroke="currentColor" 
                          viewBox="0 0 24 24"
                        >
                          <path 
                            strokeLinecap="round" 
                            strokeLinejoin="round" 
                            strokeWidth={2} 
                            d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" 
                          />
                        </svg>
                        <span className="font-medium">View PDF</span>
                      </div>
                    ) : (
                      <div className="flex items-center text-sm text-gray-500">
                        <svg 
                          className="w-5 h-5 mr-2" 
                          fill="none" 
                          stroke="currentColor" 
                          viewBox="0 0 24 24"
                        >
                          <path 
                            strokeLinecap="round" 
                            strokeLinejoin="round" 
                            strokeWidth={2} 
                            d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" 
                          />
                        </svg>
                        <span>Coming Soon</span>
                      </div>
                    )}
                  </div>
                  {item.pdfUrl && (
                    <div className="ml-3">
                      <svg 
                        className="w-6 h-6 text-[#0097B2] group-hover:text-[#FFAE50] transition-colors duration-300" 
                        fill="none" 
                        stroke="currentColor" 
                        viewBox="0 0 24 24"
                      >
                        <path 
                          strokeLinecap="round" 
                          strokeLinejoin="round" 
                          strokeWidth={2} 
                          d="M9 5l7 7-7 7" 
                        />
                      </svg>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      {/* Global Header */}
      <Topbar />
      <Header />
      <Navbar />

      {/* Title bar */}
      <div className="relative text-white py-6 sm:py-8 shadow">
        <div className="absolute inset-0 bg-gradient-to-r from-[#234E70] to-[#0097B2] opacity-80 pointer-events-none"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          <div className="flex items-center justify-center">
            <h1 className="text-xl sm:text-2xl md:text-3xl font-bold tracking-wide">POs, PSOs & COs</h1>
          </div>
          {/* Back to Academics Navigation */}
          <div className="mt-3 flex justify-center">
            <a
              href="/Academics"
              className="inline-flex items-center gap-2 px-3 py-2 rounded-md bg-white/15 hover:bg-white/25 text-white text-xs sm:text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#FFAE50]"
              aria-label="Back to Academics"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M10 19l-7-7 7-7v4h8v6h-8v4z" />
              </svg>
              <span>Back to Academics</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-grow bg-gradient-to-br from-[#E6F3FF] via-[#F0F7FF] to-[#E6F3FF]">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-6 sm:py-8 md:py-10">
          {/* Tab Navigation */}
          <div className="bg-white rounded-lg border border-[#234E70] shadow-lg p-2 mb-6 sm:mb-8">
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setActiveTab('pos')}
                className={`flex-1 min-w-[120px] px-4 py-3 text-sm sm:text-base font-medium rounded-lg transition-all duration-300 ${
                  activeTab === 'pos'
                    ? 'bg-[#FFAE50] text-white shadow-md'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Program Outcomes (POs)
              </button>
              <button
                onClick={() => setActiveTab('psos')}
                className={`flex-1 min-w-[120px] px-4 py-3 text-sm sm:text-base font-medium rounded-lg transition-all duration-300 ${
                  activeTab === 'psos'
                    ? 'bg-[#FFAE50] text-white shadow-md'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Program Specific Outcomes (PSOs)
              </button>
              <button
                onClick={() => setActiveTab('cos')}
                className={`flex-1 min-w-[120px] px-4 py-3 text-sm sm:text-base font-medium rounded-lg transition-all duration-300 ${
                  activeTab === 'cos'
                    ? 'bg-[#FFAE50] text-white shadow-md'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Course Outcomes (COs)
              </button>
            </div>
          </div>

          {/* Content Area */}
          {renderContent()}

          {/* Info Section */}
          <div className="mt-8 sm:mt-10 bg-white rounded-lg border border-[#B6862C] shadow-md p-4 sm:p-6">
            <div className="flex items-start">
              <svg 
                className="w-6 h-6 text-[#FFAE50] mr-3 flex-shrink-0 mt-1" 
                fill="currentColor" 
                viewBox="0 0 20 20"
              >
                <path 
                  fillRule="evenodd" 
                  d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" 
                  clipRule="evenodd" 
                />
              </svg>
              <div>
                <h3 className="text-lg font-bold text-[#234E70] mb-2">Note</h3>
                <p className="text-sm sm:text-base text-gray-700">
                  All POs, PSOs, and COs documents are provided for reference. For the most up-to-date information, 
                  please contact the academic department. PDFs will be updated as they become available from the backend.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Global Footer */}
      <Footer />
    </div>
  );
}


