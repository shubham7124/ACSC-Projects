"use client";

import { useState, useEffect } from 'react';
import Topbar from "@/components/Topbar";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function HoDsPage() {
  const [hodsData, setHodsData] = useState([]);
  const [loading, setLoading] = useState(true);

  // Default HoDs data
  const defaultHodsData = [
    {
      id: 1,
      name: "Dr. Example Name",
      department: "Arts",
      email: "hod.arts@acscsatara.ac.in",
      phone: "+91 2162-265077",
      qualification: "Ph.D. in Arts"
    },
    {
      id: 2,
      name: "Dr. Example Name",
      department: "Commerce",
      email: "hod.commerce@acscsatara.ac.in",
      phone: "+91 2162-265077",
      qualification: "Ph.D. in Commerce"
    },
    {
      id: 3,
      name: "Dr. Example Name",
      department: "Science",
      email: "hod.science@acscsatara.ac.in",
      phone: "+91 2162-265077",
      qualification: "Ph.D. in Science"
    }
  ];

  useEffect(() => {
    const fetchHodsData = async () => {
      try {
        // TODO: Replace with actual backend API endpoint
        // const response = await fetch('/api/contact/hods');
        // const data = await response.json();
        // setHodsData(data);
        
        setHodsData(defaultHodsData);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching HoDs data:', error);
        setHodsData(defaultHodsData);
        setLoading(false);
      }
    };

    fetchHodsData();
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      {/* Global Header */}
      <Topbar />
      <Header />
      <Navbar />

      {/* Title bar */}
      <div className="relative text-white py-6 sm:py-8 shadow">
        <div className="absolute inset-0 bg-gradient-to-r from-[#234E70] to-[#0097B2] opacity-80 pointer-events-none"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          <div className="flex items-center justify-center">
            <h1 className="text-xl sm:text-2xl md:text-3xl font-bold tracking-wide">HEADS OF DEPARTMENTS (HODs)</h1>
          </div>
          {/* Back to Contact Us Navigation */}
          <div className="mt-3 flex justify-center">
            <a
              href="/CONTACT-US"
              className="inline-flex items-center gap-2 px-3 py-2 rounded-md bg-white/15 hover:bg-white/25 text-white text-xs sm:text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#FFAE50]"
              aria-label="Back to Contact Us"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M10 19l-7-7 7-7v4h8v6h-8v4z" />
              </svg>
              <span>Back to Contact Us</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-grow bg-gradient-to-br from-[#E6F3FF] via-[#F0F7FF] to-[#E6F3FF]">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-6 sm:py-8 md:py-10">
          {/* Info Banner */}
          <div className="bg-white rounded-lg border border-[#234E70] shadow-lg p-4 sm:p-6 mb-6 sm:mb-8">
            <p className="text-sm sm:text-base text-gray-700 text-center">
              Contact information for Heads of Departments (HoDs) of Arts, Commerce, and Science streams.
            </p>
          </div>

          {loading ? (
            <div className="flex justify-center items-center py-20">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#0097B2]"></div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {hodsData.map((hod) => (
                <div
                  key={hod.id}
                  className="bg-white rounded-lg border border-gray-200 shadow-lg p-6 hover:shadow-xl transition-shadow duration-300"
                >
                  <div className="flex items-start mb-4">
                    <div className="bg-gradient-to-r from-[#0097B2] to-[#234E70] p-3 rounded-lg mr-4">
                      <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-[#234E70] mb-1">{hod.name}</h3>
                      <p className="text-lg text-[#0097B2] font-semibold mb-1">{hod.department} Department</p>
                      <p className="text-sm text-gray-600">{hod.qualification}</p>
                    </div>
                  </div>

                  <div className="space-y-3 mt-4 pt-4 border-t border-gray-200">
                    {/* Email */}
                    <div className="flex items-center space-x-3">
                      <svg className="w-5 h-5 text-[#0097B2] flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"/>
                        <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"/>
                      </svg>
                      <a href={`mailto:${hod.email}`} className="text-sm text-[#234E70] hover:text-[#0097B2] transition-colors break-all">
                        {hod.email}
                      </a>
                    </div>

                    {/* Phone */}
                    <div className="flex items-center space-x-3">
                      <svg className="w-5 h-5 text-[#0097B2] flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"/>
                      </svg>
                      <a href={`tel:${hod.phone}`} className="text-sm text-[#234E70] hover:text-[#0097B2] transition-colors">
                        {hod.phone}
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Note Section */}
          <div className="mt-8 bg-gradient-to-r from-[#E6F3FF] to-[#F0F7FF] rounded-lg border border-[#0097B2]/20 p-6">
            <div className="flex items-start">
              <svg className="w-6 h-6 text-[#0097B2] mr-3 flex-shrink-0 mt-1" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd"/>
              </svg>
              <div>
                <h3 className="text-lg font-bold text-[#234E70] mb-2">Note</h3>
                <p className="text-sm sm:text-base text-gray-700">
                  For department-specific inquiries, please contact the respective Head of Department. 
                  Contact information will be updated as it becomes available from the backend.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Global Footer */}
      <Footer />
    </div>
  );
}

