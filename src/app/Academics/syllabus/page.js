"use client";

import { useState, useEffect } from 'react';
import Topbar from "@/components/Topbar";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function SyllabusPage() {
  const [syllabusData, setSyllabusData] = useState([]);
  const [loading, setLoading] = useState(true);

  // Default syllabus subjects - will be replaced by backend data
  const defaultSyllabus = [
    { id: 1, name: "B. A. I", pdfUrl: null },
    { id: 2, name: "B. A. II", pdfUrl: null },
    { id: 3, name: "B. A. III", pdfUrl: null },
    { id: 4, name: "B. Com. I", pdfUrl: null },
    { id: 5, name: "B. Com. II", pdfUrl: null },
    { id: 6, name: "B. Com. III", pdfUrl: null },
    { id: 7, name: "Environmental Studies", pdfUrl: null },
    { id: 8, name: "Marathi Special", pdfUrl: null },
    { id: 9, name: "Hindi Special", pdfUrl: null },
    { id: 10, name: "English Special", pdfUrl: null },
    { id: 11, name: "Economics Special", pdfUrl: null },
    { id: 12, name: "History Special", pdfUrl: null },
    { id: 13, name: "Political Science Special", pdfUrl: null },
    { id: 14, name: "Sociology Special", pdfUrl: null },
  ];

  // Fetch syllabus data from backend
  useEffect(() => {
    const fetchSyllabusData = async () => {
      try {
        // TODO: Replace with actual backend API endpoint
        // Expected API response format:
        // [
        //   { id: 1, name: "B. A. I", pdfUrl: "https://example.com/syllabus/ba1.pdf" },
        //   { id: 2, name: "B. A. II", pdfUrl: "https://example.com/syllabus/ba2.pdf" },
        //   ... etc
        // ]
        // const response = await fetch('/api/syllabus');
        // const data = await response.json();
        // setSyllabusData(data);
        
        // For now, use default data
        setSyllabusData(defaultSyllabus);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching syllabus data:', error);
        setSyllabusData(defaultSyllabus);
        setLoading(false);
      }
    };

    fetchSyllabusData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handlePdfClick = (subject) => {
    if (subject.pdfUrl) {
      // Open PDF in new tab
      window.open(subject.pdfUrl, '_blank');
    } else {
      // If PDF URL is not available, show alert or handle accordingly
      alert(`PDF for ${subject.name} is not available yet. Please check back later.`);
    }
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
            <h1 className="text-xl sm:text-2xl md:text-3xl font-bold tracking-wide">SYLLABUS</h1>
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
        {/* Info Banner */}
        <div className="bg-white rounded-lg border border-[#234E70] shadow-lg p-4 sm:p-6 mb-6 sm:mb-8">
          <p className="text-sm sm:text-base text-gray-700 text-center">
            Click on any subject below to view or download the syllabus PDF.
          </p>
        </div>

        {/* Syllabus Grid */}
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#0097B2]"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5 md:gap-6">
            {syllabusData.map((subject) => (
              <div
                key={subject.id}
                onClick={() => handlePdfClick(subject)}
                className={`
                  bg-white rounded-lg border-2 transition-all duration-300 cursor-pointer
                  ${subject.pdfUrl 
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
                      {subject.name}
                    </h3>
                    {subject.pdfUrl ? (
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
                  {subject.pdfUrl && (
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
                All syllabus PDFs are provided for reference. For the most up-to-date information, 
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


