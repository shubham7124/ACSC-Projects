"use client";

import { useState, useEffect } from "react";
import Topbar from "@/components/Topbar";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function AlumniPage() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [selected, setSelected] = useState("registration-certificate");
  const [registrationCertificateData, setRegistrationCertificateData] = useState(null);
  const [alumniAssociationData, setAlumniAssociationData] = useState(null);
  const [bankDetailsData, setBankDetailsData] = useState(null);
  const [registrationFormData, setRegistrationFormData] = useState(null);
  const [loading, setLoading] = useState(false);

  const navItems = [
    { id: "registration-certificate", name: "Registration Certificate" },
    { id: "alumni-association", name: "Alumni Association" },
    { id: "bank-details-donation", name: "Bank Details for Donation" },
    { id: "alumni-registration-form", name: "Alumni Registration Form" },
  ];

  const descriptions = {
    "registration-certificate": "Download or verify alumni registration certificates.",
    "alumni-association": "About the alumni association and activities.",
    "bank-details-donation": "Bank details for donations to the institution.",
    "alumni-registration-form": "Fill out the alumni registration form to stay connected with the college.",
  };

  // Fetch Registration Certificate data from backend
  useEffect(() => {
    if (selected === "registration-certificate") {
      const fetchRegistrationCertificateData = async () => {
        setLoading(true);
        try {
          // TODO: Replace with actual backend API endpoint
          // Expected API response format:
          // {
          //   "title": "Registration Certificate",
          //   "description": "Download or verify alumni registration certificates.",
          //   "pdfUrl": "https://example.com/documents/registration-certificate.pdf",
          //   "documentUrl": "https://example.com/documents/registration-certificate.docx"
          // }
          // const response = await fetch('/api/alumni/registration-certificate');
          // const data = await response.json();
          // setRegistrationCertificateData(data);
          
          // For now, use default data
          setRegistrationCertificateData({
            title: "Registration Certificate",
            description: "Access and download your alumni registration certificate. This certificate serves as official documentation of your alumni status and can be used for verification purposes.",
            pdfUrl: null, // Will be populated from backend
            documentUrl: null // Will be populated from backend
          });
          setLoading(false);
        } catch (error) {
          console.error('Error fetching registration certificate data:', error);
          setRegistrationCertificateData({
            title: "Registration Certificate",
            description: "Access and download your alumni registration certificate. This certificate serves as official documentation of your alumni status and can be used for verification purposes.",
            pdfUrl: null,
            documentUrl: null
          });
          setLoading(false);
        }
      };

      fetchRegistrationCertificateData();
    }
  }, [selected]);

  // Fetch Alumni Association data from backend
  useEffect(() => {
    if (selected === "alumni-association") {
      const fetchAlumniAssociationData = async () => {
        setLoading(true);
        try {
          // TODO: Replace with actual backend API endpoint
          // Expected API response format:
          // {
          //   "title": "Alumni Association",
          //   "description": "About the alumni association and activities.",
          //   "pdfUrl": "https://example.com/documents/alumni-association.pdf",
          //   "documentUrl": "https://example.com/documents/alumni-association.docx"
          // }
          // const response = await fetch('/api/alumni/alumni-association');
          // const data = await response.json();
          // setAlumniAssociationData(data);
          
          // For now, use default data
          setAlumniAssociationData({
            title: "Alumni Association",
            description: "Learn about our Alumni Association, its mission, activities, and how you can get involved. Stay connected with fellow alumni and contribute to the growth of our institution.",
            pdfUrl: null, // Will be populated from backend
            documentUrl: null // Will be populated from backend
          });
          setLoading(false);
        } catch (error) {
          console.error('Error fetching alumni association data:', error);
          setAlumniAssociationData({
            title: "Alumni Association",
            description: "Learn about our Alumni Association, its mission, activities, and how you can get involved. Stay connected with fellow alumni and contribute to the growth of our institution.",
            pdfUrl: null,
            documentUrl: null
          });
          setLoading(false);
        }
      };

      fetchAlumniAssociationData();
    }
  }, [selected]);

  // Fetch Bank Details for Donation data from backend
  useEffect(() => {
    if (selected === "bank-details-donation") {
      const fetchBankDetailsData = async () => {
        setLoading(true);
        try {
          // TODO: Replace with actual backend API endpoint
          // Expected API response format:
          // {
          //   "title": "Bank Details for Donation",
          //   "description": "Bank details for donations to the institution.",
          //   "pdfUrl": "https://example.com/documents/bank-details-donation.pdf",
          //   "documentUrl": "https://example.com/documents/bank-details-donation.docx"
          // }
          // const response = await fetch('/api/alumni/bank-details-donation');
          // const data = await response.json();
          // setBankDetailsData(data);
          
          // For now, use default data
          setBankDetailsData({
            title: "Bank Details for Donation",
            description: "Find bank account details and information for making donations to the institution. Your contributions help support various educational programs, scholarships, and infrastructure development.",
            pdfUrl: null, // Will be populated from backend
            documentUrl: null // Will be populated from backend
          });
          setLoading(false);
        } catch (error) {
          console.error('Error fetching bank details data:', error);
          setBankDetailsData({
            title: "Bank Details for Donation",
            description: "Find bank account details and information for making donations to the institution. Your contributions help support various educational programs, scholarships, and infrastructure development.",
            pdfUrl: null,
            documentUrl: null
          });
          setLoading(false);
        }
      };

      fetchBankDetailsData();
    }
  }, [selected]);

  // Fetch Alumni Registration Form data from backend
  useEffect(() => {
    if (selected === "alumni-registration-form") {
      const fetchRegistrationFormData = async () => {
        setLoading(true);
        try {
          // TODO: Replace with actual backend API endpoint
          // Expected API response format:
          // {
          //   "title": "Alumni Registration Form",
          //   "description": "Fill out the alumni registration form to stay connected with the college.",
          //   "pdfUrl": "https://example.com/documents/alumni-registration-form.pdf",
          //   "documentUrl": "https://example.com/documents/alumni-registration-form.docx",
          //   "formUrl": "https://example.com/forms/alumni-registration"
          // }
          // const response = await fetch('/api/alumni/registration-form');
          // const data = await response.json();
          // setRegistrationFormData(data);
          
          // For now, use default data
          setRegistrationFormData({
            title: "Alumni Registration Form",
            description: "Register as an alumnus to stay connected with the college. Fill out the registration form to receive updates about alumni events, reunions, and opportunities to contribute to the institution.",
            pdfUrl: null, // Will be populated from backend
            documentUrl: null, // Will be populated from backend
            formUrl: null // Will be populated from backend
          });
          setLoading(false);
        } catch (error) {
          console.error('Error fetching registration form data:', error);
          setRegistrationFormData({
            title: "Alumni Registration Form",
            description: "Register as an alumnus to stay connected with the college. Fill out the registration form to receive updates about alumni events, reunions, and opportunities to contribute to the institution.",
            pdfUrl: null,
            documentUrl: null,
            formUrl: null
          });
          setLoading(false);
        }
      };

      fetchRegistrationFormData();
    }
  }, [selected]);

  const handleViewDocument = (url, type = 'pdf') => {
    if (url) {
      window.open(url, '_blank');
    } else {
      alert(`${type === 'pdf' ? 'PDF' : 'Document'} is not available yet. Please check back later.`);
    }
  };

  const handleFormLink = (url) => {
    if (url) {
      window.open(url, '_blank');
    } else {
      alert('Registration form is not available yet. Please check back later.');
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
            <h1 className="flex-1 text-center text-xl sm:text-2xl md:text-3xl font-bold tracking-wide">ALUMNI</h1>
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
                  
                  {/* Registration Certificate Specific Content */}
                  {selected === "registration-certificate" && (
                    <div className="mt-6">
                      {loading ? (
                        <div className="flex justify-center items-center py-8">
                          <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-[#0097B2]"></div>
                        </div>
                      ) : registrationCertificateData ? (
                        <div className="bg-gradient-to-br from-[#E6F3FF] via-[#F0F7FF] to-[#E6F3FF] rounded-lg border-2 border-[#234E70] p-4 sm:p-6 shadow-md">
                          <h3 className="text-base sm:text-lg font-bold text-[#234E70] mb-3">
                            {registrationCertificateData.title}
                          </h3>
                          <p className="text-sm sm:text-base text-gray-700 mb-4">
                            {registrationCertificateData.description}
                          </p>
                          <div className="flex flex-wrap gap-3">
                            {registrationCertificateData.pdfUrl && (
                              <button
                                onClick={() => handleViewDocument(registrationCertificateData.pdfUrl, 'pdf')}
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
                            {registrationCertificateData.documentUrl && (
                              <button
                                onClick={() => handleViewDocument(registrationCertificateData.documentUrl, 'doc')}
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
                            {!registrationCertificateData.pdfUrl && !registrationCertificateData.documentUrl && (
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

                  {/* Alumni Association Specific Content */}
                  {selected === "alumni-association" && (
                    <div className="mt-6">
                      {loading ? (
                        <div className="flex justify-center items-center py-8">
                          <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-[#0097B2]"></div>
                        </div>
                      ) : alumniAssociationData ? (
                        <div className="bg-gradient-to-br from-[#E6F3FF] via-[#F0F7FF] to-[#E6F3FF] rounded-lg border-2 border-[#234E70] p-4 sm:p-6 shadow-md">
                          <h3 className="text-base sm:text-lg font-bold text-[#234E70] mb-3">
                            {alumniAssociationData.title}
                          </h3>
                          <p className="text-sm sm:text-base text-gray-700 mb-4">
                            {alumniAssociationData.description}
                          </p>
                          <div className="flex flex-wrap gap-3">
                            {alumniAssociationData.pdfUrl && (
                              <button
                                onClick={() => handleViewDocument(alumniAssociationData.pdfUrl, 'pdf')}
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
                            {alumniAssociationData.documentUrl && (
                              <button
                                onClick={() => handleViewDocument(alumniAssociationData.documentUrl, 'doc')}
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
                            {!alumniAssociationData.pdfUrl && !alumniAssociationData.documentUrl && (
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

                  {/* Bank Details for Donation Specific Content */}
                  {selected === "bank-details-donation" && (
                    <div className="mt-6">
                      {loading ? (
                        <div className="flex justify-center items-center py-8">
                          <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-[#0097B2]"></div>
                        </div>
                      ) : bankDetailsData ? (
                        <div className="bg-gradient-to-br from-[#E6F3FF] via-[#F0F7FF] to-[#E6F3FF] rounded-lg border-2 border-[#234E70] p-4 sm:p-6 shadow-md">
                          <h3 className="text-base sm:text-lg font-bold text-[#234E70] mb-3">
                            {bankDetailsData.title}
                          </h3>
                          <p className="text-sm sm:text-base text-gray-700 mb-4">
                            {bankDetailsData.description}
                          </p>
                          <div className="flex flex-wrap gap-3">
                            {bankDetailsData.pdfUrl && (
                              <button
                                onClick={() => handleViewDocument(bankDetailsData.pdfUrl, 'pdf')}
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
                            {bankDetailsData.documentUrl && (
                              <button
                                onClick={() => handleViewDocument(bankDetailsData.documentUrl, 'doc')}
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
                            {!bankDetailsData.pdfUrl && !bankDetailsData.documentUrl && (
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

                  {/* Alumni Registration Form Specific Content */}
                  {selected === "alumni-registration-form" && (
                    <div className="mt-6">
                      {loading ? (
                        <div className="flex justify-center items-center py-8">
                          <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-[#0097B2]"></div>
                        </div>
                      ) : registrationFormData ? (
                        <div className="bg-gradient-to-br from-[#E6F3FF] via-[#F0F7FF] to-[#E6F3FF] rounded-lg border-2 border-[#234E70] p-4 sm:p-6 shadow-md">
                          <h3 className="text-base sm:text-lg font-bold text-[#234E70] mb-3">
                            {registrationFormData.title}
                          </h3>
                          <p className="text-sm sm:text-base text-gray-700 mb-4">
                            {registrationFormData.description}
                          </p>
                          <div className="flex flex-wrap gap-3">
                            {registrationFormData.formUrl && (
                              <button
                                onClick={() => handleFormLink(registrationFormData.formUrl)}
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
                                    d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" 
                                  />
                                </svg>
                                <span>Fill Registration Form</span>
                              </button>
                            )}
                            {registrationFormData.pdfUrl && (
                              <button
                                onClick={() => handleViewDocument(registrationFormData.pdfUrl, 'pdf')}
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
                            {registrationFormData.documentUrl && (
                              <button
                                onClick={() => handleViewDocument(registrationFormData.documentUrl, 'doc')}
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
                            {!registrationFormData.formUrl && !registrationFormData.pdfUrl && !registrationFormData.documentUrl && (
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
                                <span>Registration form will be available soon</span>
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


