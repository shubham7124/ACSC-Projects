"use client";

import Topbar from "@/components/Topbar";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function PastPrincipals() {
  // Past Principals Data
  const pastPrincipals = [
    {
      id: 1,
      name: "Mr. Sudhir Narayan Sawant",
      designation: "Incharge Principal",
      duration: "12/09/2000 to 31/08/2002"
    },
    {
      id: 2,
      name: "Mr. Manvendra Shivajirao Jadhav",
      designation: "Incharge Principal",
      duration: "01/09/2002 to 31/07/2008"
    },
    {
      id: 3,
      name: "Dr. Babasaheb Ganapati Dudhale",
      designation: "Principal",
      duration: "01/08/2008 to 31/03/2010"
    },
    {
      id: 4,
      name: "Dr. Ashok Aaba Karande",
      designation: "Principal",
      duration: "01/04/2008 to 30/06/2017"
    },
    {
      id: 5,
      name: "Dr. Shailaja Kalidas Mane",
      designation: "Incharge Principal",
      duration: "01/07/2017 to 02/07/2018"
    },
    {
      id: 6,
      name: "Dr. Subhash Vithoba Shelake",
      designation: "Incharge Principal",
      duration: "03/07/2018 to 31/05/2019"
    },
    {
      id: 7,
      name: "Dr. Jagannath Shamrao Patil",
      designation: "Principal",
      duration: "01/06/2019 to 31/08/2022"
    },
    {
      id: 8,
      name: "Dr. Ajitkumar Dadaso Jadhav",
      designation: "Incharge Principal",
      duration: "01/09/2022 to 12/04/2023"
    },
    {
      id: 9,
      name: "Prof. (Dr.) Satish Ramchandra Ghatge",
      designation: "Incharge Principal",
      duration: "13/04/2023 to 15/02/2024"
    },
    {
      id: 10,
      name: "Captain Dr. Mahesh Gaikwad",
      designation: "Incharge Principal",
      duration: "16/02/2024 onwards"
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
            Past Principals
          </h1>
          <p className="text-xs md:text-sm text-gray-100 max-w-2xl mx-auto">
            Honoring the distinguished leaders who have guided our institution through the years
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
          <a href="/ABOUT-US/about-founder" className="hover:text-[#0097B2] transition-colors cursor-pointer font-medium">
            About Us
          </a>{" "}
          <span className="text-gray-400">/</span>{" "}
          <span className="text-[#234E70] font-semibold">Past Principals</span>
        </div>
      </div>

      {/* ===== Main Content Section ===== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10">
        
        {/* Introduction Card */}
        <div className="bg-white rounded-2xl shadow-lg p-4 md:p-6 mb-8 border-l-4 border-[#0097B2]">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 md:w-12 md:h-12 bg-[#0097B2]/10 rounded-xl flex items-center justify-center text-[#0097B2]">
              <svg className="w-5 h-5 md:w-6 md:h-6" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z"/>
              </svg>
            </div>
            <h2 className="text-xl md:text-2xl font-bold text-[#234E70]">
              Past Principals of ACSC Satara
            </h2>
          </div>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed">
            Throughout our institution's history, visionary leaders have served as Principals and Incharge Principals, 
            contributing significantly to the academic excellence and growth of Arts, Commerce and Science College, Nagthane. 
            Their dedication and leadership have shaped the institution into what it is today.
          </p>
        </div>

        {/* Past Principals Table */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-200">
          {/* Table Header */}
          <div className="bg-gradient-to-r from-[#234E70] to-[#0097B2] text-white p-4 md:p-6">
            <div className="flex items-center justify-between">
              <h3 className="text-lg md:text-xl font-bold flex items-center space-x-2">
                <svg className="w-5 h-5 md:w-6 md:h-6" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd"/>
                </svg>
                <span>Past Principals</span>
              </h3>
              <div className="text-xs md:text-sm text-white/90">
                Total: {pastPrincipals.length} Principals
              </div>
            </div>
          </div>

          {/* Responsive Table Container */}
          <div className="overflow-x-auto">
            <table className="w-full">
              {/* Table Header Row - Hidden on mobile, shown on desktop */}
              <thead className="hidden md:table-header-group bg-gray-50">
                <tr>
                  <th className="px-4 py-3 md:px-6 md:py-4 text-left text-xs md:text-sm font-bold text-gray-700 uppercase tracking-wider border-b border-gray-200">
                    Sr. No.
                  </th>
                  <th className="px-4 py-3 md:px-6 md:py-4 text-left text-xs md:text-sm font-bold text-gray-700 uppercase tracking-wider border-b border-gray-200">
                    Name of the Principal
                  </th>
                  <th className="px-4 py-3 md:px-6 md:py-4 text-left text-xs md:text-sm font-bold text-gray-700 uppercase tracking-wider border-b border-gray-200">
                    Principal/Incharge Principal
                  </th>
                  <th className="px-4 py-3 md:px-6 md:py-4 text-left text-xs md:text-sm font-bold text-gray-700 uppercase tracking-wider border-b border-gray-200">
                    Duration
                  </th>
                </tr>
              </thead>

              {/* Table Body */}
              <tbody className="divide-y divide-gray-200">
                {pastPrincipals.map((principal, index) => (
                  <tr 
                    key={principal.id}
                    className="hover:bg-gray-50 transition-colors duration-200"
                  >
                    {/* Mobile Layout */}
                    <td className="md:hidden p-4">
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <span className="text-xs font-semibold text-[#0097B2]">#{principal.id}</span>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            principal.designation === 'Principal' 
                              ? 'bg-[#0097B2]/10 text-[#0097B2] border border-[#0097B2]/20'
                              : 'bg-[#FFAE50]/10 text-[#B6862C] border border-[#FFAE50]/20'
                          }`}>
                            {principal.designation}
                          </span>
                        </div>
                        <div className="font-semibold text-gray-900 text-sm">
                          {principal.name}
                        </div>
                        <div className="text-xs text-gray-600 flex items-center space-x-1">
                          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd"/>
                          </svg>
                          <span>{principal.duration}</span>
                        </div>
                      </div>
                    </td>

                    {/* Desktop Layout */}
                    <td className="hidden md:table-cell px-4 py-3 md:px-6 md:py-4 whitespace-nowrap">
                      <div className="flex items-center space-x-2">
                        <div className="w-8 h-8 bg-gradient-to-r from-[#234E70] to-[#0097B2] text-white rounded-full flex items-center justify-center text-xs font-bold">
                          {principal.id}
                        </div>
                      </div>
                    </td>
                    <td className="hidden md:table-cell px-4 py-3 md:px-6 md:py-4">
                      <div className="text-sm md:text-base font-semibold text-gray-900">
                        {principal.name}
                      </div>
                    </td>
                    <td className="hidden md:table-cell px-4 py-3 md:px-6 md:py-4">
                      <span className={`inline-flex px-3 py-1 rounded-full text-xs md:text-sm font-medium ${
                        principal.designation === 'Principal' 
                          ? 'bg-[#0097B2]/10 text-[#0097B2] border border-[#0097B2]/20'
                          : 'bg-[#FFAE50]/10 text-[#B6862C] border border-[#FFAE50]/20'
                      }`}>
                        {principal.designation}
                      </span>
                    </td>
                    <td className="hidden md:table-cell px-4 py-3 md:px-6 md:py-4">
                      <div className="flex items-center space-x-2 text-sm md:text-base text-gray-700">
                        <svg className="w-4 h-4 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd"/>
                        </svg>
                        <span>{principal.duration}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Table Footer */}
          <div className="bg-gray-50 px-4 py-3 md:px-6 md:py-4 border-t border-gray-200">
            <div className="flex flex-col sm:flex-row justify-between items-center space-y-2 sm:space-y-0">
              <div className="text-xs md:text-sm text-gray-600">
                <span className="font-semibold text-gray-700">Note:</span>{" "}
                The current Incharge Principal is Captain Dr. Mahesh Gaikwad (from 16/02/2024 onwards)
              </div>
              <div className="flex items-center space-x-4 text-xs md:text-sm text-gray-600">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 rounded-full bg-[#0097B2] border border-[#0097B2]/20"></div>
                  <span>Principal</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 rounded-full bg-[#FFAE50] border border-[#FFAE50]/20"></div>
                  <span>Incharge Principal</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Information Section */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          {/* Legacy Section */}
          <div className="bg-white rounded-2xl p-4 md:p-5 shadow-lg border-t-4 border-[#0097B2] hover:shadow-xl transition-all duration-300">
            <div className="w-10 h-10 bg-[#0097B2]/10 rounded-xl flex items-center justify-center text-[#0097B2] mb-3">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
              </svg>
            </div>
            <h3 className="text-base md:text-lg font-bold text-[#234E70] mb-2">
              Rich Legacy
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Over 24 years of academic leadership and excellence since our establishment in 2000
            </p>
          </div>

          {/* Contribution Section */}
          <div className="bg-white rounded-2xl p-4 md:p-5 shadow-lg border-t-4 border-[#B6862C] hover:shadow-xl transition-all duration-300">
            <div className="w-10 h-10 bg-[#B6862C]/10 rounded-xl flex items-center justify-center text-[#B6862C] mb-3">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z"/>
              </svg>
            </div>
            <h3 className="text-base md:text-lg font-bold text-[#234E70] mb-2">
              Distinguished Leadership
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Each principal has contributed uniquely to the institution's growth and academic standards
            </p>
          </div>

          {/* Timeline Section */}
          <div className="bg-white rounded-2xl p-4 md:p-5 shadow-lg border-t-4 border-[#234E70] hover:shadow-xl transition-all duration-300">
            <div className="w-10 h-10 bg-[#234E70]/10 rounded-xl flex items-center justify-center text-[#234E70] mb-3">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd"/>
              </svg>
            </div>
            <h3 className="text-base md:text-lg font-bold text-[#234E70] mb-2">
              Continuous Service
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Our institution has been served by dedicated leaders ensuring uninterrupted academic excellence
            </p>
          </div>
        </div>
      </section>

      {/* ===== Footer ===== */}
      <Footer />
    </div>
  );
}

