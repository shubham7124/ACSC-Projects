"use client";

import Topbar from "@/components/Topbar";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function RTIPage() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Topbar />
      <Header />
      <Navbar />

      <div className="relative text-white py-6 sm:py-8 shadow">
        <div className="absolute inset-0 bg-gradient-to-r from-[#234E70] to-[#0097B2] opacity-80 pointer-events-none"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          <h1 className="text-center text-xl sm:text-2xl md:text-3xl font-bold tracking-wide">RIGHT TO INFORMATION</h1>
        </div>
      </div>

      <main className="flex-grow">
        <div className="max-w-4xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-6 sm:py-8 md:py-10">
          <div className="bg-white rounded-lg border border-gray-200 shadow p-4 sm:p-6">
            <h2 className="text-lg sm:text-xl font-semibold text-[#234E70] mb-2">Right to Information</h2>
            <p className="text-sm sm:text-base text-gray-700">
              Information related to RTI Act, procedures, and designated officers will be provided here.
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}


