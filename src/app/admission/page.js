"use client";

import { useState, useEffect } from "react";
import Topbar from "@/components/Topbar";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function AdmissionPage() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [selected, setSelected] = useState("prospectus");
  const [prospectusData, setProspectusData] = useState(null);
  const [studentsProfileData, setStudentsProfileData] = useState(null);
  const [loading, setLoading] = useState(false);

  const navItems = [
    { id: "prospectus", name: "Prospectus" },
    { id: "students-profile", name: "Students Profile" },
    { id: "admission-data", name: "Admission Data" },
  ];

  const descriptions = {
    prospectus: "Admission prospectus and guidelines.",
    "students-profile": "Student profile statistics and demographics.",
    "admission-data": "Year-wise admission data and trends.",
  };

  // Fetch Prospectus data from backend
  useEffect(() => {
    if (selected === "prospectus") {
      const fetchProspectusData = async () => {
        setLoading(true);
        try {
          // TODO: Replace with actual backend API endpoint
          // Expected API response format:
          // {
          //   "prospectus": [
          //     {
          //       id: 1,
          //       year: "2022-23",
          //       pdfUrl: "https://example.com/documents/prospectus-2022-23.pdf",
          //       documentUrl: "https://example.com/documents/prospectus-2022-23.docx"
          //     },
          //     {
          //       id: 2,
          //       year: "2023-24",
          //       pdfUrl: "https://example.com/documents/prospectus-2023-24.pdf",
          //       documentUrl: "https://example.com/documents/prospectus-2023-24.docx"
          //     },
          //     {
          //       id: 3,
          //       year: "2024-25",
          //       pdfUrl: "https://example.com/documents/prospectus-2024-25.pdf",
          //       documentUrl: "https://example.com/documents/prospectus-2024-25.docx"
          //     },
          //     {
          //       id: 4,
          //       year: "2025-26",
          //       pdfUrl: "https://example.com/documents/prospectus-2025-26.pdf",
          //       documentUrl: "https://example.com/documents/prospectus-2025-26.docx"
          //     }
          //   ]
          // }
          // const response = await fetch('/api/admission/prospectus');
          // const data = await response.json();
          // setProspectusData(data);
          
          // For now, use default data
          setProspectusData({
            prospectus: [
              {
                id: 1,
                year: "2022-23",
                pdfUrl: null, // Will be populated from backend
                documentUrl: null // Will be populated from backend
              },
              {
                id: 2,
                year: "2023-24",
                pdfUrl: null, // Will be populated from backend
                documentUrl: null // Will be populated from backend
              },
              {
                id: 3,
                year: "2024-25",
                pdfUrl: null, // Will be populated from backend
                documentUrl: null // Will be populated from backend
              },
              {
                id: 4,
                year: "2025-26",
                pdfUrl: null, // Will be populated from backend
                documentUrl: null // Will be populated from backend
              }
            ]
          });
          setLoading(false);
        } catch (error) {
          console.error('Error fetching prospectus data:', error);
          setProspectusData({
            prospectus: [
              {
                id: 1,
                year: "2022-23",
                pdfUrl: null,
                documentUrl: null
              },
              {
                id: 2,
                year: "2023-24",
                pdfUrl: null,
                documentUrl: null
              },
              {
                id: 3,
                year: "2024-25",
                pdfUrl: null,
                documentUrl: null
              },
              {
                id: 4,
                year: "2025-26",
                pdfUrl: null,
                documentUrl: null
              }
            ]
          });
          setLoading(false);
        }
      };

      fetchProspectusData();
    }
  }, [selected]);

  // Fetch Students Profile data from backend
  useEffect(() => {
    if (selected === "students-profile") {
      const fetchStudentsProfileData = async () => {
        setLoading(true);
        try {
          // TODO: Replace with actual backend API endpoint
          // Expected API response format:
          // {
          //   "students_profile": [
          //     {
          //       id: 1,
          //       year: "2022-23",
          //       pdfUrl: "https://example.com/documents/students-profile-2022-23.pdf",
          //       documentUrl: "https://example.com/documents/students-profile-2022-23.docx"
          //     },
          //     {
          //       id: 2,
          //       year: "2023-24",
          //       pdfUrl: "https://example.com/documents/students-profile-2023-24.pdf",
          //       documentUrl: "https://example.com/documents/students-profile-2023-24.docx"
          //     },
          //     {
          //       id: 3,
          //       year: "2024-25",
          //       pdfUrl: "https://example.com/documents/students-profile-2024-25.pdf",
          //       documentUrl: "https://example.com/documents/students-profile-2024-25.docx"
          //     },
          //     {
          //       id: 4,
          //       year: "2025-26",
          //       pdfUrl: "https://example.com/documents/students-profile-2025-26.pdf",
          //       documentUrl: "https://example.com/documents/students-profile-2025-26.docx"
          //     }
          //   ]
          // }
          // const response = await fetch('/api/admission/students-profile');
          // const data = await response.json();
          // setStudentsProfileData(data);
          
          // For now, use default data
          setStudentsProfileData({
            students_profile: [
              {
                id: 1,
                year: "2022-23",
                pdfUrl: null, // Will be populated from backend
                documentUrl: null // Will be populated from backend
              },
              {
                id: 2,
                year: "2023-24",
                pdfUrl: null, // Will be populated from backend
                documentUrl: null // Will be populated from backend
              },
              {
                id: 3,
                year: "2024-25",
                pdfUrl: null, // Will be populated from backend
                documentUrl: null // Will be populated from backend
              },
              {
                id: 4,
                year: "2025-26",
                pdfUrl: null, // Will be populated from backend
                documentUrl: null // Will be populated from backend
              }
            ]
          });
          setLoading(false);
        } catch (error) {
          console.error('Error fetching students profile data:', error);
          setStudentsProfileData({
            students_profile: [
              {
                id: 1,
                year: "2022-23",
                pdfUrl: null,
                documentUrl: null
              },
              {
                id: 2,
                year: "2023-24",
                pdfUrl: null,
                documentUrl: null
              },
              {
                id: 3,
                year: "2024-25",
                pdfUrl: null,
                documentUrl: null
              },
              {
                id: 4,
                year: "2025-26",
                pdfUrl: null,
                documentUrl: null
              }
            ]
          });
          setLoading(false);
        }
      };

      fetchStudentsProfileData();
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
            <h1 className="flex-1 text-center text-xl sm:text-2xl md:text-3xl font-bold tracking-wide">ADMISSION</h1>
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
                  
                  {/* Prospectus Specific Content */}
                  {selected === "prospectus" && (
                    <div className="mt-6">
                      {loading ? (
                        <div className="flex justify-center items-center py-8">
                          <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-[#0097B2]"></div>
                        </div>
                      ) : prospectusData?.prospectus ? (
                        <div className="space-y-6">
                          <div className="bg-gradient-to-br from-[#E6F3FF] via-[#F0F7FF] to-[#E6F3FF] rounded-lg border-2 border-[#234E70] p-4 sm:p-6 shadow-md mb-6">
                            <h3 className="text-base sm:text-lg font-bold text-[#234E70] mb-2">
                              Prospectus
                            </h3>
                            <p className="text-sm sm:text-base text-gray-700">
                              Browse through our admission prospectus for different academic years. Each prospectus contains 
                              comprehensive information about courses offered, eligibility criteria, admission procedures, 
                              fee structure, and important dates for the respective academic year.
                            </p>
                          </div>
                          
                          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                            {prospectusData.prospectus.map((item) => (
                              <div
                                key={item.id}
                                className="bg-white rounded-lg border-2 border-[#234E70] shadow-md hover:shadow-lg transition-shadow duration-200 p-4 sm:p-5"
                              >
                                <h4 className="text-base sm:text-lg font-bold text-[#234E70] mb-3 text-center">
                                  {item.year}
                                </h4>
                                <div className="space-y-2">
                                  {item.pdfUrl && (
                                    <button
                                      onClick={() => handleViewDocument(item.pdfUrl, 'pdf')}
                                      className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 bg-[#0097B2] hover:bg-[#007A9B] text-white rounded-lg transition-colors duration-200 shadow-md hover:shadow-lg font-medium text-xs sm:text-sm"
                                    >
                                      <svg 
                                        className="w-4 h-4 sm:w-5 sm:h-5" 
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
                                  {item.documentUrl && (
                                    <button
                                      onClick={() => handleViewDocument(item.documentUrl, 'doc')}
                                      className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 bg-[#FFAE50] hover:bg-[#E8963A] text-white rounded-lg transition-colors duration-200 shadow-md hover:shadow-lg font-medium text-xs sm:text-sm"
                                    >
                                      <svg 
                                        className="w-4 h-4 sm:w-5 sm:h-5" 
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
                                  {!item.pdfUrl && !item.documentUrl && (
                                    <div className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 bg-gray-100 text-gray-500 rounded-lg text-xs sm:text-sm">
                                      <svg 
                                        className="w-4 h-4 sm:w-5 sm:h-5" 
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
                              </div>
                            ))}
                          </div>
                        </div>
                      ) : null}
                    </div>
                  )}

                  {/* Students Profile Specific Content */}
                  {selected === "students-profile" && (
                    <div className="mt-6">
                      {loading ? (
                        <div className="flex justify-center items-center py-8">
                          <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-[#0097B2]"></div>
                        </div>
                      ) : studentsProfileData?.students_profile ? (
                        <div className="space-y-6">
                          <div className="bg-gradient-to-br from-[#E6F3FF] via-[#F0F7FF] to-[#E6F3FF] rounded-lg border-2 border-[#234E70] p-4 sm:p-6 shadow-md mb-6">
                            <h3 className="text-base sm:text-lg font-bold text-[#234E70] mb-2">
                              Students Profile
                            </h3>
                            <p className="text-sm sm:text-base text-gray-700">
                              Explore student profile statistics and demographics for different academic years. Each profile 
                              provides detailed information about student enrollment, demographic distribution, academic 
                              performance, and various other relevant statistics.
                            </p>
                          </div>
                          
                          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                            {studentsProfileData.students_profile.map((item) => (
                              <div
                                key={item.id}
                                className="bg-white rounded-lg border-2 border-[#234E70] shadow-md hover:shadow-lg transition-shadow duration-200 p-4 sm:p-5"
                              >
                                <h4 className="text-base sm:text-lg font-bold text-[#234E70] mb-3 text-center">
                                  {item.year}
                                </h4>
                                <div className="space-y-2">
                                  {item.pdfUrl && (
                                    <button
                                      onClick={() => handleViewDocument(item.pdfUrl, 'pdf')}
                                      className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 bg-[#0097B2] hover:bg-[#007A9B] text-white rounded-lg transition-colors duration-200 shadow-md hover:shadow-lg font-medium text-xs sm:text-sm"
                                    >
                                      <svg 
                                        className="w-4 h-4 sm:w-5 sm:h-5" 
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
                                  {item.documentUrl && (
                                    <button
                                      onClick={() => handleViewDocument(item.documentUrl, 'doc')}
                                      className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 bg-[#FFAE50] hover:bg-[#E8963A] text-white rounded-lg transition-colors duration-200 shadow-md hover:shadow-lg font-medium text-xs sm:text-sm"
                                    >
                                      <svg 
                                        className="w-4 h-4 sm:w-5 sm:h-5" 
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
                                  {!item.pdfUrl && !item.documentUrl && (
                                    <div className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 bg-gray-100 text-gray-500 rounded-lg text-xs sm:text-sm">
                                      <svg 
                                        className="w-4 h-4 sm:w-5 sm:h-5" 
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
                              </div>
                            ))}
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


