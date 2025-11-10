"use client";

import { useState, useEffect } from "react";
import Topbar from "@/components/Topbar";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function CollegePublicationPage() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [selected, setSelected] = useState("college-magazines");
  const [magazinesData, setMagazinesData] = useState(null);
  const [booksAndProceedingsData, setBooksAndProceedingsData] = useState(null);
  const [webinarData, setWebinarData] = useState(null);
  const [conferenceData, setConferenceData] = useState(null);
  const [specialIssue16Vol6A, setSpecialIssue16Vol6A] = useState(null);
  const [specialIssue16Vol6B, setSpecialIssue16Vol6B] = useState(null);
  const [specialIssue16Vol6C, setSpecialIssue16Vol6C] = useState(null);
  const [alumniBookletData, setAlumniBookletData] = useState(null);
  const [loading, setLoading] = useState(false);

  const navItems = [
    { id: "college-magazines", name: "College Magazines" },
    { id: "books-and-proceedings", name: "Books and Proceedings" },
    { id: "national-webinar", name: "One Day National Webinar on Study of Literature and Language: Opportunities and Challenges in the AI Era" },
    { id: "international-conference", name: "One Day Multidisciplinary International Conference on Viksit Bharat: Sustainable Development through World Peace" },
    { id: "special-issue-16-vol-6a", name: "Special Issue 16 Volume VI (A)" },
    { id: "special-issue-16-vol-6b", name: "Special Issue 16 Volume VI (B)" },
    { id: "special-issue-16-vol-6c", name: "Special Issue 16 Volume VI (C)" },
    { id: "alumni-booklet", name: "Alumni Booklet" },
  ];

  const descriptions = {
    "college-magazines": "College magazines and publications from different academic years.",
    "books-and-proceedings": "Books and proceedings published by the college.",
    "national-webinar": "One Day National Webinar on Study of Literature and Language: Opportunities and Challenges in the AI Era.",
    "international-conference": "One Day Multidisciplinary International Conference on Viksit Bharat: Sustainable Development through World Peace.",
    "special-issue-16-vol-6a": "Special Issue 16 Volume VI (A) publications.",
    "special-issue-16-vol-6b": "Special Issue 16 Volume VI (B) publications.",
    "special-issue-16-vol-6c": "Special Issue 16 Volume VI (C) publications.",
    "alumni-booklet": "Alumni booklet and directory.",
  };

  // Fetch College Magazines data from backend
  useEffect(() => {
    if (selected === "college-magazines") {
      const fetchMagazinesData = async () => {
        setLoading(true);
        try {
          // TODO: Replace with actual backend API endpoint
          // Expected API response format:
          // {
          //   "magazines": [
          //     {
          //       id: 1,
          //       year: "2021-22",
          //       pdfUrl: "https://example.com/documents/magazine-2021-22.pdf",
          //       documentUrl: "https://example.com/documents/magazine-2021-22.docx"
          //     },
          //     {
          //       id: 2,
          //       year: "2022-23",
          //       pdfUrl: "https://example.com/documents/magazine-2022-23.pdf",
          //       documentUrl: "https://example.com/documents/magazine-2022-23.docx"
          //     },
          //     {
          //       id: 3,
          //       year: "2023-24",
          //       pdfUrl: "https://example.com/documents/magazine-2023-24.pdf",
          //       documentUrl: "https://example.com/documents/magazine-2023-24.docx"
          //     }
          //   ]
          // }
          // const response = await fetch('/api/college-publication/magazines');
          // const data = await response.json();
          // setMagazinesData(data);
          
          // For now, use default data
          setMagazinesData({
            magazines: [
              {
                id: 1,
                year: "2021-22",
                pdfUrl: null, // Will be populated from backend
                documentUrl: null // Will be populated from backend
              },
              {
                id: 2,
                year: "2022-23",
                pdfUrl: null, // Will be populated from backend
                documentUrl: null // Will be populated from backend
              },
              {
                id: 3,
                year: "2023-24",
                pdfUrl: null, // Will be populated from backend
                documentUrl: null // Will be populated from backend
              }
            ]
          });
          setLoading(false);
        } catch (error) {
          console.error('Error fetching magazines data:', error);
          setMagazinesData({
            magazines: [
              {
                id: 1,
                year: "2021-22",
                pdfUrl: null,
                documentUrl: null
              },
              {
                id: 2,
                year: "2022-23",
                pdfUrl: null,
                documentUrl: null
              },
              {
                id: 3,
                year: "2023-24",
                pdfUrl: null,
                documentUrl: null
              }
            ]
          });
          setLoading(false);
        }
      };

      fetchMagazinesData();
    }
  }, [selected]);

  // Fetch Books and Proceedings data from backend
  useEffect(() => {
    if (selected === "books-and-proceedings") {
      const fetchBooksAndProceedingsData = async () => {
        setLoading(true);
        try {
          // TODO: Replace with actual backend API endpoint
          // Expected API response format:
          // {
          //   "books_and_proceedings": [
          //     {
          //       id: 1,
          //       year: "2022-23",
          //       pdfUrl: "https://example.com/documents/books-proceedings-2022-23.pdf",
          //       documentUrl: "https://example.com/documents/books-proceedings-2022-23.docx"
          //     },
          //     {
          //       id: 2,
          //       year: "2023-24",
          //       pdfUrl: "https://example.com/documents/books-proceedings-2023-24.pdf",
          //       documentUrl: "https://example.com/documents/books-proceedings-2023-24.docx"
          //     },
          //     {
          //       id: 3,
          //       year: "2024-25",
          //       pdfUrl: "https://example.com/documents/books-proceedings-2024-25.pdf",
          //       documentUrl: "https://example.com/documents/books-proceedings-2024-25.docx"
          //     }
          //   ]
          // }
          // const response = await fetch('/api/college-publication/books-and-proceedings');
          // const data = await response.json();
          // setBooksAndProceedingsData(data);
          
          // For now, use default data
          setBooksAndProceedingsData({
            books_and_proceedings: [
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
              }
            ]
          });
          setLoading(false);
        } catch (error) {
          console.error('Error fetching books and proceedings data:', error);
          setBooksAndProceedingsData({
            books_and_proceedings: [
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
              }
            ]
          });
          setLoading(false);
        }
      };

      fetchBooksAndProceedingsData();
    }
  }, [selected]);

  // Fetch National Webinar data from backend
  useEffect(() => {
    if (selected === "national-webinar") {
      const fetchWebinarData = async () => {
        setLoading(true);
        try {
          // TODO: Replace with actual backend API endpoint
          // Expected API response format:
          // {
          //   "title": "One Day National Webinar on Study of Literature and Language: Opportunities and Challenges in the AI Era",
          //   "description": "Description of the webinar...",
          //   "pdfUrl": "https://example.com/documents/national-webinar.pdf",
          //   "documentUrl": "https://example.com/documents/national-webinar.docx"
          // }
          // const response = await fetch('/api/college-publication/national-webinar');
          // const data = await response.json();
          // setWebinarData(data);
          
          // For now, use default data
          setWebinarData({
            title: "One Day National Webinar on Study of Literature and Language: Opportunities and Challenges in the AI Era",
            description: "Explore the proceedings and materials from the One Day National Webinar focused on the study of literature and language in the context of Artificial Intelligence. This webinar addressed the opportunities and challenges that AI presents to the field of literature and language studies.",
            pdfUrl: null, // Will be populated from backend
            documentUrl: null // Will be populated from backend
          });
          setLoading(false);
        } catch (error) {
          console.error('Error fetching national webinar data:', error);
          setWebinarData({
            title: "One Day National Webinar on Study of Literature and Language: Opportunities and Challenges in the AI Era",
            description: "Explore the proceedings and materials from the One Day National Webinar focused on the study of literature and language in the context of Artificial Intelligence. This webinar addressed the opportunities and challenges that AI presents to the field of literature and language studies.",
            pdfUrl: null,
            documentUrl: null
          });
          setLoading(false);
        }
      };

      fetchWebinarData();
    }
  }, [selected]);

  // Fetch International Conference data from backend
  useEffect(() => {
    if (selected === "international-conference") {
      const fetchConferenceData = async () => {
        setLoading(true);
        try {
          // TODO: Replace with actual backend API endpoint
          // Expected API response format:
          // {
          //   "title": "One Day Multidisciplinary International Conference on Viksit Bharat: Sustainable Development through World Peace",
          //   "description": "Description of the conference...",
          //   "pdfUrl": "https://example.com/documents/international-conference.pdf",
          //   "documentUrl": "https://example.com/documents/international-conference.docx"
          // }
          // const response = await fetch('/api/college-publication/international-conference');
          // const data = await response.json();
          // setConferenceData(data);
          
          // For now, use default data
          setConferenceData({
            title: "One Day Multidisciplinary International Conference on Viksit Bharat: Sustainable Development through World Peace",
            description: "Access the proceedings and resources from the One Day Multidisciplinary International Conference on Viksit Bharat. This conference explored sustainable development approaches and their connection to world peace, bringing together experts from various disciplines.",
            pdfUrl: null, // Will be populated from backend
            documentUrl: null // Will be populated from backend
          });
          setLoading(false);
        } catch (error) {
          console.error('Error fetching international conference data:', error);
          setConferenceData({
            title: "One Day Multidisciplinary International Conference on Viksit Bharat: Sustainable Development through World Peace",
            description: "Access the proceedings and resources from the One Day Multidisciplinary International Conference on Viksit Bharat. This conference explored sustainable development approaches and their connection to world peace, bringing together experts from various disciplines.",
            pdfUrl: null,
            documentUrl: null
          });
          setLoading(false);
        }
      };

      fetchConferenceData();
    }
  }, [selected]);

  // Fetch Special Issue 16 Volume VI (A) data from backend
  useEffect(() => {
    if (selected === "special-issue-16-vol-6a") {
      const fetchSpecialIssue16Vol6A = async () => {
        setLoading(true);
        try {
          // TODO: Replace with actual backend API endpoint
          // Expected API response format:
          // {
          //   "title": "Special Issue 16 Volume VI (A)",
          //   "description": "Description of the special issue...",
          //   "pdfUrl": "https://example.com/documents/special-issue-16-vol-6a.pdf",
          //   "documentUrl": "https://example.com/documents/special-issue-16-vol-6a.docx"
          // }
          // const response = await fetch('/api/college-publication/special-issue-16-vol-6a');
          // const data = await response.json();
          // setSpecialIssue16Vol6A(data);
          
          // For now, use default data
          setSpecialIssue16Vol6A({
            title: "Special Issue 16 Volume VI (A)",
            description: "Access the Special Issue 16 Volume VI (A) publication. This special issue contains curated research articles, academic papers, and scholarly contributions covering various topics and disciplines.",
            pdfUrl: null, // Will be populated from backend
            documentUrl: null // Will be populated from backend
          });
          setLoading(false);
        } catch (error) {
          console.error('Error fetching special issue 16 vol 6a data:', error);
          setSpecialIssue16Vol6A({
            title: "Special Issue 16 Volume VI (A)",
            description: "Access the Special Issue 16 Volume VI (A) publication. This special issue contains curated research articles, academic papers, and scholarly contributions covering various topics and disciplines.",
            pdfUrl: null,
            documentUrl: null
          });
          setLoading(false);
        }
      };

      fetchSpecialIssue16Vol6A();
    }
  }, [selected]);

  // Fetch Special Issue 16 Volume VI (B) data from backend
  useEffect(() => {
    if (selected === "special-issue-16-vol-6b") {
      const fetchSpecialIssue16Vol6B = async () => {
        setLoading(true);
        try {
          // TODO: Replace with actual backend API endpoint
          // Expected API response format:
          // {
          //   "title": "Special Issue 16 Volume VI (B)",
          //   "description": "Description of the special issue...",
          //   "pdfUrl": "https://example.com/documents/special-issue-16-vol-6b.pdf",
          //   "documentUrl": "https://example.com/documents/special-issue-16-vol-6b.docx"
          // }
          // const response = await fetch('/api/college-publication/special-issue-16-vol-6b');
          // const data = await response.json();
          // setSpecialIssue16Vol6B(data);
          
          // For now, use default data
          setSpecialIssue16Vol6B({
            title: "Special Issue 16 Volume VI (B)",
            description: "Access the Special Issue 16 Volume VI (B) publication. This special issue contains curated research articles, academic papers, and scholarly contributions covering various topics and disciplines.",
            pdfUrl: null, // Will be populated from backend
            documentUrl: null // Will be populated from backend
          });
          setLoading(false);
        } catch (error) {
          console.error('Error fetching special issue 16 vol 6b data:', error);
          setSpecialIssue16Vol6B({
            title: "Special Issue 16 Volume VI (B)",
            description: "Access the Special Issue 16 Volume VI (B) publication. This special issue contains curated research articles, academic papers, and scholarly contributions covering various topics and disciplines.",
            pdfUrl: null,
            documentUrl: null
          });
          setLoading(false);
        }
      };

      fetchSpecialIssue16Vol6B();
    }
  }, [selected]);

  // Fetch Special Issue 16 Volume VI (C) data from backend
  useEffect(() => {
    if (selected === "special-issue-16-vol-6c") {
      const fetchSpecialIssue16Vol6C = async () => {
        setLoading(true);
        try {
          // TODO: Replace with actual backend API endpoint
          // Expected API response format:
          // {
          //   "title": "Special Issue 16 Volume VI (C)",
          //   "description": "Description of the special issue...",
          //   "pdfUrl": "https://example.com/documents/special-issue-16-vol-6c.pdf",
          //   "documentUrl": "https://example.com/documents/special-issue-16-vol-6c.docx"
          // }
          // const response = await fetch('/api/college-publication/special-issue-16-vol-6c');
          // const data = await response.json();
          // setSpecialIssue16Vol6C(data);
          
          // For now, use default data
          setSpecialIssue16Vol6C({
            title: "Special Issue 16 Volume VI (C)",
            description: "Access the Special Issue 16 Volume VI (C) publication. This special issue contains curated research articles, academic papers, and scholarly contributions covering various topics and disciplines.",
            pdfUrl: null, // Will be populated from backend
            documentUrl: null // Will be populated from backend
          });
          setLoading(false);
        } catch (error) {
          console.error('Error fetching special issue 16 vol 6c data:', error);
          setSpecialIssue16Vol6C({
            title: "Special Issue 16 Volume VI (C)",
            description: "Access the Special Issue 16 Volume VI (C) publication. This special issue contains curated research articles, academic papers, and scholarly contributions covering various topics and disciplines.",
            pdfUrl: null,
            documentUrl: null
          });
          setLoading(false);
        }
      };

      fetchSpecialIssue16Vol6C();
    }
  }, [selected]);

  // Fetch Alumni Booklet data from backend
  useEffect(() => {
    if (selected === "alumni-booklet") {
      const fetchAlumniBookletData = async () => {
        setLoading(true);
        try {
          // TODO: Replace with actual backend API endpoint
          // Expected API response format:
          // {
          //   "title": "Alumni Booklet",
          //   "description": "Description of the alumni booklet...",
          //   "pdfUrl": "https://example.com/documents/alumni-booklet.pdf",
          //   "documentUrl": "https://example.com/documents/alumni-booklet.docx"
          // }
          // const response = await fetch('/api/college-publication/alumni-booklet');
          // const data = await response.json();
          // setAlumniBookletData(data);
          
          // For now, use default data
          setAlumniBookletData({
            title: "Alumni Booklet",
            description: "Explore our Alumni Booklet featuring profiles, achievements, and contributions of our distinguished alumni. This comprehensive directory showcases the success stories of our graduates and their impact in various fields and industries.",
            pdfUrl: null, // Will be populated from backend
            documentUrl: null // Will be populated from backend
          });
          setLoading(false);
        } catch (error) {
          console.error('Error fetching alumni booklet data:', error);
          setAlumniBookletData({
            title: "Alumni Booklet",
            description: "Explore our Alumni Booklet featuring profiles, achievements, and contributions of our distinguished alumni. This comprehensive directory showcases the success stories of our graduates and their impact in various fields and industries.",
            pdfUrl: null,
            documentUrl: null
          });
          setLoading(false);
        }
      };

      fetchAlumniBookletData();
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
            <h1 className="flex-1 text-center text-xl sm:text-2xl md:text-3xl font-bold tracking-wide">COLLEGE PUBLICATION</h1>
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
                  
                  {/* College Magazines Specific Content */}
                  {selected === "college-magazines" && (
                    <div className="mt-6">
                      {loading ? (
                        <div className="flex justify-center items-center py-8">
                          <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-[#0097B2]"></div>
                        </div>
                      ) : magazinesData?.magazines ? (
                        <div className="space-y-6">
                          <div className="bg-gradient-to-br from-[#E6F3FF] via-[#F0F7FF] to-[#E6F3FF] rounded-lg border-2 border-[#234E70] p-4 sm:p-6 shadow-md mb-6">
                            <h3 className="text-base sm:text-lg font-bold text-[#234E70] mb-2">
                              College Magazines
                            </h3>
                            <p className="text-sm sm:text-base text-gray-700">
                              Browse through our college magazines from different academic years. Each magazine contains 
                              articles, student contributions, events coverage, and highlights of various activities 
                              and achievements throughout the academic year.
                            </p>
                          </div>
                          
                          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            {magazinesData.magazines.map((magazine) => (
                              <div
                                key={magazine.id}
                                className="bg-white rounded-lg border-2 border-[#234E70] shadow-md hover:shadow-lg transition-shadow duration-200 p-4 sm:p-5"
                              >
                                <h4 className="text-base sm:text-lg font-bold text-[#234E70] mb-3 text-center">
                                  {magazine.year}
                                </h4>
                                <div className="space-y-2">
                                  {magazine.pdfUrl && (
                                    <button
                                      onClick={() => handleViewDocument(magazine.pdfUrl, 'pdf')}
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
                                  {magazine.documentUrl && (
                                    <button
                                      onClick={() => handleViewDocument(magazine.documentUrl, 'doc')}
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
                                  {!magazine.pdfUrl && !magazine.documentUrl && (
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

                  {/* Books and Proceedings Specific Content */}
                  {selected === "books-and-proceedings" && (
                    <div className="mt-6">
                      {loading ? (
                        <div className="flex justify-center items-center py-8">
                          <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-[#0097B2]"></div>
                        </div>
                      ) : booksAndProceedingsData?.books_and_proceedings ? (
                        <div className="space-y-6">
                          <div className="bg-gradient-to-br from-[#E6F3FF] via-[#F0F7FF] to-[#E6F3FF] rounded-lg border-2 border-[#234E70] p-4 sm:p-6 shadow-md mb-6">
                            <h3 className="text-base sm:text-lg font-bold text-[#234E70] mb-2">
                              Books and Proceedings
                            </h3>
                            <p className="text-sm sm:text-base text-gray-700">
                              Explore books and proceedings published by the college faculty and researchers. 
                              These publications showcase academic research, scholarly work, and contributions 
                              to various fields of knowledge across different academic years.
                            </p>
                          </div>
                          
                          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            {booksAndProceedingsData.books_and_proceedings.map((item) => (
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

                  {/* National Webinar Specific Content */}
                  {selected === "national-webinar" && (
                    <div className="mt-6">
                      {loading ? (
                        <div className="flex justify-center items-center py-8">
                          <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-[#0097B2]"></div>
                        </div>
                      ) : webinarData ? (
                        <div className="bg-gradient-to-br from-[#E6F3FF] via-[#F0F7FF] to-[#E6F3FF] rounded-lg border-2 border-[#234E70] p-4 sm:p-6 shadow-md">
                          <h3 className="text-base sm:text-lg font-bold text-[#234E70] mb-3">
                            {webinarData.title}
                          </h3>
                          <p className="text-sm sm:text-base text-gray-700 mb-4">
                            {webinarData.description}
                          </p>
                          <div className="flex flex-wrap gap-3">
                            {webinarData.pdfUrl && (
                              <button
                                onClick={() => handleViewDocument(webinarData.pdfUrl, 'pdf')}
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
                            {webinarData.documentUrl && (
                              <button
                                onClick={() => handleViewDocument(webinarData.documentUrl, 'doc')}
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
                            {!webinarData.pdfUrl && !webinarData.documentUrl && (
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

                  {/* International Conference Specific Content */}
                  {selected === "international-conference" && (
                    <div className="mt-6">
                      {loading ? (
                        <div className="flex justify-center items-center py-8">
                          <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-[#0097B2]"></div>
                        </div>
                      ) : conferenceData ? (
                        <div className="bg-gradient-to-br from-[#E6F3FF] via-[#F0F7FF] to-[#E6F3FF] rounded-lg border-2 border-[#234E70] p-4 sm:p-6 shadow-md">
                          <h3 className="text-base sm:text-lg font-bold text-[#234E70] mb-3">
                            {conferenceData.title}
                          </h3>
                          <p className="text-sm sm:text-base text-gray-700 mb-4">
                            {conferenceData.description}
                          </p>
                          <div className="flex flex-wrap gap-3">
                            {conferenceData.pdfUrl && (
                              <button
                                onClick={() => handleViewDocument(conferenceData.pdfUrl, 'pdf')}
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
                            {conferenceData.documentUrl && (
                              <button
                                onClick={() => handleViewDocument(conferenceData.documentUrl, 'doc')}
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
                            {!conferenceData.pdfUrl && !conferenceData.documentUrl && (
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

                  {/* Special Issue 16 Volume VI (A) Specific Content */}
                  {selected === "special-issue-16-vol-6a" && (
                    <div className="mt-6">
                      {loading ? (
                        <div className="flex justify-center items-center py-8">
                          <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-[#0097B2]"></div>
                        </div>
                      ) : specialIssue16Vol6A ? (
                        <div className="bg-gradient-to-br from-[#E6F3FF] via-[#F0F7FF] to-[#E6F3FF] rounded-lg border-2 border-[#234E70] p-4 sm:p-6 shadow-md">
                          <h3 className="text-base sm:text-lg font-bold text-[#234E70] mb-3">
                            {specialIssue16Vol6A.title}
                          </h3>
                          <p className="text-sm sm:text-base text-gray-700 mb-4">
                            {specialIssue16Vol6A.description}
                          </p>
                          <div className="flex flex-wrap gap-3">
                            {specialIssue16Vol6A.pdfUrl && (
                              <button
                                onClick={() => handleViewDocument(specialIssue16Vol6A.pdfUrl, 'pdf')}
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
                            {specialIssue16Vol6A.documentUrl && (
                              <button
                                onClick={() => handleViewDocument(specialIssue16Vol6A.documentUrl, 'doc')}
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
                            {!specialIssue16Vol6A.pdfUrl && !specialIssue16Vol6A.documentUrl && (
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

                  {/* Special Issue 16 Volume VI (B) Specific Content */}
                  {selected === "special-issue-16-vol-6b" && (
                    <div className="mt-6">
                      {loading ? (
                        <div className="flex justify-center items-center py-8">
                          <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-[#0097B2]"></div>
                        </div>
                      ) : specialIssue16Vol6B ? (
                        <div className="bg-gradient-to-br from-[#E6F3FF] via-[#F0F7FF] to-[#E6F3FF] rounded-lg border-2 border-[#234E70] p-4 sm:p-6 shadow-md">
                          <h3 className="text-base sm:text-lg font-bold text-[#234E70] mb-3">
                            {specialIssue16Vol6B.title}
                          </h3>
                          <p className="text-sm sm:text-base text-gray-700 mb-4">
                            {specialIssue16Vol6B.description}
                          </p>
                          <div className="flex flex-wrap gap-3">
                            {specialIssue16Vol6B.pdfUrl && (
                              <button
                                onClick={() => handleViewDocument(specialIssue16Vol6B.pdfUrl, 'pdf')}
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
                            {specialIssue16Vol6B.documentUrl && (
                              <button
                                onClick={() => handleViewDocument(specialIssue16Vol6B.documentUrl, 'doc')}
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
                            {!specialIssue16Vol6B.pdfUrl && !specialIssue16Vol6B.documentUrl && (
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

                  {/* Special Issue 16 Volume VI (C) Specific Content */}
                  {selected === "special-issue-16-vol-6c" && (
                    <div className="mt-6">
                      {loading ? (
                        <div className="flex justify-center items-center py-8">
                          <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-[#0097B2]"></div>
                        </div>
                      ) : specialIssue16Vol6C ? (
                        <div className="bg-gradient-to-br from-[#E6F3FF] via-[#F0F7FF] to-[#E6F3FF] rounded-lg border-2 border-[#234E70] p-4 sm:p-6 shadow-md">
                          <h3 className="text-base sm:text-lg font-bold text-[#234E70] mb-3">
                            {specialIssue16Vol6C.title}
                          </h3>
                          <p className="text-sm sm:text-base text-gray-700 mb-4">
                            {specialIssue16Vol6C.description}
                          </p>
                          <div className="flex flex-wrap gap-3">
                            {specialIssue16Vol6C.pdfUrl && (
                              <button
                                onClick={() => handleViewDocument(specialIssue16Vol6C.pdfUrl, 'pdf')}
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
                            {specialIssue16Vol6C.documentUrl && (
                              <button
                                onClick={() => handleViewDocument(specialIssue16Vol6C.documentUrl, 'doc')}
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
                            {!specialIssue16Vol6C.pdfUrl && !specialIssue16Vol6C.documentUrl && (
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

                  {/* Alumni Booklet Specific Content */}
                  {selected === "alumni-booklet" && (
                    <div className="mt-6">
                      {loading ? (
                        <div className="flex justify-center items-center py-8">
                          <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-[#0097B2]"></div>
                        </div>
                      ) : alumniBookletData ? (
                        <div className="bg-gradient-to-br from-[#E6F3FF] via-[#F0F7FF] to-[#E6F3FF] rounded-lg border-2 border-[#234E70] p-4 sm:p-6 shadow-md">
                          <h3 className="text-base sm:text-lg font-bold text-[#234E70] mb-3">
                            {alumniBookletData.title}
                          </h3>
                          <p className="text-sm sm:text-base text-gray-700 mb-4">
                            {alumniBookletData.description}
                          </p>
                          <div className="flex flex-wrap gap-3">
                            {alumniBookletData.pdfUrl && (
                              <button
                                onClick={() => handleViewDocument(alumniBookletData.pdfUrl, 'pdf')}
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
                            {alumniBookletData.documentUrl && (
                              <button
                                onClick={() => handleViewDocument(alumniBookletData.documentUrl, 'doc')}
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
                            {!alumniBookletData.pdfUrl && !alumniBookletData.documentUrl && (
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

