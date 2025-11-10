"use client";

import { useState, useEffect } from "react";
import Topbar from "@/components/Topbar";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function DistanceLearningPage() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [selected, setSelected] = useState("suk-distance-admission");
  const [maApprovalData, setMaApprovalData] = useState(null);
  const [mcomApprovalData, setMcomApprovalData] = useState(null);
  const [admissionDetailsData, setAdmissionDetailsData] = useState(null);
  const [loading, setLoading] = useState(false);

  const navItems = [
    { id: "suk-distance-admission", name: "Shivaji University, Kolhapur Distance Admission" },
    { id: "ma-approval-letter", name: "M. A. on Distance Mode Approval Letter - Shivaji University Kolhapur" },
    { id: "mcom-approval-letter", name: "M. Com. on Distance Mode Approval Letter - Shivaji University Kolhapur" },
    { id: "admission-details", name: "M. A. - M. Com. Admission Details - Distance Education - Shivaji University Kolhapur" },
  ];

  const descriptions = {
    "suk-distance-admission": "Shivaji University, Kolhapur Distance Admission information and portal.",
    "ma-approval-letter": "M. A. on Distance Mode Approval Letter from Shivaji University Kolhapur.",
    "mcom-approval-letter": "M. Com. on Distance Mode Approval Letter from Shivaji University Kolhapur.",
    "admission-details": "M. A. and M. Com. Admission Details for Distance Education at Shivaji University Kolhapur.",
  };

  // Fetch M. A. Approval Letter data from backend
  useEffect(() => {
    if (selected === "ma-approval-letter") {
      const fetchMaApprovalData = async () => {
        setLoading(true);
        try {
          // TODO: Replace with actual backend API endpoint
          // Expected API response format:
          // {
          //   "title": "M. A. on Distance Mode Approval Letter - Shivaji University Kolhapur",
          //   "description": "Approval letter for M. A. program in distance mode from Shivaji University Kolhapur.",
          //   "pdfUrl": "https://example.com/documents/ma-approval-letter.pdf",
          //   "documentUrl": "https://example.com/documents/ma-approval-letter.docx"
          // }
          // const response = await fetch('/api/distance-learning/ma-approval-letter');
          // const data = await response.json();
          // setMaApprovalData(data);
          
          // For now, use default data
          setMaApprovalData({
            title: "M. A. on Distance Mode Approval Letter - Shivaji University Kolhapur",
            description: "Access the approval letter for M. A. program in distance mode from Shivaji University Kolhapur. This document contains official authorization and details regarding the distance education program.",
            pdfUrl: null, // Will be populated from backend
            documentUrl: null // Will be populated from backend
          });
          setLoading(false);
        } catch (error) {
          console.error('Error fetching M. A. approval letter data:', error);
          setMaApprovalData({
            title: "M. A. on Distance Mode Approval Letter - Shivaji University Kolhapur",
            description: "Access the approval letter for M. A. program in distance mode from Shivaji University Kolhapur. This document contains official authorization and details regarding the distance education program.",
            pdfUrl: null,
            documentUrl: null
          });
          setLoading(false);
        }
      };

      fetchMaApprovalData();
    }
  }, [selected]);

  // Fetch M. Com. Approval Letter data from backend
  useEffect(() => {
    if (selected === "mcom-approval-letter") {
      const fetchMcomApprovalData = async () => {
        setLoading(true);
        try {
          // TODO: Replace with actual backend API endpoint
          // Expected API response format:
          // {
          //   "title": "M. Com. on Distance Mode Approval Letter - Shivaji University Kolhapur",
          //   "description": "Approval letter for M. Com. program in distance mode from Shivaji University Kolhapur.",
          //   "pdfUrl": "https://example.com/documents/mcom-approval-letter.pdf",
          //   "documentUrl": "https://example.com/documents/mcom-approval-letter.docx"
          // }
          // const response = await fetch('/api/distance-learning/mcom-approval-letter');
          // const data = await response.json();
          // setMcomApprovalData(data);
          
          // For now, use default data
          setMcomApprovalData({
            title: "M. Com. on Distance Mode Approval Letter - Shivaji University Kolhapur",
            description: "Access the approval letter for M. Com. program in distance mode from Shivaji University Kolhapur. This document contains official authorization and details regarding the distance education program.",
            pdfUrl: null, // Will be populated from backend
            documentUrl: null // Will be populated from backend
          });
          setLoading(false);
        } catch (error) {
          console.error('Error fetching M. Com. approval letter data:', error);
          setMcomApprovalData({
            title: "M. Com. on Distance Mode Approval Letter - Shivaji University Kolhapur",
            description: "Access the approval letter for M. Com. program in distance mode from Shivaji University Kolhapur. This document contains official authorization and details regarding the distance education program.",
            pdfUrl: null,
            documentUrl: null
          });
          setLoading(false);
        }
      };

      fetchMcomApprovalData();
    }
  }, [selected]);

  // Fetch Admission Details data from backend
  useEffect(() => {
    if (selected === "admission-details") {
      const fetchAdmissionDetailsData = async () => {
        setLoading(true);
        try {
          // TODO: Replace with actual backend API endpoint
          // Expected API response format:
          // {
          //   "title": "M. A. - M. Com. Admission Details - Distance Education - Shivaji University Kolhapur",
          //   "description": "Admission details for M. A. and M. Com. programs in distance education mode.",
          //   "pdfUrl": "https://example.com/documents/admission-details.pdf",
          //   "documentUrl": "https://example.com/documents/admission-details.docx"
          // }
          // const response = await fetch('/api/distance-learning/admission-details');
          // const data = await response.json();
          // setAdmissionDetailsData(data);
          
          // For now, use default data
          setAdmissionDetailsData({
            title: "M. A. - M. Com. Admission Details - Distance Education - Shivaji University Kolhapur",
            description: "Access comprehensive admission details for M. A. and M. Com. programs offered through distance education mode at Shivaji University Kolhapur. This document includes eligibility criteria, admission procedures, fee structure, and important dates.",
            pdfUrl: null, // Will be populated from backend
            documentUrl: null // Will be populated from backend
          });
          setLoading(false);
        } catch (error) {
          console.error('Error fetching admission details data:', error);
          setAdmissionDetailsData({
            title: "M. A. - M. Com. Admission Details - Distance Education - Shivaji University Kolhapur",
            description: "Access comprehensive admission details for M. A. and M. Com. programs offered through distance education mode at Shivaji University Kolhapur. This document includes eligibility criteria, admission procedures, fee structure, and important dates.",
            pdfUrl: null,
            documentUrl: null
          });
          setLoading(false);
        }
      };

      fetchAdmissionDetailsData();
    }
  }, [selected]);

  const handleViewDocument = (url, type = 'pdf') => {
    if (url) {
      window.open(url, '_blank');
    } else {
      alert(`${type === 'pdf' ? 'PDF' : 'Document'} is not available yet. Please check back later.`);
    }
  };

  const handleExternalLink = (url) => {
    if (url) {
      window.open(url, '_blank');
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
            <h1 className="flex-1 text-center text-xl sm:text-2xl md:text-3xl font-bold tracking-wide">DISTANCE LEARNING</h1>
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
                  <button key={item.id} onClick={() => setSelected(item.id)} className={`w-full flex items-center justify-between px-4 py-3 text-xs sm:text-sm font-medium text-left transition-colors ${selected === item.id ? "bg-[#FFAE50] text-white" : "text-gray-700 hover:text-[#0097B2] hover:bg-gray-50"}`} aria-current={selected === item.id ? "page" : undefined}>
                    <span className="flex-1 break-words pr-2">{item.name}</span>
                    <span className={`flex-shrink-0 inline-flex w-2 h-2 rounded-full ${selected === item.id ? "bg-white" : "bg-[#B6862C] opacity-60"}`}></span>
                  </button>
                ))}
              </nav>
            </aside>

            <section className="md:col-span-9">
              <div className="bg-white rounded-lg border border-gray-200 shadow p-4 sm:p-6 animate-slideIn">
                <div className="animate-fadeIn">
                  <h2 className="text-lg sm:text-xl font-semibold text-[#234E70] mb-2">{navItems.find(n=>n.id===selected)?.name}</h2>
                  <p className="text-sm sm:text-base text-gray-700 mb-4">{descriptions[selected]}</p>
                  
                  {/* Shivaji University Distance Admission Content */}
                  {selected === "suk-distance-admission" && (
                    <div className="mt-6">
                      <div className="bg-gradient-to-br from-[#E6F3FF] via-[#F0F7FF] to-[#E6F3FF] rounded-lg border-2 border-[#234E70] p-4 sm:p-6 shadow-md">
                        <h3 className="text-base sm:text-lg font-bold text-[#234E70] mb-3">
                          Shivaji University, Kolhapur Distance Admission
                        </h3>
                        <p className="text-sm sm:text-base text-gray-700 mb-4">
                          Access the official distance education admission portal of Shivaji University, Kolhapur. 
                          Find information about admission procedures, courses offered, eligibility criteria, and 
                          application process for distance learning programs.
                        </p>
                        <div className="flex flex-wrap gap-3">
                          <button
                            onClick={() => handleExternalLink("https://www.unishivaji.ac.in/mdistedu/distance-home")}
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
                                d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" 
                              />
                            </svg>
                            <span>Visit Admission Portal</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* M. A. Approval Letter Content */}
                  {selected === "ma-approval-letter" && (
                    <div className="mt-6">
                      {loading ? (
                        <div className="flex justify-center items-center py-8">
                          <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-[#0097B2]"></div>
                        </div>
                      ) : maApprovalData ? (
                        <div className="bg-gradient-to-br from-[#E6F3FF] via-[#F0F7FF] to-[#E6F3FF] rounded-lg border-2 border-[#234E70] p-4 sm:p-6 shadow-md">
                          <h3 className="text-base sm:text-lg font-bold text-[#234E70] mb-3">
                            {maApprovalData.title}
                          </h3>
                          <p className="text-sm sm:text-base text-gray-700 mb-4">
                            {maApprovalData.description}
                          </p>
                          <div className="flex flex-wrap gap-3">
                            {maApprovalData.pdfUrl && (
                              <button
                                onClick={() => handleViewDocument(maApprovalData.pdfUrl, 'pdf')}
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
                            {maApprovalData.documentUrl && (
                              <button
                                onClick={() => handleViewDocument(maApprovalData.documentUrl, 'doc')}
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
                            {!maApprovalData.pdfUrl && !maApprovalData.documentUrl && (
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

                  {/* M. Com. Approval Letter Content */}
                  {selected === "mcom-approval-letter" && (
                    <div className="mt-6">
                      {loading ? (
                        <div className="flex justify-center items-center py-8">
                          <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-[#0097B2]"></div>
                        </div>
                      ) : mcomApprovalData ? (
                        <div className="bg-gradient-to-br from-[#E6F3FF] via-[#F0F7FF] to-[#E6F3FF] rounded-lg border-2 border-[#234E70] p-4 sm:p-6 shadow-md">
                          <h3 className="text-base sm:text-lg font-bold text-[#234E70] mb-3">
                            {mcomApprovalData.title}
                          </h3>
                          <p className="text-sm sm:text-base text-gray-700 mb-4">
                            {mcomApprovalData.description}
                          </p>
                          <div className="flex flex-wrap gap-3">
                            {mcomApprovalData.pdfUrl && (
                              <button
                                onClick={() => handleViewDocument(mcomApprovalData.pdfUrl, 'pdf')}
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
                            {mcomApprovalData.documentUrl && (
                              <button
                                onClick={() => handleViewDocument(mcomApprovalData.documentUrl, 'doc')}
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
                            {!mcomApprovalData.pdfUrl && !mcomApprovalData.documentUrl && (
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

                  {/* Admission Details Content */}
                  {selected === "admission-details" && (
                    <div className="mt-6">
                      {loading ? (
                        <div className="flex justify-center items-center py-8">
                          <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-[#0097B2]"></div>
                        </div>
                      ) : admissionDetailsData ? (
                        <div className="bg-gradient-to-br from-[#E6F3FF] via-[#F0F7FF] to-[#E6F3FF] rounded-lg border-2 border-[#234E70] p-4 sm:p-6 shadow-md">
                          <h3 className="text-base sm:text-lg font-bold text-[#234E70] mb-3">
                            {admissionDetailsData.title}
                          </h3>
                          <p className="text-sm sm:text-base text-gray-700 mb-4">
                            {admissionDetailsData.description}
                          </p>
                          <div className="flex flex-wrap gap-3">
                            {admissionDetailsData.pdfUrl && (
                              <button
                                onClick={() => handleViewDocument(admissionDetailsData.pdfUrl, 'pdf')}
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
                            {admissionDetailsData.documentUrl && (
                              <button
                                onClick={() => handleViewDocument(admissionDetailsData.documentUrl, 'doc')}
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
                            {!admissionDetailsData.pdfUrl && !admissionDetailsData.documentUrl && (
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


