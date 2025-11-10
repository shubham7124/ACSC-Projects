"use client";

import { useState } from "react";
import Topbar from "@/components/Topbar";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function ContactUsPage() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [selected, setSelected] = useState(null);

  const navItems = [
    { id: "college-address", name: "College Address", href: "/CONTACT-US/College Address" },
    { id: "principal-address", name: "Principal Address", href: "/CONTACT-US/Principal Address" },
    { id: "hods", name: "HoDs", href: "/CONTACT-US/HoDs" },
    { id: "teaching-staff", name: "Teaching Staff", href: "/CONTACT-US/Teaching Staff" },
    { id: "non-teaching-staff", name: "Non-teaching Staff", href: "/CONTACT-US/Non-teaching-Staff" },
  ];

  const renderContent = () => {
    return (
      <div className="animate-fadeIn">
        <h2 className="text-lg sm:text-xl font-semibold text-[#234E70] mb-2">Welcome to Contact Us</h2>
        <p className="text-sm sm:text-base text-gray-700 mb-4">
          Please select a section from the sidebar to view contact information for College Address, Principal, HoDs, Teaching Staff, or Non-teaching Staff.
        </p>
        <div className="mt-6 p-4 bg-gradient-to-r from-[#E6F3FF] to-[#F0F7FF] rounded-lg border border-[#0097B2]/20">
          <h3 className="text-base font-semibold text-[#234E70] mb-2">Quick Contact</h3>
          <div className="space-y-2 text-sm text-gray-700">
            <p><strong>Phone:</strong> +91 2162-265077</p>
            <p><strong>Email:</strong> info@acscsatara.ac.in</p>
            <p><strong>Address:</strong> Arts, Commerce and Science College, Nagthane, Tal. & Dist. Satara - 415519</p>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      {/* Global Header */}
      <Topbar />
      <Header />
      <Navbar />

      {/* Title bar - keep consistent with theme, centered */}
      <div className="relative text-white py-6 sm:py-8 shadow">
        <div className="absolute inset-0 bg-gradient-to-r from-[#234E70] to-[#0097B2] opacity-80 pointer-events-none"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          <div className="flex items-center">
            {/* Left spacer for symmetry on mobile */}
            <div className="md:hidden w-8"></div>
            <h1 className="flex-1 text-center text-xl sm:text-2xl md:text-3xl font-bold tracking-wide">CONTACT US</h1>
            <button
              onClick={() => setIsSidebarOpen((open) => !open)}
              className="md:hidden inline-flex items-center px-3 py-2 rounded-md bg-white/10 hover:bg-white/20 text-white focus:outline-none focus:ring-2 focus:ring-[#FFAE50]"
              aria-label="Toggle sidebar"
              aria-expanded={isSidebarOpen}
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M3 6h18M3 12h18M3 18h18" />
              </svg>
            </button>
          </div>
          {/* Back to Home Quick Navigation */}
          <div className="mt-3 flex justify-center">
            <a
              href="/#quick-navigation"
              className="inline-flex items-center gap-2 px-3 py-2 rounded-md bg-white/15 hover:bg-white/25 text-white text-xs sm:text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#FFAE50]"
              aria-label="Back to Home Quick Navigation"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M10 19l-7-7 7-7v4h8v6h-8v4z" />
              </svg>
              <span>Back to Quick Navigation</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main grid with Sidebar and Content */}
      <main className="flex-grow">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-6 sm:py-8 md:py-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Sidebar */}
          <aside
            className={`md:col-span-3 bg-white rounded-lg shadow border border-gray-200 overflow-hidden ${
              isSidebarOpen ? "block" : "hidden"
            } md:block`}
          >
            <nav className="divide-y divide-gray-100">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  className="w-full flex items-center justify-between px-4 py-3 text-sm font-medium text-left transition-colors text-gray-700 hover:text-[#0097B2] hover:bg-gray-50"
                >
                  <span>{item.name}</span>
                  <span className="inline-flex items-center justify-center w-2 h-2 rounded-full bg-[#B6862C] opacity-60"></span>
                </a>
              ))}
            </nav>
          </aside>

          {/* Right Content Area */}
          <section className="md:col-span-9">
            <div className="bg-white rounded-lg border border-gray-200 shadow p-4 sm:p-6 animate-slideIn">
              {renderContent()}
            </div>
          </section>
          </div>
        </div>
      </main>

      {/* Global Footer */}
      <Footer />
    </div>
  );
}

