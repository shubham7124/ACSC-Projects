"use client";

import Image from "next/image";
import Topbar from "@/components/Topbar";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function CollegeAtAGlance() {
  // College Statistics
  const statistics = [
    {
      id: 1,
      label: "Total Students",
      value: "599",
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z"/>
        </svg>
      ),
      color: "from-[#0097B2] to-[#007A9B]"
    },
    {
      id: 2,
      label: "Teaching Staff",
      value: "33",
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
          <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3z"/>
        </svg>
      ),
      color: "from-[#FFAE50] to-[#B6862C]"
    },
    {
      id: 3,
      label: "Non-Teaching Staff",
      value: "07",
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M6 6V5a3 3 0 013-3h2a3 3 0 013 3v1h2a2 2 0 012 2v6a2 2 0 01-2 2H4a2 2 0 01-2-2V8a2 2 0 012-2h2zm3-1a1 1 0 011-1h2a1 1 0 011 1v1H9V5z" clipRule="evenodd"/>
        </svg>
      ),
      color: "from-[#234E70] to-[#1a3d56]"
    },
    {
      id: 4,
      label: "Total Departments",
      value: "12",
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" clipRule="evenodd"/>
        </svg>
      ),
      color: "from-[#B6862C] to-[#8a6420]"
    },
    {
      id: 5,
      label: "Teacher-Student Ratio",
      value: "1:18",
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd"/>
        </svg>
      ),
      color: "from-[#0097B2] to-[#007A9B]"
    },
    {
      id: 6,
      label: "NAAC Grade",
      value: "A+",
      subValue: "CGPA 3.42",
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
        </svg>
      ),
      color: "from-[#FFAE50] to-[#B6862C]"
    }
  ];

  // Departments Data
  const departments = {
    arts: {
      name: "Arts",
      count: 7,
      departments: [
        { name: "Marathi", id: 1 },
        { name: "Hindi", id: 2 },
        { name: "English", id: 3 },
        { name: "History", id: 4 },
        { name: "Sociology", id: 5 },
        { name: "Economics", id: 6 },
        { name: "Political Science", id: 7 }
      ],
      color: "from-[#0097B2] to-[#007A9B]",
      accentColor: "[#0097B2]"
    },
    commerce: {
      name: "Commerce",
      count: 2,
      departments: [
        { name: "Accountancy", id: 1 },
        { name: "Business Administration", id: 2 }
      ],
      color: "from-[#0097B2] to-[#007A9B]",
      accentColor: "[#0097B2]"
    },
    science: {
      name: "Science",
      count: 3,
      departments: [
        { name: "Chemistry", id: 1 },
        { name: "Botany", id: 2 },
        { name: "Computer Science", id: 3 }
      ],
      color: "from-[#0097B2] to-[#007A9B]",
      accentColor: "[#0097B2]"
    }
  };

  // Contact Information
  const contactInfo = {
    website: "www.accnagthane.in",
    emails: ["acc_nagthane@yahoo.com", "iqac.accnagthane@gmail.com"],
    coordinates: {
      latitude: "17.5655° N",
      longitude: "74.0467° E"
    }
  };

  // Principal Information
  const principalInfo = {
    name: "Captain Dr. Mahesh Gaikwad",
    designation: "In-Charge Principal"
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
            College at a Glance
          </h1>
          <p className="text-xs md:text-sm text-gray-100 max-w-2xl mx-auto">
            An overview of Arts, Commerce and Science College, Nagthane - Excellence in Education Since 2000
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
          <span className="text-[#234E70] font-semibold">College at a Glance</span>
        </div>
      </div>

      {/* ===== Main Content Section ===== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10">
        
        {/* College Image Section */}
        <div className="mb-8 md:mb-10">
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <div className="relative w-full h-64 sm:h-80 md:h-96 lg:h-[500px]">
              <Image
                src="/app/college.jpg"
                alt="Arts, Commerce and Science College, Nagthane - College Building"
                fill
                className="object-cover"
                priority
              />
              {/* Overlay with College Name */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent">
                <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6 lg:p-8">
                  <h2 className="text-white text-lg md:text-2xl lg:text-3xl font-bold mb-2 drop-shadow-lg">
                    Arts, Commerce and Science College, Nagthane
                  </h2>
                  <p className="text-white/90 text-xs md:text-sm lg:text-base drop-shadow-md">
                    Shri Swami Vivekanand Shikshan Sanstha, Kolhapur's College
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Statistics Grid */}
        <div className="mb-8 md:mb-10">
          <div className="text-center mb-6">
            <h2 className="text-xl md:text-2xl font-bold text-[#234E70] mb-2 flex items-center justify-center space-x-2">
              <svg className="w-6 h-6 text-[#0097B2]" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z"/>
              </svg>
              <span>Key Statistics</span>
            </h2>
            <p className="text-sm md:text-base text-gray-600">Comprehensive overview of our institution</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
            {statistics.map((stat) => (
              <div
                key={stat.id}
                className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 p-4 md:p-5 border border-gray-200 hover:border-[#0097B2]"
              >
                <div className={`w-12 h-12 md:w-14 md:h-14 bg-gradient-to-r ${stat.color} rounded-lg flex items-center justify-center text-white mb-3 mx-auto`}>
                  {stat.icon}
                </div>
                <div className="text-center">
                  <div className="text-2xl md:text-3xl font-bold text-[#234E70] mb-1">
                    {stat.value}
                  </div>
                  <div className="text-xs md:text-sm text-gray-600 font-medium">
                    {stat.label}
                  </div>
                  {stat.subValue && (
                    <div className="text-xs text-[#0097B2] font-semibold mt-1">
                      {stat.subValue}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Accreditation Badge */}
        <div className="mb-8 md:mb-10">
          <div className="bg-gradient-to-r from-[#FFAE50] to-[#B6862C] rounded-2xl shadow-lg p-6 md:p-8 text-center text-white">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <svg className="w-8 h-8 md:w-10 md:h-10" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
              </svg>
              <h3 className="text-xl md:text-2xl font-bold">NAAC Accredited</h3>
            </div>
            <div className="text-3xl md:text-4xl font-extrabold mb-2">A+ Grade</div>
            <div className="text-lg md:text-xl font-semibold mb-1">CGPA: 3.42</div>
            <div className="text-sm md:text-base opacity-90">Accredited by NAAC, Bangalore</div>
          </div>
        </div>

        {/* Principal Information */}
        <div className="mb-8 md:mb-10">
          <div className="bg-white rounded-2xl shadow-lg p-4 md:p-6 border-l-4 border-[#0097B2]">
            <div className="flex items-center space-x-3 mb-3">
              <div className="w-10 h-10 md:w-12 md:h-12 bg-[#0097B2]/10 rounded-xl flex items-center justify-center text-[#0097B2]">
                <svg className="w-5 h-5 md:w-6 md:h-6" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                </svg>
              </div>
              <div>
                <h3 className="text-lg md:text-xl font-bold text-[#234E70]">Current Leadership</h3>
                <p className="text-sm md:text-base text-gray-600">In-Charge Principal</p>
              </div>
            </div>
            <div className="pl-14 md:pl-16">
              <h4 className="text-base md:text-lg font-semibold text-gray-900 mb-1">
                {principalInfo.name}
              </h4>
              <p className="text-sm md:text-base text-[#0097B2] font-medium">
                {principalInfo.designation}
              </p>
            </div>
          </div>
        </div>

        {/* Departments Section */}
        <div className="mb-8 md:mb-10">
          <div className="text-center mb-6">
            <h2 className="text-xl md:text-2xl font-bold text-[#234E70] mb-2 flex items-center justify-center space-x-2">
              <svg className="w-6 h-6 text-[#0097B2]" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3z"/>
              </svg>
              <span>Academic Departments</span>
            </h2>
            <p className="text-sm md:text-base text-gray-600">12 Departments across Arts, Commerce & Science Faculties</p>
          </div>

          <div className="space-y-6">
            {/* Arts Departments */}
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
              <div className={`bg-gradient-to-r ${departments.arts.color} text-white p-4 md:p-5`}>
                <div className="flex items-center justify-between">
                  <h3 className="text-lg md:text-xl font-bold flex items-center space-x-2">
                    <svg className="w-5 h-5 md:w-6 md:h-6" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                    </svg>
                    <span>Arts Department</span>        
                  </h3>
                  <span className="bg-white/20 px-3 py-1 rounded-full text-sm font-semibold">
                    {departments.arts.count} Departments
                  </span>
                </div>
              </div>
              <div className="p-4 md:p-6">
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-3 md:gap-4">
                  {departments.arts.departments.map((dept) => (
                    <div
                      key={dept.id}
                      className="bg-gray-50 border border-gray-200 rounded-lg p-3 md:p-4 hover:bg-gray-100 hover:border-[#0097B2] transition-all duration-200"
                    >
                      <div className="flex items-center space-x-2 mb-2">
                        <div className="w-2 h-2 rounded-full" style={{ backgroundColor: '#0097B2' }}></div>
                        <span className="text-xs md:text-sm font-semibold text-gray-900">
                          {dept.name}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Commerce Departments */}
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
              <div className={`bg-gradient-to-r ${departments.commerce.color} text-white p-4 md:p-5`}>
                <div className="flex items-center justify-between">
                  <h3 className="text-lg md:text-xl font-bold flex items-center space-x-2">
                    <svg className="w-5 h-5 md:w-6 md:h-6" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z"/>
                    </svg>
                    <span>Commerce Department</span>
                  </h3>
                  <span className="bg-white/20 px-3 py-1 rounded-full text-sm font-semibold">
                    {departments.commerce.count} Departments
                  </span>
                </div>
              </div>
              <div className="p-4 md:p-6">
                <div className="grid grid-cols-2 md:grid-cols-2 gap-3 md:gap-4">
                  {departments.commerce.departments.map((dept) => (
                    <div
                      key={dept.id}
                      className="bg-gray-50 border border-gray-200 rounded-lg p-3 md:p-4 hover:bg-gray-100 hover:border-[#0097B2] transition-all duration-200"
                    >
                      <div className="flex items-center space-x-2 mb-2">
                        <div className="w-2 h-2 rounded-full" style={{ backgroundColor: '#0097B2' }}></div>
                        <span className="text-xs md:text-sm font-semibold text-gray-900">
                          {dept.name}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Science Departments */}
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
              <div className={`bg-gradient-to-r ${departments.science.color} text-white p-4 md:p-5`}>
                <div className="flex items-center justify-between">
                  <h3 className="text-lg md:text-xl font-bold flex items-center space-x-2">
                    <svg className="w-5 h-5 md:w-6 md:h-6" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M3 3a1 1 0 000 2v8a2 2 0 002 2h2.586l-1.293 1.293a1 1 0 101.414 1.414L10 15.414l2.293 2.293a1 1 0 001.414-1.414L12.414 15H15a2 2 0 002-2V5a1 1 0 100-2H3zm11.707 4.707a1 1 0 00-1.414-1.414L10 9.586 8.707 8.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                    </svg>
                    <span>Science Department</span>
                  </h3>
                  <span className="bg-white/20 px-3 py-1 rounded-full text-sm font-semibold">
                    {departments.science.count} Departments
                  </span>
                </div>
              </div>
              <div className="p-4 md:p-6">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 md:gap-4">
                  {departments.science.departments.map((dept) => (
                    <div
                      key={dept.id}
                      className="bg-gray-50 border border-gray-200 rounded-lg p-3 md:p-4 hover:bg-gray-100 hover:border-[#0097B2] transition-all duration-200"
                    >
                      <div className="flex items-center space-x-2 mb-2">
                        <div className="w-2 h-2 rounded-full" style={{ backgroundColor: '#0097B2' }}></div>
                        <span className="text-xs md:text-sm font-semibold text-gray-900">
                          {dept.name}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Information Section */}
        <div className="mb-8 md:mb-10">
          <div className="bg-white rounded-2xl shadow-lg p-4 md:p-6 lg:p-8">
            <div className="text-center mb-6">
              <h2 className="text-xl md:text-2xl font-bold text-[#234E70] mb-2 flex items-center justify-center space-x-2">
                <svg className="w-6 h-6 text-[#0097B2]" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"/>
                  <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"/>
                </svg>
                <span>Contact Information</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
              {/* Website */}
              <div className="bg-gray-50 rounded-xl p-4 md:p-5 border border-gray-200">
                <div className="flex items-center space-x-3 mb-3">
                  <div className="w-10 h-10 bg-[#0097B2]/10 rounded-lg flex items-center justify-center text-[#0097B2]">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M12.586 4.586a2 2 0 112.828 2.828l-3 3a2 2 0 01-2.828 0 1 1 0 00-1.414 1.414 4 4 0 005.656 0l3-3a4 4 0 00-5.656-5.656l-1.5 1.5a1 1 0 101.414 1.414l1.5-1.5zm-5 5a2 2 0 012.828 0 1 1 0 101.414-1.414 4 4 0 00-5.656 0l-3 3a4 4 0 105.656 5.656l1.5-1.5a1 1 0 10-1.414-1.414l-1.5 1.5a2 2 0 11-2.828-2.828l3-3z" clipRule="evenodd"/>
                    </svg>
                  </div>
                  <h3 className="text-sm md:text-base font-semibold text-gray-700">Website</h3>
                </div>
                <a 
                  href={`https://${contactInfo.website}`} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-[#0097B2] hover:text-[#007A9B] font-medium text-sm md:text-base break-all"
                >
                  {contactInfo.website}
                </a>
              </div>

              {/* Email Addresses */}
              <div className="bg-gray-50 rounded-xl p-4 md:p-5 border border-gray-200">
                <div className="flex items-center space-x-3 mb-3">
                  <div className="w-10 h-10 bg-[#0097B2]/10 rounded-lg flex items-center justify-center text-[#0097B2]">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"/>
                      <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"/>
                    </svg>
                  </div>
                  <h3 className="text-sm md:text-base font-semibold text-gray-700">Email</h3>
                </div>
                <div className="space-y-1">
                  {contactInfo.emails.map((email, index) => (
                    <a 
                      key={index}
                      href={`mailto:${email}`}
                      className="block text-[#0097B2] hover:text-[#007A9B] font-medium text-xs md:text-sm break-all"
                    >
                      {email}
                    </a>
                  ))}
                </div>
              </div>

              {/* Coordinates */}
              <div className="bg-gray-50 rounded-xl p-4 md:p-5 border border-gray-200">
                <div className="flex items-center space-x-3 mb-3">
                  <div className="w-10 h-10 bg-[#0097B2]/10 rounded-lg flex items-center justify-center text-[#0097B2]">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd"/>
                    </svg>
                  </div>
                  <h3 className="text-sm md:text-base font-semibold text-gray-700">Location</h3>
                </div>
                <div className="space-y-1 text-xs md:text-sm text-gray-700">
                  <div className="flex items-center space-x-2">
                    <span className="font-medium">Lat:</span>
                    <span>{contactInfo.coordinates.latitude}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="font-medium">Long:</span>
                    <span>{contactInfo.coordinates.longitude}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Summary Card */}
        <div className="bg-gradient-to-r from-[#234E70] to-[#0097B2] rounded-2xl shadow-lg p-6 md:p-8 text-white">
          <div className="text-center">
            <h3 className="text-lg md:text-xl font-bold mb-4">Institutional Excellence</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
              <div>
                <div className="text-2xl md:text-3xl font-extrabold mb-1">24+</div>
                <div className="text-sm md:text-base opacity-90">Years of Excellence</div>
              </div>
              <div>
                <div className="text-2xl md:text-3xl font-extrabold mb-1">599</div>
                <div className="text-sm md:text-base opacity-90">Active Students</div>
              </div>
              <div>
                <div className="text-2xl md:text-3xl font-extrabold mb-1">A+</div>
                <div className="text-sm md:text-base opacity-90">NAAC Accreditation</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Footer ===== */}
      <Footer />
    </div>
  );
}

