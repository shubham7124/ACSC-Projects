"use client";

import { useState, useEffect } from 'react';
import Topbar from "@/components/Topbar";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function CollegeAddressPage() {
  const [contactData, setContactData] = useState(null);
  const [loading, setLoading] = useState(true);

  // Default contact data
  const defaultContactData = {
    collegeName: "Arts, Commerce and Science College",
    address: "Nagthane, Tal. & Dist. Satara - 415519",
    phone: "+91 2162-265077",
    email: "info@acscsatara.ac.in",
    website: "www.acscsatara.ac.in",
    officeHours: {
      weekdays: "Mon-Fri: 9:00 AM - 5:00 PM",
      saturday: "Sat: 9:00 AM - 1:00 PM",
      sunday: "Closed"
    },
    location: {
      latitude: 17.6868,
      longitude: 74.0000,
      googleMapsUrl: "https://maps.app.goo.gl/Po3ruRjLCGDMuvDL8"
    }
  };

  useEffect(() => {
    const fetchContactData = async () => {
      try {
        // TODO: Replace with actual backend API endpoint
        // const response = await fetch('/api/contact/college-address');
        // const data = await response.json();
        // setContactData(data);
        
        setContactData(defaultContactData);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching contact data:', error);
        setContactData(defaultContactData);
        setLoading(false);
      }
    };

    fetchContactData();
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
            <h1 className="text-xl sm:text-2xl md:text-3xl font-bold tracking-wide">COLLEGE ADDRESS</h1>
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
              {/* College Information Card */}
              <div className="bg-white rounded-lg border border-gray-200 shadow-lg p-6 sm:p-8">
                <div className="flex items-start mb-6">
                  <div className="bg-gradient-to-r from-[#0097B2] to-[#234E70] p-3 rounded-lg mr-4">
                    <svg className="w-6 h-6 sm:w-8 sm:h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <h2 className="text-2xl sm:text-3xl font-bold text-[#234E70] mb-2">
                      {contactData.collegeName}
                    </h2>
                    <p className="text-lg text-gray-700 mb-4">{contactData.address}</p>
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
                      <a href={`tel:${contactData.phone}`} className="text-lg font-medium text-[#234E70] hover:text-[#0097B2] transition-colors">
                        {contactData.phone}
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
                      <a href={`mailto:${contactData.email}`} className="text-lg font-medium text-[#234E70] hover:text-[#0097B2] transition-colors break-all">
                        {contactData.email}
                      </a>
                    </div>
                  </div>

                  {/* Website */}
                  <div className="flex items-start space-x-4">
                    <div className="bg-[#FFAE50]/10 p-3 rounded-lg">
                      <svg className="w-5 h-5 sm:w-6 sm:h-6 text-[#0097B2]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-gray-500 uppercase mb-1">Website</h3>
                      <a href={`https://${contactData.website}`} target="_blank" rel="noopener noreferrer" className="text-lg font-medium text-[#234E70] hover:text-[#0097B2] transition-colors">
                        {contactData.website}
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
                      <p className="text-lg font-medium text-[#234E70]">{contactData.officeHours.weekdays}</p>
                      <p className="text-sm text-gray-600">{contactData.officeHours.saturday}</p>
                      <p className="text-sm text-gray-600">{contactData.officeHours.sunday}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Map Section */}
              <div className="bg-white rounded-lg border border-gray-200 shadow-lg p-6 sm:p-8">
                <h2 className="text-2xl font-bold text-[#234E70] mb-4 flex items-center">
                  <svg className="w-6 h-6 mr-2 text-[#0097B2]" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd"/>
                  </svg>
                  Location Map
                </h2>
                <p className="text-gray-700 mb-4">Find us on the map and get directions to our campus</p>
                <div className="w-full overflow-hidden rounded-lg border border-gray-200 mb-4">
                  <iframe
                    title="College Location Map"
                    src={`https://www.google.com/maps?q=${contactData.address}&output=embed`}
                    className="w-full h-64 sm:h-80 md:h-96"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
                <div className="flex flex-wrap gap-3">
                  <a
                    href={contactData.location.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-[#0097B2] to-[#234E70] hover:from-[#007A9B] hover:to-[#1a3d56] text-white font-semibold rounded-lg transition-all duration-300 shadow-md hover:shadow-lg"
                  >
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                    </svg>
                    Get Directions
                  </a>
                  <a
                    href={contactData.location.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center px-6 py-3 bg-white border-2 border-[#0097B2] text-[#0097B2] hover:bg-[#0097B2] hover:text-white font-semibold rounded-lg transition-all duration-300"
                  >
                    Open in Google Maps
                  </a>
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

