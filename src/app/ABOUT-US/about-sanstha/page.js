"use client";

import Image from "next/image";
import Topbar from "@/components/Topbar";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function AboutSanstha() {
  // Statistics data with professional icons
  const StatIcon = ({ type }) => {
    const icons = {
      education: (
        <svg className="w-8 h-8 md:w-10 md:h-10 lg:w-12 lg:h-12" fill="currentColor" viewBox="0 0 20 20">
          <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3z"/>
          <path d="M3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z"/>
        </svg>
      ),
      building: (
        <svg className="w-8 h-8 md:w-10 md:h-10 lg:w-12 lg:h-12" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M4 4a2 2 0 012-2h8a2 2 0 012 2v12a1 1 0 110 2H2a1 1 0 01-1-1V6a1 1 0 011-1h1V4zm3 1h2v2H7V5zm2 4H7v2h2V9zm2-4h2v2h-2V5zm2 4h-2v2h2V9z" clipRule="evenodd"/>
        </svg>
      ),
      people: (
        <svg className="w-8 h-8 md:w-10 md:h-10 lg:w-12 lg:h-12" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z"/>
        </svg>
      ),
      location: (
        <svg className="w-8 h-8 md:w-10 md:h-10 lg:w-12 lg:h-12" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd"/>
        </svg>
      ),
    };
    return icons[type];
  };

  const stats = [
    { number: "70+", label: "Years of Excellence", iconType: "education" },
    { number: "406", label: "Sanskar Kendras", iconType: "building" },
    { number: "9000+", label: "Dedicated Teachers", iconType: "people" },
    { number: "11", label: "Districts Covered", iconType: "location" },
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
            About Sanstha
          </h1>
          <p className="text-xs md:text-sm text-gray-100 max-w-2xl mx-auto">
            Shri Swami Vivekanand Shikshan Sanstha, Kolhapur — A legacy of education since 1954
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
          <span className="text-[#234E70] font-semibold">About Sanstha</span>
        </div>
      </div>

      {/* ===== Statistics Section ===== */}
      <section className="bg-gradient-to-br from-[#234E70] to-[#0097B2] py-8 md:py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 lg:gap-6">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-lg rounded-2xl p-3 md:p-4 lg:p-6 text-center transform hover:scale-105 transition-all duration-300 hover:bg-white/15 border border-white/20 shadow-xl"
              >
                <div className="text-white mb-2 md:mb-3 flex justify-center">
                  <StatIcon type={stat.iconType} />
                </div>
                <div className="text-xl md:text-2xl lg:text-3xl font-bold text-white mb-1">
                  {stat.number}
                </div>
                <div className="text-xs md:text-sm text-gray-200 font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Main Content Section ===== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10">
        
        {/* Sanstha Introduction Card */}
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden mb-8 hover:shadow-3xl transition-all duration-500">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
            
            {/* Image Section */}
            <div className="relative h-56 md:h-64 lg:h-full min-h-[350px] order-2 lg:order-1">
              <div className="absolute inset-0 bg-gradient-to-br from-[#0097B2]/20 to-[#234E70]/20 z-10"></div>
              <Image
                src="/app/sanstha.jpeg"
                alt="Shri Swami Vivekanand Shikshan Sanstha, Kolhapur"
                fill
                className="object-cover"
              />
              {/* Decorative corner elements */}
              <div className="absolute top-4 left-4 w-16 h-16 border-t-4 border-l-4 border-[#FFAE50] z-20"></div>
              <div className="absolute bottom-4 right-4 w-16 h-16 border-b-4 border-r-4 border-[#FFAE50] z-20"></div>
            </div>

            {/* Content Section */}
            <div className="p-4 md:p-6 lg:p-8 order-1 lg:order-2">
              <div className="inline-block mb-3">
                <span className="bg-gradient-to-r from-[#FFAE50] to-[#B6862C] text-white px-3 py-1.5 rounded-full text-xs md:text-sm font-bold uppercase tracking-wider shadow-lg">
                  Established 1954
                </span>
          </div>

              <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-[#234E70] mb-3 leading-tight">
                Shri Swami Vivekanand Shikshan Sanstha
            </h2>
              
              <p className="text-[#0097B2] font-semibold text-sm md:text-base mb-4 flex items-center gap-2">
                <svg className="w-5 h-5 md:w-6 md:h-6" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z"/>
                </svg>
                Founded by Shikshanmaharshi Dr. Bapuji Salunkhe
              </p>

              <div className="prose prose-sm md:prose-base max-w-none">
                <div className="space-y-3 text-gray-700 leading-relaxed">
                  <p className="text-sm md:text-base">
                    One of Maharashtra's leading educational institutions, imparting quality education for over{" "}
                    <span className="font-bold text-[#234E70]">seven decades</span> under the motto{" "}
                    <span className="italic text-[#0097B2] font-semibold">
                      "Education for Knowledge, Science and Culture."
                    </span>
                  </p>

                  <div className="bg-gradient-to-r from-[#F8FCDB] to-[#FFFBC4] p-3 md:p-4 rounded-xl border-l-4 border-[#B6862C] shadow-md">
                    <p className="text-sm text-gray-800 leading-relaxed">
                      <span className="font-bold text-[#234E70]">The Beginning:</span> The Sanstha began its journey in 1954 at a small temple of Lord Muralidhar at the sacred confluence of the Krishna and Koyana rivers — a place chosen for its spiritual significance.
                    </p>
                  </div>

                  <p className="text-sm md:text-base">
                    Today, the institution continues to uphold <span className="font-semibold text-[#0097B2]">Bapuji's ideals</span>, spreading education across rural and urban regions of Maharashtra, fostering cooperation, harmony, and social responsibility.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mission & Impact Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mb-8">
          
          {/* Mission Card */}
          <div className="bg-white rounded-2xl p-4 md:p-6 shadow-lg border-l-4 border-[#0097B2] hover:shadow-xl transition-all duration-300">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-10 h-10 md:w-12 md:h-12 bg-[#0097B2]/10 rounded-xl flex items-center justify-center text-[#0097B2]">
                <svg className="w-5 h-5 md:w-6 md:h-6" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M6 6V5a3 3 0 013-3h2a3 3 0 013 3v1h2a2 2 0 012 2v6a2 2 0 01-2 2H4a2 2 0 01-2-2V8a2 2 0 012-2h2zm3-1a1 1 0 011-1h2a1 1 0 011 1v1H9V5z" clipRule="evenodd"/>
                </svg>
              </div>
              <h3 className="text-lg md:text-xl font-bold text-[#234E70]">Our Mission</h3>
            </div>
            <p className="text-sm text-gray-700 leading-relaxed mb-3">
              Transforming lives through education and cultural enrichment, reaching students from diverse backgrounds across 11 districts of Maharashtra.
            </p>
            <div className="inline-flex items-center gap-2 bg-[#0097B2]/5 border border-[#0097B2]/20 px-4 py-2 rounded-lg">
              <svg className="w-5 h-5 text-[#0097B2]" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M4 4a2 2 0 012-2h8a2 2 0 012 2v12a1 1 0 110 2H2a1 1 0 01-1-1V6a1 1 0 011-1h1V4zm3 1h2v2H7V5zm2 4H7v2h2V9zm2-4h2v2h-2V5zm2 4h-2v2h2V9z" clipRule="evenodd"/>
              </svg>
              <span className="font-semibold text-sm md:text-base text-[#234E70]">406 Sanskar Kendras</span>
            </div>
          </div>

          {/* Impact Card */}
          <div className="bg-white rounded-2xl p-4 md:p-6 shadow-lg border-l-4 border-[#B6862C] hover:shadow-xl transition-all duration-300">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-10 h-10 md:w-12 md:h-12 bg-[#B6862C]/10 rounded-xl flex items-center justify-center text-[#B6862C]">
                <svg className="w-5 h-5 md:w-6 md:h-6" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z"/>
                </svg>
              </div>
              <h3 className="text-lg md:text-xl font-bold text-[#234E70]">Our Strength</h3>
            </div>
            <p className="text-sm text-gray-700 leading-relaxed mb-3">
              Powered by dedicated Gurudev Karyakartas who carry forward the sacred mission with unwavering commitment and passion.
            </p>
            <div className="inline-flex items-center gap-2 bg-[#B6862C]/5 border border-[#B6862C]/20 px-4 py-2 rounded-lg">
              <svg className="w-5 h-5 text-[#B6862C]" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z"/>
              </svg>
              <span className="font-semibold text-sm md:text-base text-[#234E70]">9000+ Dedicated Teachers</span>
            </div>
          </div>
        </div>

        {/* Annual Celebration Banner */}
        <div className="bg-gradient-to-r from-[#F8FCDB] to-[#FFFBC4] rounded-2xl p-4 md:p-6 border-l-4 border-[#B6862C] shadow-lg mb-8">
          <div className="flex flex-col md:flex-row items-center gap-4 text-center md:text-left">
            <div className="w-12 h-12 md:w-16 md:h-16 bg-[#B6862C]/10 rounded-xl flex items-center justify-center text-[#B6862C] flex-shrink-0">
              <svg className="w-6 h-6 md:w-8 md:h-8" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd"/>
              </svg>
            </div>
            <div className="flex-1">
              <h3 className="text-lg md:text-xl font-bold text-[#234E70] mb-1.5">
                Annual Celebration
              </h3>
              <p className="text-sm text-gray-700 leading-relaxed">
                Every year, <span className="font-bold text-[#234E70] bg-[#FFAE50]/20 px-3 py-1 rounded-lg">June 9th</span> marks a day of remembrance and gratitude — celebrating the birth anniversary of Bapuji, the visionary who reshaped Maharashtra's educational landscape.
              </p>
            </div>
          </div>
        </div>

        {/* Prayer Card Section */}
        <div className="text-center mb-6">
          <div className="flex items-center justify-center gap-2 mb-2">
            <div className="w-10 h-10 bg-[#0097B2]/10 rounded-xl flex items-center justify-center text-[#0097B2]">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd"/>
              </svg>
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-[#234E70]">
              Sanstha Prarthana
            </h3>
          </div>
          <p className="text-xs md:text-sm text-gray-600 max-w-2xl mx-auto">
            Our prayer embodies the spirit and values of our institution
          </p>
        </div>

        <div className="flex justify-center">
          <div className="relative w-full max-w-md lg:max-w-lg">
            {/* Prayer card container */}
            <div className="relative bg-white rounded-2xl shadow-xl overflow-hidden border-2 border-gray-200 hover:shadow-2xl transition-all duration-300">
              <div className="aspect-[2/3] relative">
              <Image
                  src="/app/Prarthana.jpeg"
                alt="Sanstha Prayer"
                fill
                  className="object-contain p-4 md:p-6"
              />
              </div>
              
              {/* Subtle top border accent */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#0097B2] via-[#FFAE50] to-[#B6862C]"></div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Footer ===== */}
      <Footer />
    </div>
  );
}
