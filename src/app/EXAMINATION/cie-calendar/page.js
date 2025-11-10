"use client";

import Topbar from "@/components/Topbar";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function CIECalendarPage() {
  // CIE Calendar data by academic year
  const cieCalendars = [
    {
      year: "2024-25",
      semester: "Odd Semester",
      file: "#",
      status: "Active"
    },
    {
      year: "2024-25",
      semester: "Even Semester",
      file: "#",
      status: "Upcoming"
    },
    {
      year: "2023-24",
      semester: "Odd Semester",
      file: "#",
      status: "Archived"
    },
    {
      year: "2023-24",
      semester: "Even Semester",
      file: "#",
      status: "Archived"
    }
  ];

  const getStatusColor = (status) => {
    switch(status) {
      case "Active":
        return "bg-green-100 text-green-800 border-green-200";
      case "Upcoming":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "Archived":
        return "bg-gray-100 text-gray-600 border-gray-200";
      default:
        return "bg-gray-100 text-gray-600 border-gray-200";
    }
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
            CIE Calendar
          </h1>
          <p className="text-xs md:text-sm text-gray-100 max-w-2xl mx-auto">
            Continuous Internal Evaluation Schedule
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
            Examination
          </span>{" "}
          <span className="text-gray-400">/</span>{" "}
          <span className="text-[#234E70] font-semibold">CIE Calendar</span>
        </div>
      </div>

      {/* ===== Main Content Section ===== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10">
        
        {/* Introduction Card */}
        <div className="bg-white rounded-2xl shadow-lg p-4 md:p-6 mb-8 border-l-4 border-[#0097B2]">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 md:w-12 md:h-12 bg-[#0097B2]/10 rounded-xl flex items-center justify-center text-[#0097B2]">
              <svg className="w-5 h-5 md:w-6 md:h-6" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd"/>
              </svg>
            </div>
            <div>
              <h2 className="text-xl md:text-2xl font-bold text-[#234E70]">
                Continuous Internal Evaluation Calendar
              </h2>
              <p className="text-xs md:text-sm text-[#B6862C] font-semibold">
                Academic Assessment Schedule
              </p>
            </div>
          </div>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed">
            The CIE Calendar outlines the internal assessment schedules for each academic year and semester. It helps students plan their assignments, presentations, practicals, and evaluations effectively throughout the academic term.
          </p>
        </div>

        {/* CIE Calendar Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mb-8">
          {cieCalendars.map((calendar, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-md border-2 border-gray-200 hover:border-[#0097B2] hover:shadow-xl transition-all duration-300 overflow-hidden"
            >
              {/* Card Header */}
              <div className="bg-gradient-to-r from-[#234E70] to-[#0097B2] px-4 py-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd"/>
                    </svg>
                    <h3 className="text-base md:text-lg font-bold text-white">
                      Academic Year {calendar.year}
                    </h3>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-semibold border ${getStatusColor(calendar.status)}`}>
                    {calendar.status}
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-4 md:p-5">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-8 h-8 bg-[#FFAE50]/10 rounded-lg flex items-center justify-center text-[#FFAE50]">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd"/>
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 font-medium">Semester</p>
                    <p className="text-sm font-bold text-[#234E70]">{calendar.semester}</p>
                  </div>
                </div>

                {/* Download Button */}
                <a
                  href={calendar.file}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#0097B2] to-[#234E70] hover:from-[#234E70] hover:to-[#0097B2] text-white text-sm font-semibold shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd"/>
                  </svg>
                  Download Calendar
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Information Panels */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mb-8">
          {/* What is CIE */}
          <div className="bg-white rounded-2xl p-4 md:p-6 shadow-lg border-t-4 border-[#0097B2]">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 bg-[#0097B2]/10 rounded-lg flex items-center justify-center text-[#0097B2]">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd"/>
                </svg>
              </div>
              <h3 className="text-base md:text-lg font-bold text-[#234E70]">What is CIE?</h3>
            </div>
            <p className="text-sm text-gray-700 leading-relaxed">
              Continuous Internal Evaluation (CIE) is an ongoing assessment process that evaluates students' performance throughout the semester through assignments, tests, presentations, and practical work.
            </p>
          </div>

          {/* Important Dates */}
          <div className="bg-white rounded-2xl p-4 md:p-6 shadow-lg border-t-4 border-[#B6862C]">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 bg-[#B6862C]/10 rounded-lg flex items-center justify-center text-[#B6862C]">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd"/>
                </svg>
              </div>
              <h3 className="text-base md:text-lg font-bold text-[#234E70]">Important</h3>
            </div>
            <p className="text-sm text-gray-700 leading-relaxed">
              Students are advised to regularly check the CIE calendar and plan their academic activities accordingly. Timely completion of internal assessments is crucial for overall academic performance.
            </p>
          </div>
        </div>

        {/* Coming Soon Section */}
        <div className="bg-gradient-to-r from-[#F8FCDB] to-[#FFFBC4] rounded-2xl p-4 md:p-6 border-l-4 border-[#B6862C] shadow-lg">
          <div className="flex flex-col md:flex-row items-center gap-4">
            <div className="w-12 h-12 md:w-16 md:h-16 bg-[#B6862C]/10 rounded-xl flex items-center justify-center text-[#B6862C] flex-shrink-0">
              <svg className="w-6 h-6 md:w-8 md:h-8" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd"/>
              </svg>
            </div>
            <div className="flex-1 text-center md:text-left">
              <h3 className="text-base md:text-lg font-bold text-[#234E70] mb-2">
                Updates & Notifications
              </h3>
              <p className="text-xs md:text-sm text-gray-700 leading-relaxed">
                CIE calendars for upcoming academic years will be uploaded once finalized by the examination committee. Students will be notified via notice board and college website about any updates or changes to the schedule.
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
