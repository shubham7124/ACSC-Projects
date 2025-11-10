"use client";

import Topbar from "@/components/Topbar";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function ResearchRecognitionPage() {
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
          Plagiarism
          </h1>
          <p className="text-xs md:text-sm text-gray-100 max-w-2xl mx-auto">
            Awards and Achievements in Research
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
            Research
          </span>{" "}
          <span className="text-gray-400">/</span>{" "}
          <span className="text-[#234E70] font-semibold">Research Recognition</span>
        </div>
      </div>

      {/* ===== Main Content Section ===== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10">
        
        {/* Introduction Card */}
        <div className="bg-white rounded-2xl shadow-lg p-4 md:p-6 mb-8 border-l-4 border-[#0097B2]">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 md:w-12 md:h-12 bg-[#0097B2]/10 rounded-xl flex items-center justify-center text-[#0097B2]">
              <svg className="w-5 h-5 md:w-6 md:h-6" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
              </svg>
            </div>
            <div>
              <h2 className="text-xl md:text-2xl font-bold text-[#234E70]">
                Research Recognition
              </h2>
            </div>
          </div>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed">
            Information about awards, honors, and recognition received by faculty members and students for their outstanding research contributions will be available here.
          </p>
        </div>

        {/* Coming Soon Section */}
        <div className="bg-gradient-to-r from-[#F8FCDB] to-[#FFFBC4] rounded-2xl p-4 md:p-6 border-l-4 border-[#B6862C] shadow-lg">
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 text-center">
            <div className="w-12 h-12 md:w-16 md:h-16 bg-[#B6862C]/10 rounded-xl flex items-center justify-center text-[#B6862C] flex-shrink-0">
              <svg className="w-6 h-6 md:w-8 md:h-8" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd"/>
              </svg>
            </div>
            <div className="flex-1">
              <h3 className="text-base md:text-lg font-bold text-[#234E70] mb-1">
                Content Coming Soon
              </h3>
              <p className="text-xs md:text-sm text-gray-700">
                Research awards and recognition details will be updated shortly.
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

