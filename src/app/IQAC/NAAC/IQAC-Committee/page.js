"use client";

import Topbar from "@/components/Topbar";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function IQACCommitteePage() {
  // IQAC Committee Members
  const iqacMembers = [
    {
      name: "Captain Dr. Mahesh Narayan Gaikwad",
      designation: "Chairperson",
      category: "Leadership"
    },
    {
      name: "Dr. Suresh Shrirang Patil",
      designation: "Coordinator",
      category: "Leadership"
    },
    {
      name: "Dr. Jagannath Shamrao Patil",
      designation: "Senior Teacher Representative",
      category: "Academic"
    },
    {
      name: "Dr. Rajaram Maruti Kamble",
      designation: "Teacher Representative",
      category: "Academic"
    },
    {
      name: "Dr. Ajitkumar Dadaso Jadhav",
      designation: "Teacher Representative",
      category: "Academic"
    },
    {
      name: "Miss. Smita Kondiba Kalbhushan",
      designation: "Teacher Representative",
      category: "Academic"
    },
    {
      name: "Mr. Nagnath Mahadev Chobe",
      designation: "Teacher Representative",
      category: "Academic"
    },
    {
      name: "Mr. Dipak Uddhav Gurav",
      designation: "Teacher Representative",
      category: "Academic"
    },
    {
      name: "Mr. Tukaram Shivaji Mohite",
      designation: "Administrative Staff Representative",
      category: "Administrative"
    },
    {
      name: "Dr. Vishwas Shivaji Patil",
      designation: "External Expert",
      category: "External",
      institution: "Shivaji University, Kolhapur"
    },
    {
      name: "Mr. Rajendra Maruti Salunkhe",
      designation: "Management Representative",
      category: "External"
    },
    {
      name: "Mr. Siddheshwar Baban Patil",
      designation: "Industrialist / Employer / Stakeholder",
      category: "External"
    },
    {
      name: "Mr. Akshay Kiran Patil",
      designation: "Alumni Representative",
      category: "External"
    },
    {
      name: "Miss. Ashwini Maruti Kamble",
      designation: "Student Representative",
      category: "Student"
    }
  ];

  // Group members by category
  const groupedMembers = {
    Leadership: iqacMembers.filter(m => m.category === "Leadership"),
    Academic: iqacMembers.filter(m => m.category === "Academic"),
    Administrative: iqacMembers.filter(m => m.category === "Administrative"),
    External: iqacMembers.filter(m => m.category === "External"),
    Student: iqacMembers.filter(m => m.category === "Student")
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
            IQAC Committee
          </h1>
          <p className="text-xs md:text-sm text-gray-100 max-w-2xl mx-auto">
            Internal Quality Assurance Cell Committee Members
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
          <span className="text-[#234E70] font-semibold">IQAC Committee</span>
        </div>
      </div>

      {/* ===== Main Content Section ===== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10">
        
        {/* Introduction Card */}
        <div className="bg-white rounded-2xl shadow-lg p-4 md:p-6 mb-8 border-l-4 border-[#0097B2]">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 md:w-12 md:h-12 bg-[#0097B2]/10 rounded-xl flex items-center justify-center text-[#0097B2]">
              <svg className="w-5 h-5 md:w-6 md:h-6" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z"/>
              </svg>
            </div>
            <div>
              <h2 className="text-xl md:text-2xl font-bold text-[#234E70]">
                Internal Quality Assurance Cell
              </h2>
              <p className="text-xs md:text-sm text-[#B6862C] font-semibold">
                Quality Enhancement and Monitoring
              </p>
            </div>
          </div>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">
            The Internal Quality Assurance Cell (IQAC) is a significant and strategic initiative of the institution to continuously improve and sustain quality in higher education. The IQAC ensures that quality enhancement becomes a continuous process and facilitates the development of a quality culture in the institution.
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
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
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
                      {member.designation}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Academic Representatives Section */}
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
                      {member.designation}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Administrative Representative */}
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
                      {member.designation}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* External Members */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 bg-[#0097B2]/10 rounded-lg flex items-center justify-center text-[#0097B2]">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M12.586 4.586a2 2 0 112.828 2.828l-3 3a2 2 0 01-2.828 0 1 1 0 00-1.414 1.414 4 4 0 005.656 0l3-3a4 4 0 00-5.656-5.656l-1.5 1.5a1 1 0 101.414 1.414l1.5-1.5zm-5 5a2 2 0 012.828 0 1 1 0 101.414-1.414 4 4 0 00-5.656 0l-3 3a4 4 0 105.656 5.656l1.5-1.5a1 1 0 10-1.414-1.414l-1.5 1.5a2 2 0 11-2.828-2.828l3-3z" clipRule="evenodd"/>
              </svg>
            </div>
            <h3 className="text-lg md:text-xl font-bold text-[#234E70]">External Members</h3>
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
                      {member.designation}
                    </p>
                    {member.institution && (
                      <p className="text-xs text-gray-600 mt-1">
                        {member.institution}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Student Representative */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 bg-[#FFAE50]/10 rounded-lg flex items-center justify-center text-[#FFAE50]">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3z"/>
                <path d="M3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z"/>
              </svg>
            </div>
            <h3 className="text-lg md:text-xl font-bold text-[#234E70]">Student Representative</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
            {groupedMembers.Student.map((member, index) => (
              <div key={index} className="bg-white rounded-xl p-4 shadow-md border-2 border-gray-200 hover:border-[#FFAE50] hover:shadow-lg transition-all duration-300">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-[#FFAE50]/10 rounded-lg flex items-center justify-center text-[#FFAE50] flex-shrink-0">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd"/>
                    </svg>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm md:text-base font-bold text-[#234E70] mb-1">
                      {member.name}
                    </h4>
                    <p className="text-xs text-[#FFAE50] font-semibold">
                      {member.designation}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Objectives */}
        <div className="bg-gradient-to-r from-[#F8FCDB] to-[#FFFBC4] rounded-2xl p-4 md:p-6 border-l-4 border-[#B6862C] shadow-lg">
          <div className="flex items-start gap-3 mb-4">
            <div className="w-10 h-10 bg-[#B6862C]/10 rounded-xl flex items-center justify-center text-[#B6862C] flex-shrink-0">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd"/>
              </svg>
            </div>
            <div className="flex-1">
              <h3 className="text-lg md:text-xl font-bold text-[#234E70] mb-3">
                IQAC Objectives
              </h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-[#B6862C] mt-1">•</span>
                  <span>Ensure conscious, consistent and catalytic action to improve academic and administrative performance</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#B6862C] mt-1">•</span>
                  <span>Promote measures for institutional functioning towards quality enhancement</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#B6862C] mt-1">•</span>
                  <span>Facilitate creation of a learner-centric environment conducive to quality education</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#B6862C] mt-1">•</span>
                  <span>Arrange for feedback response from stakeholders on quality-related institutional processes</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#B6862C] mt-1">•</span>
                  <span>Document various activities leading to quality improvement through continuous review</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#B6862C] mt-1">•</span>
                  <span>Prepare Annual Quality Assurance Report (AQAR) and submit to NAAC</span>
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

