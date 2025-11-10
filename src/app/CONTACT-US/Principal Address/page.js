"use client";

import { useState, useEffect } from 'react';
import Topbar from "@/components/Topbar";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function PrincipalAddressPage() {
  const [principalData, setPrincipalData] = useState(null);
  const [loading, setLoading] = useState(true);

  // Default principal data
  const defaultPrincipalData = {
    name: "Captain Dr. Mahesh Gaikwad",
    designation: "In Charge Principal",
    email: "principal@acscsatara.ac.in",
    phone: "+91 2162-265077",
    office: "Principal's Office",
    officeHours: "Mon-Fri: 10:00 AM - 4:00 PM",
    address: "Arts, Commerce and Science College, Nagthane, Tal. & Dist. Satara - 415519"
  };

  useEffect(() => {
    const fetchPrincipalData = async () => {
      try {
        // TODO: Replace with actual backend API endpoint
        // const response = await fetch('/api/contact/principal');
        // const data = await response.json();
        // setPrincipalData(data);
        
        setPrincipalData(defaultPrincipalData);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching principal data:', error);
        setPrincipalData(defaultPrincipalData);
        setLoading(false);
      }
    };

    fetchPrincipalData();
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
            <h1 className="text-xl sm:text-2xl md:text-3xl font-bold tracking-wide">PRINCIPAL ADDRESS</h1>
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
          {loading ? (
            <div className="flex justify-center items-center py-20">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#0097B2]"></div>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Principal Information Card */}
              <div className="bg-white rounded-lg border border-gray-200 shadow-lg p-6 sm:p-8">
                <div className="flex flex-col md:flex-row items-start md:items-center mb-6">
                  <div className="bg-gradient-to-r from-[#0097B2] to-[#234E70] p-4 rounded-lg mr-4 mb-4 md:mb-0">
                    <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <h2 className="text-2xl sm:text-3xl font-bold text-[#234E70] mb-2">
                      {principalData.name}
                    </h2>
                    <p className="text-xl text-[#0097B2] font-semibold mb-2">{principalData.designation}</p>
                    <p className="text-gray-600">{principalData.office}</p>
                  </div>
                </div>

                {/* Contact Details */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                  {/* Phone */}
                  <div className="flex items-start space-x-4">
                    <div className="bg-[#FFAE50]/10 p-3 rounded-lg">
                      <svg className="w-5 h-5 sm:w-6 sm:h-6 text-[#0097B2]" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"/>
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-gray-500 uppercase mb-1">Phone</h3>
                      <a href={`tel:${principalData.phone}`} className="text-lg font-medium text-[#234E70] hover:text-[#0097B2] transition-colors">
                        {principalData.phone}
                      </a>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex items-start space-x-4">
                    <div className="bg-[#FFAE50]/10 p-3 rounded-lg">
                      <svg className="w-5 h-5 sm:w-6 sm:h-6 text-[#0097B2]" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"/>
                        <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"/>
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-gray-500 uppercase mb-1">Email</h3>
                      <a href={`mailto:${principalData.email}`} className="text-lg font-medium text-[#234E70] hover:text-[#0097B2] transition-colors break-all">
                        {principalData.email}
                      </a>
                    </div>
                  </div>

                  {/* Office Hours */}
                  <div className="flex items-start space-x-4">
                    <div className="bg-[#FFAE50]/10 p-3 rounded-lg">
                      <svg className="w-5 h-5 sm:w-6 sm:h-6 text-[#0097B2]" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd"/>
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-gray-500 uppercase mb-1">Office Hours</h3>
                      <p className="text-lg font-medium text-[#234E70]">{principalData.officeHours}</p>
                    </div>
                  </div>

                  {/* Address */}
                  <div className="flex items-start space-x-4">
                    <div className="bg-[#FFAE50]/10 p-3 rounded-lg">
                      <svg className="w-5 h-5 sm:w-6 sm:h-6 text-[#0097B2]" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd"/>
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-gray-500 uppercase mb-1">Address</h3>
                      <p className="text-lg font-medium text-[#234E70]">{principalData.address}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Note Section */}
              <div className="bg-gradient-to-r from-[#E6F3FF] to-[#F0F7FF] rounded-lg border border-[#0097B2]/20 p-6">
                <div className="flex items-start">
                  <svg className="w-6 h-6 text-[#0097B2] mr-3 flex-shrink-0 mt-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd"/>
                  </svg>
                  <div>
                    <h3 className="text-lg font-bold text-[#234E70] mb-2">Note</h3>
                    <p className="text-sm sm:text-base text-gray-700">
                      For appointments with the Principal, please contact the office in advance. 
                      For urgent matters, you can reach out via email or phone during office hours.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Global Footer */}
      <Footer />
    </div>
  );
}

