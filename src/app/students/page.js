"use client";

import { useState, useEffect } from "react";
import Topbar from "@/components/Topbar";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function StudentsPage() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [selected, setSelected] = useState("scholarships");
  const [scholarshipsData, setScholarshipsData] = useState(null);
  const [loading, setLoading] = useState(false);

  const navItems = [
    { id: "scholarships", name: "Scholarships" },
  ];

  const descriptions = {
    scholarships: "Scholarship schemes and application process.",
  };

  // Fetch Scholarships data from backend
  useEffect(() => {
    if (selected === "scholarships") {
      const fetchScholarshipsData = async () => {
        setLoading(true);
        try {
          // TODO: Replace with actual backend API endpoint
          // Expected API response format:
          // {
          //   "scholarship_info": {
          //     title: "Scholarships",
          //     pdfUrl: "https://example.com/documents/scholarships.pdf",
          //     documentUrl: "https://example.com/documents/scholarships.docx"
          //   }
          // }
          // const response = await fetch('/api/students/scholarships');
          // const data = await response.json();
          // setScholarshipsData(data);
          
          // For now, use default data
          setScholarshipsData({
            scholarship_info: {
              title: "Scholarships",
              pdfUrl: null, // Will be populated from backend
              documentUrl: null // Will be populated from backend
            }
          });
          setLoading(false);
        } catch (error) {
          console.error('Error fetching scholarships data:', error);
          setScholarshipsData({
            scholarship_info: {
              title: "Scholarships",
              pdfUrl: null,
              documentUrl: null
            }
          });
          setLoading(false);
        }
      };

      fetchScholarshipsData();
    }
  }, [selected]);

  const handleViewDocument = (url, type = 'pdf') => {
    if (url) {
      window.open(url, '_blank');
    } else {
      alert(`${type === 'pdf' ? 'PDF' : 'Document'} is not available yet. Please check back later.`);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Topbar />
      <Header />
      <Navbar />

      <div className="relative text-white py-6 sm:py-8 shadow">
        <div className="absolute inset-0 bg-gradient-to-r from-[#234E70] to-[#0097B2] opacity-80 pointer-events-none"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          <div className="flex items-center">
            <div className="md:hidden w-8"></div>
            <h1 className="flex-1 text-center text-xl sm:text-2xl md:text-3xl font-bold tracking-wide">STUDENTS' CORNER</h1>
            <button onClick={() => setIsSidebarOpen((o) => !o)} className="md:hidden inline-flex items-center px-3 py-2 rounded-md bg-white/10 hover:bg-white/20 text-white focus:outline-none focus:ring-2 focus:ring-[#FFAE50]" aria-label="Toggle sidebar" aria-expanded={isSidebarOpen}>
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M3 6h18M3 12h18M3 18h18"/></svg>
            </button>
          </div>
        </div>
      </div>

      <main className="flex-grow">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-6 sm:py-8 md:py-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            <aside className={`md:col-span-3 bg-white rounded-lg shadow border border-gray-200 overflow-hidden ${isSidebarOpen ? "block" : "hidden"} md:block`}>
              <nav className="divide-y divide-gray-100">
                {navItems.map((item) => (
                  <button key={item.id} onClick={() => setSelected(item.id)} className={`w-full flex items-center justify-between px-4 py-3 text-sm font-medium text-left transition-colors ${selected === item.id ? "bg-[#FFAE50] text-white" : "text-gray-700 hover:text-[#0097B2] hover:bg-gray-50"}`} aria-current={selected === item.id ? "page" : undefined}>
                    <span>{item.name}</span>
                    <span className={`inline-flex w-2 h-2 rounded-full ${selected === item.id ? "bg-white" : "bg-[#B6862C] opacity-60"}`}></span>
                  </button>
                ))}
              </nav>
            </aside>

            <section className="md:col-span-9">
              <div className="bg-white rounded-lg border border-gray-200 shadow p-4 sm:p-6 animate-slideIn">
                <div className="animate-fadeIn">
                  <h2 className="text-lg sm:text-xl font-semibold text-[#234E70] mb-2">{navItems.find(n=>n.id===selected)?.name}</h2>
                  <p className="text-sm sm:text-base text-gray-700 mb-4">{descriptions[selected]}</p>
                  
                  {/* Scholarships Specific Content */}
                  {selected === "scholarships" && (
                    <div className="mt-6">
                      {loading ? (
                        <div className="flex justify-center items-center py-8">
                          <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-[#0097B2]"></div>
                        </div>
                      ) : scholarshipsData?.scholarship_info ? (
                        <div className="bg-gradient-to-br from-[#E6F3FF] via-[#F0F7FF] to-[#E6F3FF] rounded-lg border-2 border-[#234E70] p-4 sm:p-6 shadow-md">
                          <h3 className="text-base sm:text-lg font-bold text-[#234E70] mb-3">
                            {scholarshipsData.scholarship_info.title}
                          </h3>
                          <p className="text-sm sm:text-base text-gray-700 mb-4">
                            Explore various scholarship schemes available for students, including merit-based scholarships, 
                            need-based financial assistance, and government scholarship programs. Find detailed information 
                            about eligibility criteria, application procedures, and important deadlines.
                          </p>
                          <div className="flex flex-wrap gap-3">
                            {scholarshipsData.scholarship_info.pdfUrl && (
                              <button
                                onClick={() => handleViewDocument(scholarshipsData.scholarship_info.pdfUrl, 'pdf')}
                                className="inline-flex items-center gap-2 px-4 py-2 bg-[#0097B2] hover:bg-[#007A9B] text-white rounded-lg transition-colors duration-200 shadow-md hover:shadow-lg font-medium text-sm sm:text-base"
                              >
                                <svg 
                                  className="w-5 h-5" 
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
                                <span>View PDF</span>
                              </button>
                            )}
                            {scholarshipsData.scholarship_info.documentUrl && (
                              <button
                                onClick={() => handleViewDocument(scholarshipsData.scholarship_info.documentUrl, 'doc')}
                                className="inline-flex items-center gap-2 px-4 py-2 bg-[#FFAE50] hover:bg-[#E8963A] text-white rounded-lg transition-colors duration-200 shadow-md hover:shadow-lg font-medium text-sm sm:text-base"
                              >
                                <svg 
                                  className="w-5 h-5" 
                                  fill="none" 
                                  stroke="currentColor" 
                                  viewBox="0 0 24 24"
                                >
                                  <path 
                                    strokeLinecap="round" 
                                    strokeLinejoin="round" 
                                    strokeWidth={2} 
                                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" 
                                  />
                                </svg>
                                <span>View Document</span>
                              </button>
                            )}
                            {!scholarshipsData.scholarship_info.pdfUrl && !scholarshipsData.scholarship_info.documentUrl && (
                              <div className="flex items-center gap-2 text-gray-500 text-sm">
                                <svg 
                                  className="w-5 h-5" 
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
                                <span>Document will be available soon</span>
                              </div>
                            )}
                          </div>
                        </div>
                      ) : null}
                    </div>
                  )}
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}


