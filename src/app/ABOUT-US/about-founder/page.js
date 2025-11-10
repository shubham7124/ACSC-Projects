"use client";

import Image from "next/image";
import Topbar from "@/components/Topbar";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function AboutFounder() {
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
            About Founder
          </h1>
          <p className="text-xs md:text-sm text-gray-100 max-w-2xl mx-auto">
            Learn about the visionary who laid the foundation of our institution's legacy.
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
          <span className="text-[#234E70] font-semibold">About Founder</span>
        </div>
      </div>

      {/* ===== Founder Section ===== */}
      <section className="container mx-auto px-6 py-8 md:py-10">
        <div className="bg-white shadow-md rounded-2xl p-4 md:p-6 lg:p-8 flex flex-col md:flex-row items-center gap-6 md:gap-8 transition-all duration-500 hover:shadow-lg">
          {/* Founder Image */}
          <div className="w-full md:w-1/3 flex justify-center">
            <div className="relative group">
              {/* Glowing background effect */}
              <div className="absolute -inset-3 bg-gradient-to-r from-[#FFAE50] via-[#0097B2] to-[#234E70] rounded-2xl blur-xl opacity-20 group-hover:opacity-30 transition-all duration-500"></div>
              
              {/* Image container with elegant frame */}
              <div className="relative overflow-hidden rounded-2xl shadow-2xl transform transition-all duration-500 group-hover:scale-105 group-hover:shadow-[0_20px_60px_rgba(0,151,178,0.3)]">
                {/* Golden accent border */}
                <div className="absolute inset-0 border-3 border-[#FFAE50] rounded-2xl z-10 opacity-70"></div>
                
                {/* Corner decorations */}
                <div className="absolute top-0 left-0 w-12 h-12 border-t-3 border-l-3 border-[#B6862C] rounded-tl-2xl z-10"></div>
                <div className="absolute top-0 right-0 w-12 h-12 border-t-3 border-r-3 border-[#B6862C] rounded-tr-2xl z-10"></div>
                <div className="absolute bottom-0 left-0 w-12 h-12 border-b-3 border-l-3 border-[#B6862C] rounded-bl-2xl z-10"></div>
                <div className="absolute bottom-0 right-0 w-12 h-12 border-b-3 border-r-3 border-[#B6862C] rounded-br-2xl z-10"></div>
                
                {/* Gradient overlay for premium look */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#234E70]/20 via-transparent to-transparent z-10"></div>
                
                {/* Main Image */}
                <div className="relative w-56 h-72 md:w-64 md:h-80">
                  <Image
                    src="/app/bapuji.jpg" // 🖼️ place your founder image here
                    alt="Shikshanmaharshi Dr. Bapuji Salunkhe"
                    fill
                    className="object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Founder Info */}
          <div className="w-full md:w-2/3 text-center md:text-left">
            <h2 className="text-lg md:text-xl font-bold text-gray-900 mb-2">
              Shikshanmaharshi Dr. Bapuji Salunkhe
            </h2>
            <h3 className="text-sm md:text-base text-[#0097B2] font-semibold mb-4">
              Founder of Shri Swami Vivekanand Shikshan Sanstha, Kolhapur
            </h3>

            <div className="space-y-3 text-gray-700 leading-relaxed text-sm md:text-base">
              <p>
                Dr. Bapuji Salunkhe alias Govindrao Dnyanojirao Salunkhe, the great visionary
                educationist, founded Shri Swami Vivekanand Shikshan Sanstha, Kolhapur in 1954 to
                cater to the educational needs of students from 11 districts of Maharashtra.
              </p>
              <p>
                Today, the Sanstha operates through over 330 educational and cultural centers
                including 170 high schools, 8 training colleges, 18 arts, commerce and science
                colleges, 66 junior colleges, 3 B.Ed. colleges, and other institutions. These centers
                are located in rural and hilly regions of Maharashtra, reaching students from diverse
                backgrounds.
              </p>
              <p>
                Dr. Salunkhe’s dedication to uplifting the poor and downtrodden earned him the title
                <span className="text-[#234E70] font-medium">
                  {" "}“Shikshanmaharshi”{" "}
                </span>
                and the prestigious D.Litt degree from Shivaji University, Kolhapur, for his
                pioneering contributions to education.
              </p>
              <p>
                His philosophy follows the path of
                <span className="text-[#0097B2] font-semibold">
                  {" "}Saint Shri Swami Vivekananda
                </span>,
                emphasizing truth, character, and selfless service — principles that continue to
                inspire generations of learners.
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
