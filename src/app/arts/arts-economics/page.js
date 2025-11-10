"use client";

import Topbar from "@/components/Topbar";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function EconomicsDepartmentPage() {
  // Department Information
  const deptInfo = [
    { label: "Establishment", value: "2002" },
    { label: "Number of Teaching Posts", value: "04" },
    { label: "Filled", value: "03" },
    { label: "Workload of the Department", value: "56" }
  ];

  // Faculty Data
  const faculty = [
    {
      name: "Dr. Jagannath Shamrao Patil",
      qualification: "M.A., B.Ed., M.Phil., Ph.D.",
      designation: "Head, Principal"
    },
    {
      name: "Mr. Rajaram Maruti Kamble",
      qualification: "M.A., NET, Ph.D. (Pursuing)",
      designation: "Assistant Professor"
    },
    {
      name: "Ms. Jaymala Arjun Uthale",
      qualification: "M.A., NET, Ph.D. (Pursuing)",
      designation: "Assistant Professor"
    },
    {
      name: "Mr. Randhir Hindurao Shilewant",
      qualification: "M.A., NET",
      designation: "Assistant Professor"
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
            Department of Economics
          </h1>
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
            Departments
          </span>{" "}
          <span className="text-gray-400">/</span>{" "}
          <span className="text-[#234E70] font-semibold">Economics</span>
        </div>
      </div>

      {/* ===== Main Content Section ===== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10">
        
        {/* Department Info Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 mb-6">
          {deptInfo.map((info, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-4 shadow-md border-2 border-gray-200 hover:border-[#0097B2] hover:shadow-lg transition-all duration-300"
            >
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-[#0097B2] mb-2">
                  {info.value}
                </div>
                <div className="text-xs md:text-sm text-gray-600 font-medium">
                  {info.label}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Faculty Profile Section */}
        <div className="bg-white rounded-2xl shadow-lg p-4 md:p-6 mb-6 border-l-4 border-[#0097B2]">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 md:w-12 md:h-12 bg-[#0097B2]/10 rounded-xl flex items-center justify-center text-[#0097B2]">
              <svg className="w-5 h-5 md:w-6 md:h-6" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z"/>
              </svg>
            </div>
            <h2 className="text-xl md:text-2xl font-bold text-[#234E70]">
              Faculty Profile
            </h2>
          </div>

          {/* Faculty Cards */}
          <div className="space-y-4">
            {faculty.map((member, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-xl p-4 md:p-5 border border-gray-200 hover:border-[#0097B2] hover:shadow-md transition-all duration-300"
              >
                <div className="flex flex-col md:flex-row md:items-start gap-4">
                  {/* Profile Icon */}
                  <div className="flex-shrink-0 mx-auto md:mx-0">
                    <div className="w-16 h-16 md:w-20 md:h-20 bg-[#0097B2]/10 rounded-full flex items-center justify-center text-[#0097B2] border-4 border-white shadow-md">
                      <svg className="w-8 h-8 md:w-10 md:h-10" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd"/>
                      </svg>
                    </div>
                  </div>

                  {/* Faculty Info */}
                  <div className="flex-1 text-center md:text-left">
                    <h3 className="text-base md:text-lg font-bold text-[#234E70] mb-2">
                      {member.name}
                    </h3>
                    <div className="inline-block bg-[#B6862C]/10 border border-[#B6862C]/30 px-3 py-1 rounded-full mb-3">
                      <p className="text-xs md:text-sm text-[#B6862C] font-semibold">
                        {member.designation}
                      </p>
                    </div>
                    <div className="flex items-start gap-2 text-xs md:text-sm text-gray-600">
                      <svg className="w-4 h-4 text-[#0097B2] mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3z"/>
                        <path d="M3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z"/>
                      </svg>
                      <span className="leading-relaxed">{member.qualification}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Department Blog Link */}
        <div className="bg-gradient-to-r from-[#F8FCDB] to-[#FFFBC4] rounded-2xl p-4 md:p-6 border-l-4 border-[#B6862C] shadow-lg">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-start gap-3 flex-1 text-center md:text-left">
              <div className="w-10 h-10 bg-[#B6862C]/10 rounded-xl flex items-center justify-center text-[#B6862C] flex-shrink-0">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M4.083 9h1.946c.089-1.546.383-2.97.837-4.118A6.004 6.004 0 004.083 9zM10 2a8 8 0 100 16 8 8 0 000-16zm0 2c-.076 0-.232.032-.465.262-.238.234-.497.623-.737 1.182-.389.907-.673 2.142-.766 3.556h3.936c-.093-1.414-.377-2.649-.766-3.556-.24-.56-.5-.948-.737-1.182C10.232 4.032 10.076 4 10 4zm3.971 5c-.089-1.546-.383-2.97-.837-4.118A6.004 6.004 0 0115.917 9h-1.946zm-2.003 2H8.032c.093 1.414.377 2.649.766 3.556.24.56.5.948.737 1.182.233.23.389.262.465.262.076 0 .232-.032.465-.262.238-.234.498-.623.737-1.182.389-.907.673-2.142.766-3.556zm1.166 4.118c.454-1.147.748-2.572.837-4.118h1.946a6.004 6.004 0 01-2.783 4.118zm-6.268 0C6.412 13.97 6.118 12.546 6.03 11H4.083a6.004 6.004 0 002.783 4.118z" clipRule="evenodd"/>
                </svg>
              </div>
              <div className="flex-1">
                <h3 className="text-base md:text-lg font-bold text-[#234E70] mb-1">
                  Visit Department Blog
                </h3>
                <p className="text-xs md:text-sm text-gray-700">
                  Explore our department's activities, achievements, and updates
                </p>
              </div>
            </div>
            <a
              href="http://accneco2022.blogspot.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-gradient-to-r from-[#0097B2] to-[#234E70] hover:from-[#234E70] hover:to-[#0097B2] text-white px-5 py-2.5 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 text-sm"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path d="M11 3a1 1 0 100 2h2.586l-6.293 6.293a1 1 0 101.414 1.414L15 6.414V9a1 1 0 102 0V4a1 1 0 00-1-1h-5z"/>
                <path d="M5 5a2 2 0 00-2 2v6a2 2 0 002 2h6a2 2 0 002-2v-3a1 1 0 10-2 0v3H5V7h3a1 1 0 000-2H5z"/>
              </svg>
              <span>Visit Blog</span>
            </a>
          </div>
        </div>

      </section>

      {/* ===== Footer ===== */}
      <Footer />
    </div>
  );
}

