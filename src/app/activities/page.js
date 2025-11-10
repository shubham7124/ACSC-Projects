"use client";

import { useState, useEffect } from "react";
import Topbar from "@/components/Topbar";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function ActivitiesPage() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [selected, setSelected] = useState("academics");
  const [academicsData, setAcademicsData] = useState(null);
  const [placementData, setPlacementData] = useState(null);
  const [culturalData, setCulturalData] = useState(null);
  const [sportsData, setSportsData] = useState(null);
  const [nssData, setNssData] = useState(null);
  const [interviewsSoldiersData, setInterviewsSoldiersData] = useState(null);
  const [leadCollegeSchemeData, setLeadCollegeSchemeData] = useState(null);
  const [institutionalBestPracticesData, setInstitutionalBestPracticesData] = useState(null);
  const [loading, setLoading] = useState(false);

  const navItems = [
    { id: "academics", name: "Academics" },
    { id: "placement", name: "Placement" },
    { id: "cultural", name: "Cultural" },
    { id: "sports", name: "Sports" },
    { id: "nss", name: "NSS" },
    { id: "interviews-indian-soldiers", name: "Interviews of Indian Soldiers" },
    { id: "lead-college-scheme", name: "Lead College Scheme" },
    { id: "institutional-best-practices", name: "Institutional Best Practices" },
  ];

  const descriptions = {
    academics: "Academic activities and enrichment programs.",
    placement: "Training and placement initiatives.",
    cultural: "Cultural events and student clubs.",
    sports: "Sports activities and achievements.",
    nss: "NSS activities and community service.",
    "interviews-indian-soldiers": "Inspiring interviews with Indian soldiers and defense personnel.",
    "lead-college-scheme": "Lead college scheme details.",
    "institutional-best-practices": "Documented best practices at the institute.",
  };

  // Fetch Academics data from backend
  useEffect(() => {
    if (selected === "academics") {
      const fetchAcademicsData = async () => {
        setLoading(true);
        try {
          // TODO: Replace with actual backend API endpoint
          // Expected API response format:
          // {
          //   "interviews_of_agripreneurs": {
          //     title: "Interviews of Successful Agripreneurs by Commerce Students",
          //     pdfUrl: "https://example.com/documents/interviews-agripreneurs.pdf",
          //     documentUrl: "https://example.com/documents/interviews-agripreneurs.docx"
          //   }
          // }
          // const response = await fetch('/api/activities/academics');
          // const data = await response.json();
          // setAcademicsData(data);
          
          // For now, use default data
          setAcademicsData({
            interviews_of_agripreneurs: {
              title: "Interviews of Successful Agripreneurs by Commerce Students",
              pdfUrl: null, // Will be populated from backend
              documentUrl: null // Will be populated from backend
            }
          });
          setLoading(false);
        } catch (error) {
          console.error('Error fetching academics data:', error);
          setAcademicsData({
            interviews_of_agripreneurs: {
              title: "Interviews of Successful Agripreneurs by Commerce Students",
              pdfUrl: null,
              documentUrl: null
            }
          });
          setLoading(false);
        }
      };

      fetchAcademicsData();
    }
  }, [selected]);

  // Fetch Placement data from backend
  useEffect(() => {
    if (selected === "placement") {
      const fetchPlacementData = async () => {
        setLoading(true);
        try {
          // TODO: Replace with actual backend API endpoint
          // Expected API response format:
          // {
          //   "placement_info": {
          //     title: "Placement Information",
          //     pdfUrl: "https://example.com/documents/placement-info.pdf",
          //     documentUrl: "https://example.com/documents/placement-info.docx"
          //   }
          // }
          // const response = await fetch('/api/activities/placement');
          // const data = await response.json();
          // setPlacementData(data);
          
          // For now, use default data
          setPlacementData({
            placement_info: {
              title: "Placement Information",
              pdfUrl: null, // Will be populated from backend
              documentUrl: null // Will be populated from backend
            }
          });
          setLoading(false);
        } catch (error) {
          console.error('Error fetching placement data:', error);
          setPlacementData({
            placement_info: {
              title: "Placement Information",
              pdfUrl: null,
              documentUrl: null
            }
          });
          setLoading(false);
        }
      };

      fetchPlacementData();
    }
  }, [selected]);

  // Fetch Cultural data from backend
  useEffect(() => {
    if (selected === "cultural") {
      const fetchCulturalData = async () => {
        setLoading(true);
        try {
          // TODO: Replace with actual backend API endpoint
          // Expected API response format:
          // {
          //   "blog_link": {
          //     title: "Blog Link",
          //     url: "https://example.com/blog"
          //   }
          // }
          // const response = await fetch('/api/activities/cultural');
          // const data = await response.json();
          // setCulturalData(data);
          
          // For now, use default data
          setCulturalData({
            blog_link: {
              title: "Blog Link",
              url: null // Will be populated from backend
            }
          });
          setLoading(false);
        } catch (error) {
          console.error('Error fetching cultural data:', error);
          setCulturalData({
            blog_link: {
              title: "Blog Link",
              url: null
            }
          });
          setLoading(false);
        }
      };

      fetchCulturalData();
    }
  }, [selected]);

  // Fetch Sports data from backend
  useEffect(() => {
    if (selected === "sports") {
      const fetchSportsData = async () => {
        setLoading(true);
        try {
          // TODO: Replace with actual backend API endpoint
          // Expected API response format:
          // {
          //   "gymkhana": {
          //     title: "Gymkhana",
          //     description: "Information about Gymkhana committee and activities"
          //   },
          //   "blog_link": {
          //     title: "Sports Blog",
          //     url: "https://accnagthanegymkhana.blogspot.com/"
          //   }
          // }
          // const response = await fetch('/api/activities/sports');
          // const data = await response.json();
          // setSportsData(data);
          
          // For now, use default data with blog link
          setSportsData({
            gymkhana: {
              title: "Gymkhana",
              description: "The Gymkhana Committee oversees all sports activities, physical education programs, and athletic events at the college. It promotes physical fitness, sportsmanship, and competitive excellence among students."
            },
            blog_link: {
              title: "Sports Blog",
              url: "https://accnagthanegymkhana.blogspot.com/"
            }
          });
          setLoading(false);
        } catch (error) {
          console.error('Error fetching sports data:', error);
          setSportsData({
            gymkhana: {
              title: "Gymkhana",
              description: "The Gymkhana Committee oversees all sports activities, physical education programs, and athletic events at the college. It promotes physical fitness, sportsmanship, and competitive excellence among students."
            },
            blog_link: {
              title: "Sports Blog",
              url: "https://accnagthanegymkhana.blogspot.com/"
            }
          });
          setLoading(false);
        }
      };

      fetchSportsData();
    }
  }, [selected]);

  // Fetch NSS data from backend
  useEffect(() => {
    if (selected === "nss") {
      const fetchNssData = async () => {
        setLoading(true);
        try {
          // TODO: Replace with actual backend API endpoint
          // Expected API response format:
          // {
          //   "activities_2020_23": [
          //     {
          //       id: 1,
          //       title: "HB Check Up & Blood Donation",
          //       pdfUrl: "https://example.com/nss/hb-checkup-blood-donation.pdf"
          //     },
          //     {
          //       id: 2,
          //       title: "Cemetery Cleanliness",
          //       pdfUrl: "https://example.com/nss/cemetery-cleanliness.pdf"
          //     },
          //     ...
          //   ]
          // }
          // const response = await fetch('/api/activities/nss');
          // const data = await response.json();
          // setNssData(data);
          
          // For now, use default data
          setNssData({
            activities_2020_23: [
              {
                id: 1,
                title: "HB Check Up & Blood Donation",
                pdfUrl: null // Will be populated from backend
              },
              {
                id: 2,
                title: "Cemetery Cleanliness",
                pdfUrl: null // Will be populated from backend
              },
              {
                id: 3,
                title: "Online Financial Fraud Prevention Awareness Campaign",
                pdfUrl: null // Will be populated from backend
              },
              {
                id: 4,
                title: "NSS Contribution at District Level",
                pdfUrl: null // Will be populated from backend
              },
              {
                id: 5,
                title: "NSS PO Contribution",
                pdfUrl: null // Will be populated from backend
              },
              {
                id: 6,
                title: "NSS Activities",
                pdfUrl: null // Will be populated from backend
              },
              {
                id: 7,
                title: "NSS Prerarna Camp",
                pdfUrl: null // Will be populated from backend
              }
            ]
          });
          setLoading(false);
        } catch (error) {
          console.error('Error fetching NSS data:', error);
          setNssData({
            activities_2020_23: [
              {
                id: 1,
                title: "HB Check Up & Blood Donation",
                pdfUrl: null
              },
              {
                id: 2,
                title: "Cemetery Cleanliness",
                pdfUrl: null
              },
              {
                id: 3,
                title: "Online Financial Fraud Prevention Awareness Campaign",
                pdfUrl: null
              },
              {
                id: 4,
                title: "NSS Contribution at District Level",
                pdfUrl: null
              },
              {
                id: 5,
                title: "NSS PO Contribution",
                pdfUrl: null
              },
              {
                id: 6,
                title: "NSS Activities",
                pdfUrl: null
              },
              {
                id: 7,
                title: "NSS Prerarna Camp",
                pdfUrl: null
              }
            ]
          });
          setLoading(false);
        }
      };

      fetchNssData();
    }
  }, [selected]);

  // Fetch Interviews of Indian Soldiers data from backend
  useEffect(() => {
    if (selected === "interviews-indian-soldiers") {
      const fetchInterviewsSoldiersData = async () => {
        setLoading(true);
        try {
          // TODO: Replace with actual backend API endpoint
          // Expected API response format:
          // {
          //   "title": "Interviews of Indian Soldiers",
          //   "description": "Inspiring interviews with Indian soldiers and defense personnel.",
          //   "pdfUrl": "https://example.com/documents/interviews-indian-soldiers.pdf",
          //   "documentUrl": "https://example.com/documents/interviews-indian-soldiers.docx"
          // }
          // const response = await fetch('/api/activities/interviews-indian-soldiers');
          // const data = await response.json();
          // setInterviewsSoldiersData(data);
          
          // For now, use default data
          setInterviewsSoldiersData({
            title: "Interviews of Indian Soldiers",
            description: "Explore inspiring and motivational interviews with brave Indian soldiers and defense personnel, showcasing their courage, dedication, and service to the nation.",
            pdfUrl: null, // Will be populated from backend
            documentUrl: null // Will be populated from backend
          });
          setLoading(false);
        } catch (error) {
          console.error('Error fetching interviews of Indian soldiers data:', error);
          setInterviewsSoldiersData({
            title: "Interviews of Indian Soldiers",
            description: "Explore inspiring and motivational interviews with brave Indian soldiers and defense personnel, showcasing their courage, dedication, and service to the nation.",
            pdfUrl: null,
            documentUrl: null
          });
          setLoading(false);
        }
      };

      fetchInterviewsSoldiersData();
    }
  }, [selected]);

  // Fetch Lead College Scheme data from backend
  useEffect(() => {
    if (selected === "lead-college-scheme") {
      const fetchLeadCollegeSchemeData = async () => {
        setLoading(true);
        try {
          // TODO: Replace with actual backend API endpoint
          // Expected API response format:
          // {
          //   "lead_college_activities": {
          //     title: "Lead College Activities",
          //     pdfUrl: "https://example.com/documents/lead-college-activities.pdf",
          //     documentUrl: "https://example.com/documents/lead-college-activities.docx"
          //   }
          // }
          // const response = await fetch('/api/activities/lead-college-scheme');
          // const data = await response.json();
          // setLeadCollegeSchemeData(data);
          
          // For now, use default data
          setLeadCollegeSchemeData({
            lead_college_activities: {
              title: "Lead College Activities",
              pdfUrl: null, // Will be populated from backend
              documentUrl: null // Will be populated from backend
            }
          });
          setLoading(false);
        } catch (error) {
          console.error('Error fetching lead college scheme data:', error);
          setLeadCollegeSchemeData({
            lead_college_activities: {
              title: "Lead College Activities",
              pdfUrl: null,
              documentUrl: null
            }
          });
          setLoading(false);
        }
      };

      fetchLeadCollegeSchemeData();
    }
  }, [selected]);

  // Fetch Institutional Best Practices data from backend
  useEffect(() => {
    if (selected === "institutional-best-practices") {
      const fetchInstitutionalBestPracticesData = async () => {
        setLoading(true);
        try {
          // TODO: Replace with actual backend API endpoint
          // Expected API response format:
          // {
          //   "best_practices": {
          //     title: "Institutional Best Practices",
          //     pdfUrl: "https://example.com/documents/institutional-best-practices.pdf",
          //     documentUrl: "https://example.com/documents/institutional-best-practices.docx"
          //   }
          // }
          // const response = await fetch('/api/activities/institutional-best-practices');
          // const data = await response.json();
          // setInstitutionalBestPracticesData(data);
          
          // For now, use default data
          setInstitutionalBestPracticesData({
            best_practices: {
              title: "Institutional Best Practices",
              pdfUrl: null, // Will be populated from backend
              documentUrl: null // Will be populated from backend
            }
          });
          setLoading(false);
        } catch (error) {
          console.error('Error fetching institutional best practices data:', error);
          setInstitutionalBestPracticesData({
            best_practices: {
              title: "Institutional Best Practices",
              pdfUrl: null,
              documentUrl: null
            }
          });
          setLoading(false);
        }
      };

      fetchInstitutionalBestPracticesData();
    }
  }, [selected]);

  const handleViewDocument = (url, type = 'pdf') => {
    if (url) {
      window.open(url, '_blank');
    } else {
      alert(`${type === 'pdf' ? 'PDF' : 'Document'} is not available yet. Please check back later.`);
    }
  };

  const handleBlogLink = (url) => {
    if (url) {
      window.open(url, '_blank');
    } else {
      alert('Blog link is not available yet. Please check back later.');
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
            <h1 className="flex-1 text-center text-xl sm:text-2xl md:text-3xl font-bold tracking-wide">ACTIVITIES</h1>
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
                  
                  {/* Academics Specific Content */}
                  {selected === "academics" && (
                    <div className="mt-6">
                      {loading ? (
                        <div className="flex justify-center items-center py-8">
                          <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-[#0097B2]"></div>
                        </div>
                      ) : academicsData?.interviews_of_agripreneurs ? (
                        <div className="bg-gradient-to-br from-[#E6F3FF] via-[#F0F7FF] to-[#E6F3FF] rounded-lg border-2 border-[#234E70] p-4 sm:p-6 shadow-md">
                          <h3 className="text-base sm:text-lg font-bold text-[#234E70] mb-3">
                            {academicsData.interviews_of_agripreneurs.title}
                          </h3>
                          <p className="text-sm sm:text-base text-gray-700 mb-4">
                            Explore insightful interviews conducted by Commerce students with successful agripreneurs, 
                            showcasing their entrepreneurial journey and achievements in the agricultural sector.
                          </p>
                          <div className="flex flex-wrap gap-3">
                            {academicsData.interviews_of_agripreneurs.pdfUrl && (
                              <button
                                onClick={() => handleViewDocument(academicsData.interviews_of_agripreneurs.pdfUrl, 'pdf')}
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
                            {academicsData.interviews_of_agripreneurs.documentUrl && (
                              <button
                                onClick={() => handleViewDocument(academicsData.interviews_of_agripreneurs.documentUrl, 'doc')}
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
                            {!academicsData.interviews_of_agripreneurs.pdfUrl && !academicsData.interviews_of_agripreneurs.documentUrl && (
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

                  {/* Placement Specific Content */}
                  {selected === "placement" && (
                    <div className="mt-6">
                      {loading ? (
                        <div className="flex justify-center items-center py-8">
                          <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-[#0097B2]"></div>
                        </div>
                      ) : placementData?.placement_info ? (
                        <div className="bg-gradient-to-br from-[#E6F3FF] via-[#F0F7FF] to-[#E6F3FF] rounded-lg border-2 border-[#234E70] p-4 sm:p-6 shadow-md">
                          <h3 className="text-base sm:text-lg font-bold text-[#234E70] mb-3">
                            {placementData.placement_info.title}
                          </h3>
                          <p className="text-sm sm:text-base text-gray-700 mb-4">
                            Access comprehensive placement information, training programs, and career opportunities 
                            available for students. Learn about our placement initiatives, industry partnerships, 
                            and success stories of our alumni.
                          </p>
                          <div className="flex flex-wrap gap-3">
                            {placementData.placement_info.pdfUrl && (
                              <button
                                onClick={() => handleViewDocument(placementData.placement_info.pdfUrl, 'pdf')}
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
                            {placementData.placement_info.documentUrl && (
                              <button
                                onClick={() => handleViewDocument(placementData.placement_info.documentUrl, 'doc')}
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
                            {!placementData.placement_info.pdfUrl && !placementData.placement_info.documentUrl && (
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

                  {/* Cultural Specific Content */}
                  {selected === "cultural" && (
                    <div className="mt-6">
                      {loading ? (
                        <div className="flex justify-center items-center py-8">
                          <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-[#0097B2]"></div>
                        </div>
                      ) : culturalData?.blog_link ? (
                        <div className="bg-gradient-to-br from-[#E6F3FF] via-[#F0F7FF] to-[#E6F3FF] rounded-lg border-2 border-[#234E70] p-4 sm:p-6 shadow-md">
                          <h3 className="text-base sm:text-lg font-bold text-[#234E70] mb-3">
                            {culturalData.blog_link.title}
                          </h3>
                          <p className="text-sm sm:text-base text-gray-700 mb-4">
                            Discover our cultural activities, events, and student clubs through our blog. 
                            Stay updated with the latest cultural programs and initiatives happening at the college.
                          </p>
                          <div className="flex flex-wrap gap-3">
                            {culturalData.blog_link.url ? (
                              <button
                                onClick={() => handleBlogLink(culturalData.blog_link.url)}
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
                                    d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" 
                                  />
                                </svg>
                                <span>Visit Blog</span>
                              </button>
                            ) : (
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
                                <span>Blog link will be available soon</span>
                              </div>
                            )}
                          </div>
                        </div>
                      ) : null}
                    </div>
                  )}

                  {/* Sports Specific Content */}
                  {selected === "sports" && (
                    <div className="mt-6 space-y-6">
                      {loading ? (
                        <div className="flex justify-center items-center py-8">
                          <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-[#0097B2]"></div>
                        </div>
                      ) : sportsData ? (
                        <>
                          {/* Gymkhana Section */}
                          {sportsData.gymkhana && (
                            <div className="bg-gradient-to-br from-[#E6F3FF] via-[#F0F7FF] to-[#E6F3FF] rounded-lg border-2 border-[#234E70] p-4 sm:p-6 shadow-md">
                              <h3 className="text-base sm:text-lg font-bold text-[#234E70] mb-3">
                                {sportsData.gymkhana.title}
                              </h3>
                              <p className="text-sm sm:text-base text-gray-700 mb-4">
                                {sportsData.gymkhana.description}
                              </p>
                            </div>
                          )}

                          {/* Sports Blog Link Section */}
                          {sportsData.blog_link && (
                            <div className="bg-gradient-to-br from-[#E6F3FF] via-[#F0F7FF] to-[#E6F3FF] rounded-lg border-2 border-[#234E70] p-4 sm:p-6 shadow-md">
                              <h3 className="text-base sm:text-lg font-bold text-[#234E70] mb-3">
                                {sportsData.blog_link.title}
                              </h3>
                              <p className="text-sm sm:text-base text-gray-700 mb-4">
                                Stay updated with the latest sports activities, achievements, events, and news from our Gymkhana. 
                                Explore photos, videos, committee information, and much more on our sports blog.
                              </p>
                              <div className="flex flex-wrap gap-3">
                                {sportsData.blog_link.url ? (
                                  <button
                                    onClick={() => handleBlogLink(sportsData.blog_link.url)}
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
                                        d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" 
                                      />
                                    </svg>
                                    <span>Visit Sports Blog</span>
                                  </button>
                                ) : (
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
                                    <span>Blog link will be available soon</span>
                                  </div>
                                )}
                              </div>
                            </div>
                          )}
                        </>
                      ) : null}
                    </div>
                  )}

                  {/* NSS Specific Content */}
                  {selected === "nss" && (
                    <div className="mt-6">
                      {loading ? (
                        <div className="flex justify-center items-center py-8">
                          <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-[#0097B2]"></div>
                        </div>
                      ) : nssData?.activities_2020_23 ? (
                        <div className="space-y-4">
                          <div className="bg-gradient-to-br from-[#E6F3FF] via-[#F0F7FF] to-[#E6F3FF] rounded-lg border-2 border-[#234E70] p-4 sm:p-6 shadow-md mb-6">
                            <h3 className="text-base sm:text-lg font-bold text-[#234E70] mb-2">
                              NSS Activities 2020-23
                            </h3>
                            <p className="text-sm sm:text-base text-gray-700">
                              Explore various NSS (National Service Scheme) activities and community service initiatives 
                              conducted from 2020 to 2023. Click on any activity to view detailed information.
                            </p>
                          </div>
                          
                          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            {nssData.activities_2020_23.map((activity) => (
                              <div
                                key={activity.id}
                                className="bg-white rounded-lg border-2 border-[#234E70] shadow-md hover:shadow-lg transition-shadow duration-200 p-4 sm:p-5"
                              >
                                <h4 className="text-sm sm:text-base font-bold text-[#234E70] mb-3 line-clamp-2">
                                  {activity.title}
                                </h4>
                                <div className="mt-4">
                                  {activity.pdfUrl ? (
                                    <button
                                      onClick={() => handleViewDocument(activity.pdfUrl, 'pdf')}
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
                                  ) : (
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

                  {/* Interviews of Indian Soldiers Specific Content */}
                  {selected === "interviews-indian-soldiers" && (
                    <div className="mt-6">
                      {loading ? (
                        <div className="flex justify-center items-center py-8">
                          <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-[#0097B2]"></div>
                        </div>
                      ) : interviewsSoldiersData ? (
                        <div className="bg-gradient-to-br from-[#E6F3FF] via-[#F0F7FF] to-[#E6F3FF] rounded-lg border-2 border-[#234E70] p-4 sm:p-6 shadow-md">
                          <h3 className="text-base sm:text-lg font-bold text-[#234E70] mb-3">
                            {interviewsSoldiersData.title}
                          </h3>
                          <p className="text-sm sm:text-base text-gray-700 mb-4">
                            {interviewsSoldiersData.description}
                          </p>
                          <div className="flex flex-wrap gap-3">
                            {interviewsSoldiersData.pdfUrl && (
                              <button
                                onClick={() => handleViewDocument(interviewsSoldiersData.pdfUrl, 'pdf')}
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
                            {interviewsSoldiersData.documentUrl && (
                              <button
                                onClick={() => handleViewDocument(interviewsSoldiersData.documentUrl, 'doc')}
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
                            {!interviewsSoldiersData.pdfUrl && !interviewsSoldiersData.documentUrl && (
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

                  {/* Lead College Scheme Specific Content */}
                  {selected === "lead-college-scheme" && (
                    <div className="mt-6">
                      {loading ? (
                        <div className="flex justify-center items-center py-8">
                          <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-[#0097B2]"></div>
                        </div>
                      ) : leadCollegeSchemeData?.lead_college_activities ? (
                        <div className="bg-gradient-to-br from-[#E6F3FF] via-[#F0F7FF] to-[#E6F3FF] rounded-lg border-2 border-[#234E70] p-4 sm:p-6 shadow-md">
                          <h3 className="text-base sm:text-lg font-bold text-[#234E70] mb-3">
                            {leadCollegeSchemeData.lead_college_activities.title}
                          </h3>
                          <p className="text-sm sm:text-base text-gray-700 mb-4">
                            Explore the comprehensive documentation of Lead College Activities, including initiatives, 
                            programs, and collaborative efforts undertaken as part of the Lead College Scheme.
                          </p>
                          <div className="flex flex-wrap gap-3">
                            {leadCollegeSchemeData.lead_college_activities.pdfUrl && (
                              <button
                                onClick={() => handleViewDocument(leadCollegeSchemeData.lead_college_activities.pdfUrl, 'pdf')}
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
                            {leadCollegeSchemeData.lead_college_activities.documentUrl && (
                              <button
                                onClick={() => handleViewDocument(leadCollegeSchemeData.lead_college_activities.documentUrl, 'doc')}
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
                            {!leadCollegeSchemeData.lead_college_activities.pdfUrl && !leadCollegeSchemeData.lead_college_activities.documentUrl && (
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

                  {/* Institutional Best Practices Specific Content */}
                  {selected === "institutional-best-practices" && (
                    <div className="mt-6">
                      {loading ? (
                        <div className="flex justify-center items-center py-8">
                          <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-[#0097B2]"></div>
                        </div>
                      ) : institutionalBestPracticesData?.best_practices ? (
                        <div className="bg-gradient-to-br from-[#E6F3FF] via-[#F0F7FF] to-[#E6F3FF] rounded-lg border-2 border-[#234E70] p-4 sm:p-6 shadow-md">
                          <h3 className="text-base sm:text-lg font-bold text-[#234E70] mb-3">
                            {institutionalBestPracticesData.best_practices.title}
                          </h3>
                          <p className="text-sm sm:text-base text-gray-700 mb-4">
                            Discover the documented best practices, innovative approaches, and quality initiatives 
                            implemented at our institution. These practices reflect our commitment to excellence in 
                            education, administration, and overall institutional development.
                          </p>
                          <div className="flex flex-wrap gap-3">
                            {institutionalBestPracticesData.best_practices.pdfUrl && (
                              <button
                                onClick={() => handleViewDocument(institutionalBestPracticesData.best_practices.pdfUrl, 'pdf')}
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
                            {institutionalBestPracticesData.best_practices.documentUrl && (
                              <button
                                onClick={() => handleViewDocument(institutionalBestPracticesData.best_practices.documentUrl, 'doc')}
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
                            {!institutionalBestPracticesData.best_practices.pdfUrl && !institutionalBestPracticesData.best_practices.documentUrl && (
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


