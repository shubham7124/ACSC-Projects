"use client";

import { useState } from "react";
import Topbar from "@/components/Topbar";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function CollegeCommitteesPage() {
  const [selectedYear, setSelectedYear] = useState(null);
  const [pdfFiles, setPdfFiles] = useState([]);
  const [loading, setLoading] = useState(false);

  // Academic years
  const academicYears = [
    "2024-25",
    "2023-24",
    "2022-23",
    "2021-22",
    "2020-21"
  ];

  // Function to fetch PDF files from backend
  const fetchPdfFiles = async (year) => {
    setLoading(true);
    setSelectedYear(year);
    
    try {
      // TODO: Replace with actual backend API endpoint
      // const response = await fetch(`/api/committees/${year}`);
      // const data = await response.json();
      // setPdfFiles(data.files || []);
      
      // Placeholder - Remove this when backend is ready
      console.log(`Fetching PDF files for year: ${year}`);
      setPdfFiles([]); // Will be populated from backend
      
    } catch (error) {
      console.error(`Error fetching PDF files for ${year}:`, error);
      setPdfFiles([]);
    } finally {
      setLoading(false);
    }
  };

  // Function to handle PDF download/view
  const handlePdfAction = (pdfUrl) => {
    // Open PDF in new tab or trigger download
    window.open(pdfUrl, '_blank');
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* ===== Global Header ===== */}
      <Topbar />
      <Header />
      <Navbar />

      {/* ===== Page Title Section ===== */}
      <section className="relative bg-gradient-to-r from-[#234E70] to-[#0097B2] text-white py-6 md:py-8 shadow-md">
        <div className="absolute inset-0 bg-black/10 backdrop-blur-sm pointer-events-none"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-xl md:text-2xl lg:text-3xl font-extrabold tracking-wide mb-2">
            College Committees
          </h1>
          <p className="text-xs md:text-sm text-gray-100 max-w-2xl mx-auto">
            Year-wise composition and documentation of institutional committees
          </p>
        </div>
      </section>

      {/* ===== Breadcrumb ===== */}
      <div className="bg-gray-100 py-3 px-6 text-sm text-gray-600 shadow-sm">
        <div className="max-w-7xl mx-auto text-center">
          <a href="/" className="hover:text-[#0097B2] transition-colors cursor-pointer font-medium">
            Home
          </a>{" "}
          <span className="text-gray-400">/</span>{" "}
          <span className="text-[#234E70] font-semibold">College Committees</span>
        </div>
      </div>

      {/* ===== Main Content Section ===== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10">
        
        {/* Introduction Card */}
        <div className="bg-white rounded-2xl shadow-lg p-4 md:p-6 mb-8 border-l-4 border-[#0097B2]">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 md:w-12 md:h-12 bg-[#0097B2]/10 rounded-xl flex items-center justify-center text-[#0097B2]">
              <svg className="w-5 h-5 md:w-6 md:h-6" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z"/>
              </svg>
            </div>
            <h2 className="text-xl md:text-2xl font-bold text-[#234E70]">
              College Committees
            </h2>
          </div>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed">
            Our institution operates various committees to ensure effective governance, quality assurance, and student welfare. Select an academic year to view the committee compositions and related documents.
          </p>
        </div>

        {/* Academic Year Folders Grid */}
        <div className="mb-8">
          <h3 className="text-lg md:text-xl font-bold text-[#234E70] mb-4 flex items-center gap-2">
            <svg className="w-5 h-5 md:w-6 md:h-6 text-[#0097B2]" fill="currentColor" viewBox="0 0 20 20">
              <path d="M2 6a2 2 0 012-2h5l2 2h5a2 2 0 012 2v6a2 2 0 01-2 2H4a2 2 0 01-2-2V6z"/>
            </svg>
            <span>Academic Year Folders</span>
          </h3>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 md:gap-6">
            {academicYears.map((year) => (
              <div
                key={year}
                onClick={() => fetchPdfFiles(year)}
                className={`group cursor-pointer bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 border-2 ${
                  selectedYear === year
                    ? 'border-[#0097B2] bg-gradient-to-br from-[#0097B2]/5 to-white'
                    : 'border-gray-200 hover:border-[#0097B2]'
                }`}
              >
                {/* Folder Icon */}
                <div className={`p-6 md:p-8 flex flex-col items-center justify-center min-h-[160px] md:min-h-[180px] ${
                  selectedYear === year
                    ? 'transform scale-105'
                    : 'group-hover:transform group-hover:scale-105'
                } transition-transform duration-300`}>
                  {/* Folder SVG Icon */}
                  <div className={`mb-4 ${selectedYear === year ? 'text-[#0097B2]' : 'text-[#234E70] group-hover:text-[#0097B2]'} transition-colors duration-300`}>
                    <svg 
                      className="w-16 h-16 md:w-20 md:h-20" 
                      fill="currentColor" 
                      viewBox="0 0 20 20"
                    >
                      <path d="M2 6a2 2 0 012-2h5l2 2h5a2 2 0 012 2v6a2 2 0 01-2 2H4a2 2 0 01-2-2V6z"/>
                    </svg>
                  </div>
                  
                  {/* Year Label */}
                  <div className="text-center">
                    <div className={`text-2xl md:text-3xl font-bold mb-2 ${
                      selectedYear === year
                        ? 'text-[#0097B2]'
                        : 'text-[#234E70] group-hover:text-[#0097B2]'
                    } transition-colors duration-300`}>
                      {year.split('-')[0]}
                    </div>
                    <div className={`text-sm md:text-base font-semibold ${
                      selectedYear === year
                        ? 'text-[#007A9B]'
                        : 'text-gray-600 group-hover:text-[#007A9B]'
                    } transition-colors duration-300`}>
                      {year.split('-')[1]}
                    </div>
                  </div>
                </div>

                {/* Active Indicator */}
                {selectedYear === year && (
                  <div className="bg-gradient-to-r from-[#0097B2] to-[#007A9B] text-white py-2 text-center text-xs md:text-sm font-semibold rounded-b-lg">
                    Selected
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* PDF Files Display Section */}
        {selectedYear && (
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden border-l-4 border-[#0097B2]">
            {/* Selected Year Header */}
            <div className="bg-gradient-to-r from-[#0097B2] to-[#007A9B] text-white p-4 md:p-5">
              <div className="flex items-center justify-between flex-wrap gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd"/>
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg md:text-xl font-bold">
                      Academic Year {selectedYear}
                    </h3>
                    <p className="text-xs md:text-sm text-white/80">
                      Committee Documents & Reports
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => {
                    setSelectedYear(null);
                    setPdfFiles([]);
                  }}
                  className="bg-white/20 hover:bg-white/30 text-white px-3 py-2 rounded-lg text-xs md:text-sm font-medium transition-colors duration-200 flex items-center gap-2"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd"/>
                  </svg>
                  Close
                </button>
              </div>
            </div>

            {/* PDF Files Content */}
            <div className="p-4 md:p-6">
              {loading ? (
                // Loading State
                <div className="text-center py-12">
                  <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-[#0097B2] border-t-transparent mb-4"></div>
                  <p className="text-gray-600 font-medium">Loading PDF files...</p>
                </div>
              ) : pdfFiles.length > 0 ? (
                // PDF Files List
                <div className="space-y-3">
                  {pdfFiles.map((pdf, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-3 md:p-4 bg-gray-50 rounded-xl hover:bg-gray-100 hover:shadow-md transition-all duration-300 border border-gray-200"
                    >
                      <div className="flex items-center gap-3 flex-1 min-w-0">
                        {/* PDF Icon */}
                        <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0">
                          <svg className="w-5 h-5 text-red-600" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z" clipRule="evenodd"/>
                          </svg>
                        </div>

                        {/* PDF Info */}
                        <div className="flex-1 min-w-0">
                          <h4 className="text-sm md:text-base font-semibold text-[#234E70] truncate">
                            {pdf.name || pdf.title || `Document ${index + 1}`}
                          </h4>
                          <div className="flex items-center gap-3 text-xs text-gray-500 mt-1">
                            <span className="flex items-center gap-1">
                              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" clipRule="evenodd"/>
                              </svg>
                              PDF
                            </span>
                            {pdf.size && <span>{pdf.size}</span>}
                          </div>
                        </div>

                        {/* Download/View Button */}
                        <button 
                          onClick={() => handlePdfAction(pdf.url || pdf.path)}
                          className="flex items-center gap-2 bg-[#0097B2] hover:bg-[#007A9B] text-white px-3 py-2 rounded-lg text-xs md:text-sm font-medium transition-colors duration-200 shadow-md hover:shadow-lg flex-shrink-0"
                        >
                          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd"/>
                          </svg>
                          <span className="hidden sm:inline">Download</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                // Empty State
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z" clipRule="evenodd"/>
                    </svg>
                  </div>
                  <h3 className="text-base md:text-lg font-semibold text-gray-700 mb-2">
                    No Documents Available
                  </h3>
                  <p className="text-sm text-gray-500">
                    Committee documents for {selectedYear} will be available once uploaded
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Information Note */}
        <div className="mt-8 bg-gradient-to-r from-[#F8FCDB] to-[#FFFBC4] rounded-2xl p-4 md:p-6 border-l-4 border-[#B6862C] shadow-lg">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 bg-[#B6862C]/10 rounded-xl flex items-center justify-center text-[#B6862C] flex-shrink-0">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd"/>
              </svg>
            </div>
            <div className="flex-1">
              <h3 className="text-base md:text-lg font-bold text-[#234E70] mb-2">
                About College Committees
              </h3>
              <p className="text-sm text-gray-700 leading-relaxed">
                Various committees function throughout the academic year to address specific aspects of college governance, student welfare, academic quality, and infrastructure development. Each committee comprises faculty members, staff, and student representatives working towards institutional excellence.
              </p>
            </div>
          </div>
        </div>

      </section>

      {/* ===== Footer ===== */}
      <Footer />
    </div>
  );
}
