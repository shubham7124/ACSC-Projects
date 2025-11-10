"use client";

import Topbar from "@/components/Topbar";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function QualityManualPage() {
  const manualSections = [
    {
      title: "Section 1: Introduction & Scope",
      description: "Overview of the quality management system, institutional objectives, and scope of quality manual",
      icon: "📋"
    },
    {
      title: "Section 2: Quality Policy & Objectives",
      description: "Detailed quality policy, institutional vision-mission alignment, and quality objectives",
      icon: "🎯"
    },
    {
      title: "Section 3: Organizational Structure",
      description: "Management structure, roles, responsibilities, and reporting mechanisms",
      icon: "🏢"
    },
    {
      title: "Section 4: Academic Processes",
      description: "Teaching-learning processes, curriculum design, assessment, and student support",
      icon: "📚"
    },
    {
      title: "Section 5: Research & Development",
      description: "Research guidelines, funding mechanisms, and innovation promotion",
      icon: "🔬"
    },
    {
      title: "Section 6: Resource Management",
      description: "Human resource, infrastructure, financial, and learning resource management",
      icon: "⚙️"
    },
    {
      title: "Section 7: Monitoring & Evaluation",
      description: "Internal audits, feedback mechanisms, performance indicators, and quality assurance",
      icon: "📊"
    },
    {
      title: "Section 8: Continuous Improvement",
      description: "Action plans, corrective measures, best practices, and quality enhancement initiatives",
      icon: "🔄"
    }
  ];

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
            Quality Manual
          </h1>
          <p className="text-xs md:text-sm text-gray-100 max-w-2xl mx-auto">
            Comprehensive Guide to Quality Management System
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
          <span className="hover:text-[#0097B2] transition-colors cursor-pointer font-medium">
            IQAC/NAAC
          </span>{" "}
          <span className="text-gray-400">/</span>{" "}
          <span className="text-[#234E70] font-semibold">Quality Manual</span>
        </div>
      </div>

      {/* ===== Main Content Section ===== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10">
        
        {/* Introduction Card */}
        <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8 mb-8 border-l-4 border-[#0097B2]">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 md:w-14 md:h-14 bg-[#0097B2]/10 rounded-xl flex items-center justify-center text-[#0097B2]">
              <svg className="w-6 h-6 md:w-7 md:h-7" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z" clipRule="evenodd"/>
              </svg>
            </div>
            <div>
              <h2 className="text-xl md:text-2xl font-bold text-[#234E70]">
                Quality Manual
              </h2>
              <p className="text-xs md:text-sm text-[#B6862C] font-semibold">
                Framework for Quality Assurance
              </p>
            </div>
          </div>
          <div className="space-y-3 text-sm md:text-base text-gray-700 leading-relaxed">
            <p>
              The Quality Manual serves as a comprehensive document that outlines the quality management system of Atmiya College of Commerce & Navigation. It provides a systematic approach to ensure quality in all academic, administrative, and support services.
            </p>
            <p>
              This manual describes the processes, procedures, responsibilities, and mechanisms implemented by the institution to maintain and enhance quality standards in accordance with NAAC guidelines and best practices in higher education.
            </p>
          </div>
        </div>

        {/* Manual Sections */}
        <div className="mb-8">
          <div className="text-center mb-6">
            <h3 className="text-xl md:text-2xl font-bold text-[#234E70] mb-2">
              Manual Contents
            </h3>
            <p className="text-xs md:text-sm text-gray-600">
              Comprehensive sections covering all aspects of quality management
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            {manualSections.map((section, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-5 shadow-md border-2 border-gray-200 hover:border-[#0097B2] hover:shadow-lg transition-all duration-300"
              >
                <div className="flex items-start gap-4">
                  <div className="text-3xl md:text-4xl flex-shrink-0">
                    {section.icon}
                  </div>
                  <div className="flex-1">
                    <h4 className="text-base md:text-lg font-bold text-[#234E70] mb-2">
                      {section.title}
                    </h4>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {section.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Key Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mb-8">
          <div className="bg-white rounded-2xl p-5 shadow-lg border-t-4 border-[#0097B2]">
            <div className="w-10 h-10 bg-[#0097B2]/10 rounded-lg flex items-center justify-center text-[#0097B2] mb-3">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
              </svg>
            </div>
            <h3 className="text-base md:text-lg font-bold text-[#234E70] mb-2">
              Standardized Processes
            </h3>
            <p className="text-sm text-gray-600">
              Well-defined processes ensuring consistency in quality delivery
            </p>
          </div>

          <div className="bg-white rounded-2xl p-5 shadow-lg border-t-4 border-[#B6862C]">
            <div className="w-10 h-10 bg-[#B6862C]/10 rounded-lg flex items-center justify-center text-[#B6862C] mb-3">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd"/>
              </svg>
            </div>
            <h3 className="text-base md:text-lg font-bold text-[#234E70] mb-2">
              Compliance Framework
            </h3>
            <p className="text-sm text-gray-600">
              Aligned with NAAC guidelines and regulatory requirements
            </p>
          </div>

          <div className="bg-white rounded-2xl p-5 shadow-lg border-t-4 border-[#234E70]">
            <div className="w-10 h-10 bg-[#234E70]/10 rounded-lg flex items-center justify-center text-[#234E70] mb-3">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M4 2a1 1 0 011 1v2.101a7.002 7.002 0 0111.601 2.566 1 1 0 11-1.885.666A5.002 5.002 0 005.999 7H9a1 1 0 010 2H4a1 1 0 01-1-1V3a1 1 0 011-1zm.008 9.057a1 1 0 011.276.61A5.002 5.002 0 0014.001 13H11a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0v-2.101a7.002 7.002 0 01-11.601-2.566 1 1 0 01.61-1.276z" clipRule="evenodd"/>
              </svg>
            </div>
            <h3 className="text-base md:text-lg font-bold text-[#234E70] mb-2">
              Continuous Updates
            </h3>
            <p className="text-sm text-gray-600">
              Regular review and revision based on feedback and best practices
            </p>
          </div>
        </div>

        {/* Download Manual */}
        <div className="bg-gradient-to-r from-[#234E70] to-[#0097B2] rounded-2xl p-6 md:p-8 shadow-xl">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-start gap-4 flex-1 text-center md:text-left">
              <div className="w-14 h-14 bg-white/10 rounded-xl flex items-center justify-center text-white flex-shrink-0">
                <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z" clipRule="evenodd"/>
                </svg>
              </div>
              <div className="flex-1">
                <h3 className="text-lg md:text-xl font-bold text-white mb-2">
                  Download Complete Quality Manual
                </h3>
                <p className="text-xs md:text-sm text-gray-200">
                  Access the comprehensive quality manual document with detailed procedures and guidelines
                </p>
              </div>
            </div>
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-white hover:bg-gray-100 text-[#0097B2] px-6 py-3 rounded-xl font-bold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 text-sm"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd"/>
              </svg>
              Download Manual
            </a>
          </div>
        </div>

      </section>

      {/* ===== Footer ===== */}
      <Footer />
    </div>
  );
}

