"use client";

import Topbar from "@/components/Topbar";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function IQACMinutesPage() {
  // Sample minutes data
  const minutes = [
    {
      year: "2024-25",
      meetings: [
        { date: "15th October 2024", title: "IQAC Meeting Minutes - Meeting 1", file: "#" },
        { date: "20th August 2024", title: "IQAC Meeting Minutes - Meeting 2", file: "#" }
      ]
    },
    {
      year: "2023-24",
      meetings: [
        { date: "25th March 2024", title: "IQAC Meeting Minutes - Meeting 4", file: "#" },
        { date: "18th January 2024", title: "IQAC Meeting Minutes - Meeting 3", file: "#" },
        { date: "22nd November 2023", title: "IQAC Meeting Minutes - Meeting 2", file: "#" },
        { date: "15th September 2023", title: "IQAC Meeting Minutes - Meeting 1", file: "#" }
      ]
    },
    {
      year: "2022-23",
      meetings: [
        { date: "20th April 2023", title: "IQAC Meeting Minutes - Meeting 4", file: "#" },
        { date: "15th February 2023", title: "IQAC Meeting Minutes - Meeting 3", file: "#" },
        { date: "10th December 2022", title: "IQAC Meeting Minutes - Meeting 2", file: "#" },
        { date: "5th October 2022", title: "IQAC Meeting Minutes - Meeting 1", file: "#" }
      ]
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
            IQAC Minutes
          </h1>
          <p className="text-xs md:text-sm text-gray-100 max-w-2xl mx-auto">
            Meeting Minutes of Internal Quality Assurance Cell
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
          <span className="text-[#234E70] font-semibold">IQAC Minutes</span>
        </div>
      </div>

      {/* ===== Main Content Section ===== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10">
        
        {/* Introduction Card */}
        <div className="bg-white rounded-2xl shadow-lg p-4 md:p-6 mb-8 border-l-4 border-[#0097B2]">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 md:w-12 md:h-12 bg-[#0097B2]/10 rounded-xl flex items-center justify-center text-[#0097B2]">
              <svg className="w-5 h-5 md:w-6 md:h-6" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" clipRule="evenodd"/>
              </svg>
            </div>
            <div>
              <h2 className="text-xl md:text-2xl font-bold text-[#234E70]">
                IQAC Meeting Minutes
              </h2>
              <p className="text-xs md:text-sm text-[#B6862C] font-semibold">
                Year-wise Meeting Documentation
              </p>
            </div>
          </div>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed">
            The IQAC conducts regular meetings to discuss quality enhancement initiatives, review academic and administrative performance, and plan strategic interventions. All meeting minutes are documented and available for reference.
          </p>
        </div>

        {/* Minutes by Year */}
        {minutes.map((yearData, yearIndex) => (
          <div key={yearIndex} className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 bg-[#0097B2]/10 rounded-lg flex items-center justify-center text-[#0097B2]">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd"/>
                </svg>
              </div>
              <h3 className="text-lg md:text-xl font-bold text-[#234E70]">
                Academic Year {yearData.year}
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {yearData.meetings.map((meeting, meetingIndex) => (
                <div
                  key={meetingIndex}
                  className="bg-white rounded-xl p-4 md:p-5 shadow-md border-2 border-gray-200 hover:border-[#0097B2] hover:shadow-lg transition-all duration-300"
                >
                  <div className="flex items-start gap-3 mb-3">
                    <div className="w-10 h-10 bg-[#FFAE50]/10 rounded-lg flex items-center justify-center text-[#FFAE50] flex-shrink-0">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z" clipRule="evenodd"/>
                      </svg>
                    </div>
                    <div className="flex-1">
                      <h4 className="text-sm md:text-base font-bold text-[#234E70] mb-1">
                        {meeting.title}
                      </h4>
                      <div className="flex items-center gap-2 text-xs text-gray-600 mb-3">
                        <svg className="w-4 h-4 text-[#0097B2]" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd"/>
                        </svg>
                        <span>{meeting.date}</span>
                      </div>
                      <a
                        href={meeting.file}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-[#0097B2] to-[#234E70] hover:from-[#234E70] hover:to-[#0097B2] text-white text-xs font-semibold shadow-md hover:shadow-lg transition-all duration-300"
                      >
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd"/>
                        </svg>
                        Download Minutes
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* Info Banner */}
        <div className="bg-gradient-to-r from-[#F8FCDB] to-[#FFFBC4] rounded-2xl p-4 md:p-6 border-l-4 border-[#B6862C] shadow-lg">
          <div className="flex flex-col md:flex-row items-center gap-4">
            <div className="w-12 h-12 md:w-16 md:h-16 bg-[#B6862C]/10 rounded-xl flex items-center justify-center text-[#B6862C] flex-shrink-0">
              <svg className="w-6 h-6 md:w-8 md:h-8" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd"/>
              </svg>
            </div>
            <div className="flex-1 text-center md:text-left">
              <h3 className="text-base md:text-lg font-bold text-[#234E70] mb-2">
                Meeting Schedule
              </h3>
              <p className="text-xs md:text-sm text-gray-700 leading-relaxed">
                IQAC meetings are conducted regularly throughout the academic year. Minutes of all meetings are documented, approved, and uploaded for transparency and record-keeping purposes.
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

