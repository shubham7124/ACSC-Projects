"use client";

import Topbar from "@/components/Topbar";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function VisionMission() {
  // Core values data
  const coreValues = [
    {
      title: "Excellence",
      description: "Commitment to academic and institutional excellence in all endeavors",
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
        </svg>
      )
    },
    {
      title: "Integrity",
      description: "Upholding ethical values and transparent practices in all operations",
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
        </svg>
      )
    },
    {
      title: "Innovation",
      description: "Embracing new ideas and technologies to enhance learning experiences",
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
          <path d="M11 3a1 1 0 10-2 0v1a1 1 0 102 0V3zM15.657 5.757a1 1 0 00-1.414-1.414l-.707.707a1 1 0 001.414 1.414l.707-.707zM18 10a1 1 0 01-1 1h-1a1 1 0 110-2h1a1 1 0 011 1zM5.05 6.464A1 1 0 106.464 5.05l-.707-.707a1 1 0 00-1.414 1.414l.707.707zM5 10a1 1 0 01-1 1H3a1 1 0 110-2h1a1 1 0 011 1zM8 16v-1h4v1a2 2 0 11-4 0zM12 14c.015-.34.208-.646.477-.859a4 4 0 10-4.954 0c.27.213.462.519.476.859h4.002z"/>
        </svg>
      )
    },
    {
      title: "Inclusivity",
      description: "Providing equal opportunities to students from all backgrounds",
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z"/>
        </svg>
      )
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
            Vision & Mission
          </h1>
          <p className="text-xs md:text-sm text-gray-100 max-w-2xl mx-auto">
            Our aspirations and commitments towards educational excellence and social transformation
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
          <span className="text-[#234E70] font-semibold">Vision & Mission</span>
        </div>
      </div>

      {/* ===== Main Content Section ===== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10">
        
        {/* Vision Section */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden mb-6 border-l-4 border-[#0097B2]">
          <div className="p-4 md:p-6">
            {/* Vision Header */}
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 md:w-14 md:h-14 bg-[#0097B2]/10 rounded-xl flex items-center justify-center text-[#0097B2]">
                <svg className="w-6 h-6 md:w-7 md:h-7" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 12a2 2 0 100-4 2 2 0 000 4z"/>
                  <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd"/>
                </svg>
              </div>
              <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-[#234E70]">
                Our Vision
              </h2>
            </div>
            
            {/* Vision Content */}
            <div className="bg-gradient-to-r from-[#F8FCDB] to-[#FFFBC4] p-4 md:p-5 rounded-xl border-l-4 border-[#0097B2] shadow-sm">
              <p className="text-sm md:text-base text-gray-800 leading-relaxed">
                To be a leading educational institution that empowers students with knowledge, skills, and values to become responsible global citizens and contribute meaningfully to society. We aspire to create an inclusive learning environment that fosters innovation, critical thinking, and holistic development.
              </p>
            </div>
          </div>
        </div>

        {/* Mission Section */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden mb-6 border-l-4 border-[#B6862C]">
          <div className="p-4 md:p-6">
            {/* Mission Header */}
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 md:w-14 md:h-14 bg-[#B6862C]/10 rounded-xl flex items-center justify-center text-[#B6862C]">
                <svg className="w-6 h-6 md:w-7 md:h-7" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M6 6V5a3 3 0 013-3h2a3 3 0 013 3v1h2a2 2 0 012 2v6a2 2 0 01-2 2H4a2 2 0 01-2-2V8a2 2 0 012-2h2zm3-1a1 1 0 011-1h2a1 1 0 011 1v1H9V5z" clipRule="evenodd"/>
                </svg>
              </div>
              <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-[#234E70]">
                Our Mission
              </h2>
            </div>
            
            {/* Mission Points */}
            <div className="space-y-3">
              <div className="flex items-start gap-3 p-3 md:p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors duration-300">
                <div className="w-8 h-8 bg-[#0097B2]/10 rounded-lg flex items-center justify-center text-[#0097B2] flex-shrink-0 mt-0.5">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                  </svg>
                </div>
                <p className="text-sm md:text-base text-gray-700 leading-relaxed flex-1">
                  Provide quality education through innovative teaching methodologies and modern infrastructure
                </p>
              </div>

              <div className="flex items-start gap-3 p-3 md:p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors duration-300">
                <div className="w-8 h-8 bg-[#0097B2]/10 rounded-lg flex items-center justify-center text-[#0097B2] flex-shrink-0 mt-0.5">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                  </svg>
                </div>
                <p className="text-sm md:text-base text-gray-700 leading-relaxed flex-1">
                  Foster holistic development by nurturing intellectual, emotional, and social growth of students
                </p>
              </div>

              <div className="flex items-start gap-3 p-3 md:p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors duration-300">
                <div className="w-8 h-8 bg-[#0097B2]/10 rounded-lg flex items-center justify-center text-[#0097B2] flex-shrink-0 mt-0.5">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                  </svg>
                </div>
                <p className="text-sm md:text-base text-gray-700 leading-relaxed flex-1">
                  Promote research, innovation, and entrepreneurship among faculty and students
                </p>
              </div>

              <div className="flex items-start gap-3 p-3 md:p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors duration-300">
                <div className="w-8 h-8 bg-[#0097B2]/10 rounded-lg flex items-center justify-center text-[#0097B2] flex-shrink-0 mt-0.5">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                  </svg>
                </div>
                <p className="text-sm md:text-base text-gray-700 leading-relaxed flex-1">
                  Cultivate social responsibility and environmental consciousness in the campus community
                </p>
              </div>

              <div className="flex items-start gap-3 p-3 md:p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors duration-300">
                <div className="w-8 h-8 bg-[#0097B2]/10 rounded-lg flex items-center justify-center text-[#0097B2] flex-shrink-0 mt-0.5">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                  </svg>
                </div>
                <p className="text-sm md:text-base text-gray-700 leading-relaxed flex-1">
                  Build strong industry-academia partnerships to enhance employability and career prospects
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Core Values Section */}
        <div className="mb-6">
          <div className="text-center mb-4">
            <div className="flex items-center justify-center gap-2 mb-2">
              <div className="w-10 h-10 bg-[#234E70]/10 rounded-xl flex items-center justify-center text-[#234E70]">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd"/>
                </svg>
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-[#234E70]">
                Our Core Values
              </h3>
            </div>
            <p className="text-xs md:text-sm text-gray-600">
              Principles that guide our institutional culture and practices
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {coreValues.map((value, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-4 shadow-md border-2 border-gray-200 hover:border-[#0097B2] hover:shadow-lg transition-all duration-300"
              >
                <div className="w-10 h-10 bg-[#0097B2]/10 rounded-lg flex items-center justify-center text-[#0097B2] mb-3">
                  {value.icon}
                </div>
                <h4 className="text-base md:text-lg font-bold text-[#234E70] mb-2">
                  {value.title}
                </h4>
                <p className="text-xs md:text-sm text-gray-600 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Commitment Statement */}
        <div className="bg-gradient-to-r from-[#F8FCDB] to-[#FFFBC4] rounded-2xl p-4 md:p-6 border-l-4 border-[#B6862C] shadow-lg">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 md:w-12 md:h-12 bg-[#B6862C]/10 rounded-xl flex items-center justify-center text-[#B6862C] flex-shrink-0">
              <svg className="w-5 h-5 md:w-6 md:h-6" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3z"/>
                <path d="M3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z"/>
              </svg>
            </div>
            <div className="flex-1">
              <h3 className="text-lg md:text-xl font-bold text-[#234E70] mb-2">
                Our Commitment
              </h3>
              <p className="text-sm md:text-base text-gray-700 leading-relaxed">
                Following the path of <span className="font-semibold text-[#0097B2]">Saint Shri Swami Vivekananda</span>, we are committed to truth, character, and selfless service. We strive to provide quality education to students from all sections of society, particularly those from rural and economically disadvantaged backgrounds, ensuring that education remains a tool for social transformation and empowerment.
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

