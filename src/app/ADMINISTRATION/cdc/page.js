"use client";

import Topbar from "@/components/Topbar";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function CDCPage() {
  // CDC Members Data
  const cdcMembers = [
    {
      name: "Principal Abhaykumar Salunkhe",
      position: "Chairman",
      category: "Leadership"
    },
    {
      name: "Principal Mrs. Shubhangi Gawade",
      position: "Secretary",
      category: "Leadership"
    },
    {
      name: "Captain Dr. Mahesh Gaikwad",
      position: "Principal of the College",
      category: "Leadership"
    },
    {
      name: "Dr. R. M. Kamble",
      position: "Head of the Department",
      category: "Academic"
    },
    {
      name: "Dr. G. D. Gabhale",
      position: "Teacher Representative",
      category: "Academic"
    },
    {
      name: "Mr. S. B. Nilakhe",
      position: "Teacher Representative",
      category: "Academic"
    },
    {
      name: "Dr. J. A. Uthale",
      position: "Woman Teacher Representative",
      category: "Academic"
    },
    {
      name: "Dr. S. S. Patil",
      position: "Coordinator, IQAC",
      category: "Academic"
    },
    {
      name: "Mr. T. S. Mohite",
      position: "Non-Teaching Representative",
      category: "Administrative"
    },
    {
      name: "Mr. Yashwant Hari Salunkhe",
      position: "Social Activist Representative",
      category: "External"
    },
    {
      name: "Former Prin. Suhas Salunkhe",
      position: "Education Representative",
      category: "External"
    },
    {
      name: "Mr. Manohar Maruti Salunkhe",
      position: "Research Representative",
      category: "External"
    },
    {
      name: "Mr. Amol Madhukar Jadhav",
      position: "Industrialist Representative",
      category: "External"
    },
    {
      name: "Former Prin. Dr. A. A. Karande",
      position: "Invitee Member of the Management",
      category: "External"
    }
  ];

  // Group members by category
  const groupedMembers = {
    Leadership: cdcMembers.filter(m => m.category === "Leadership"),
    Academic: cdcMembers.filter(m => m.category === "Academic"),
    Administrative: cdcMembers.filter(m => m.category === "Administrative"),
    External: cdcMembers.filter(m => m.category === "External")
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
            College Development Committee (CDC)
          </h1>
          <p className="text-xs md:text-sm text-gray-100 max-w-2xl mx-auto">
            Committee members serving the institution for the tenure September 2023 - August 2028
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
          <span className="text-[#234E70] font-semibold">CDC</span>
        </div>
      </div>

      {/* ===== Main Content Section ===== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10">
        
        {/* Introduction Card */}
        <div className="bg-white rounded-2xl shadow-lg p-4 md:p-6 mb-6 border-l-4 border-[#0097B2]">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 md:w-12 md:h-12 bg-[#0097B2]/10 rounded-xl flex items-center justify-center text-[#0097B2]">
              <svg className="w-5 h-5 md:w-6 md:h-6" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z"/>
              </svg>
            </div>
            <div>
              <h2 className="text-xl md:text-2xl font-bold text-[#234E70]">
                College Development Committee
              </h2>
              <p className="text-xs md:text-sm text-[#B6862C] font-semibold">
                Tenure: September 2023 - August 2028
              </p>
            </div>
          </div>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed">
            The College Development Committee (CDC) plays a vital role in the strategic planning, development, and overall progress of the institution. It comprises representatives from various stakeholders including administration, faculty, staff, and external experts.
          </p>
        </div>

        {/* Leadership Section */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 bg-[#0097B2]/10 rounded-lg flex items-center justify-center text-[#0097B2]">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
              </svg>
            </div>
            <h3 className="text-lg md:text-xl font-bold text-[#234E70]">Leadership</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
            {groupedMembers.Leadership.map((member, index) => (
              <div key={index} className="bg-white rounded-xl p-4 shadow-md border-2 border-gray-200 hover:border-[#0097B2] hover:shadow-lg transition-all duration-300">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-[#0097B2]/10 rounded-lg flex items-center justify-center text-[#0097B2] flex-shrink-0">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd"/>
                    </svg>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm md:text-base font-bold text-[#234E70] mb-1">
                      {member.name}
                    </h4>
                    <p className="text-xs text-[#0097B2] font-semibold">
                      {member.position}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Academic Section */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 bg-[#B6862C]/10 rounded-lg flex items-center justify-center text-[#B6862C]">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3z"/>
                <path d="M3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z"/>
              </svg>
            </div>
            <h3 className="text-lg md:text-xl font-bold text-[#234E70]">Academic Representatives</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
            {groupedMembers.Academic.map((member, index) => (
              <div key={index} className="bg-white rounded-xl p-4 shadow-md border-2 border-gray-200 hover:border-[#B6862C] hover:shadow-lg transition-all duration-300">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-[#B6862C]/10 rounded-lg flex items-center justify-center text-[#B6862C] flex-shrink-0">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd"/>
                    </svg>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm md:text-base font-bold text-[#234E70] mb-1">
                      {member.name}
                    </h4>
                    <p className="text-xs text-[#B6862C] font-semibold">
                      {member.position}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Administrative Section */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 bg-[#234E70]/10 rounded-lg flex items-center justify-center text-[#234E70]">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M4 4a2 2 0 012-2h8a2 2 0 012 2v12a1 1 0 110 2H2a1 1 0 01-1-1V6a1 1 0 011-1h1V4zm3 1h2v2H7V5zm2 4H7v2h2V9zm2-4h2v2h-2V5zm2 4h-2v2h2V9z" clipRule="evenodd"/>
              </svg>
            </div>
            <h3 className="text-lg md:text-xl font-bold text-[#234E70]">Administrative Representative</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
            {groupedMembers.Administrative.map((member, index) => (
              <div key={index} className="bg-white rounded-xl p-4 shadow-md border-2 border-gray-200 hover:border-[#234E70] hover:shadow-lg transition-all duration-300">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-[#234E70]/10 rounded-lg flex items-center justify-center text-[#234E70] flex-shrink-0">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd"/>
                    </svg>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm md:text-base font-bold text-[#234E70] mb-1">
                      {member.name}
                    </h4>
                    <p className="text-xs text-[#234E70] font-semibold">
                      {member.position}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* External Representatives Section */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 bg-[#0097B2]/10 rounded-lg flex items-center justify-center text-[#0097B2]">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M12.586 4.586a2 2 0 112.828 2.828l-3 3a2 2 0 01-2.828 0 1 1 0 00-1.414 1.414 4 4 0 005.656 0l3-3a4 4 0 00-5.656-5.656l-1.5 1.5a1 1 0 101.414 1.414l1.5-1.5zm-5 5a2 2 0 012.828 0 1 1 0 101.414-1.414 4 4 0 00-5.656 0l-3 3a4 4 0 105.656 5.656l1.5-1.5a1 1 0 10-1.414-1.414l-1.5 1.5a2 2 0 11-2.828-2.828l3-3z" clipRule="evenodd"/>
              </svg>
            </div>
            <h3 className="text-lg md:text-xl font-bold text-[#234E70]">External Representatives</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
            {groupedMembers.External.map((member, index) => (
              <div key={index} className="bg-white rounded-xl p-4 shadow-md border-2 border-gray-200 hover:border-[#0097B2] hover:shadow-lg transition-all duration-300">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-[#0097B2]/10 rounded-lg flex items-center justify-center text-[#0097B2] flex-shrink-0">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd"/>
                    </svg>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm md:text-base font-bold text-[#234E70] mb-1">
                      {member.name}
                    </h4>
                    <p className="text-xs text-[#0097B2] font-semibold">
                      {member.position}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Committee Information */}
        <div className="bg-gradient-to-r from-[#F8FCDB] to-[#FFFBC4] rounded-2xl p-4 md:p-6 border-l-4 border-[#B6862C] shadow-lg">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 bg-[#B6862C]/10 rounded-xl flex items-center justify-center text-[#B6862C] flex-shrink-0">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd"/>
              </svg>
            </div>
            <div className="flex-1">
              <h3 className="text-lg md:text-xl font-bold text-[#234E70] mb-2">
                Committee Responsibilities
              </h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-[#B6862C] mt-1">•</span>
                  <span>Strategic planning and policy formulation for institutional development</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#B6862C] mt-1">•</span>
                  <span>Monitoring academic standards and quality assurance initiatives</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#B6862C] mt-1">•</span>
                  <span>Reviewing infrastructure development and resource allocation</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#B6862C] mt-1">•</span>
                  <span>Facilitating industry-academia partnerships and collaborations</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

      </section>

      {/* ===== Footer ===== */}
      <Footer />
    </div>
  );
}

