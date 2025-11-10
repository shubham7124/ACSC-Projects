"use client";

import { useState, useEffect } from 'react';
import Topbar from "@/components/Topbar";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function TeachingStaffPage() {
  const [teachingStaffData, setTeachingStaffData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedDepartment, setSelectedDepartment] = useState('All');

  // Default teaching staff data
  const defaultTeachingStaffData = [
    {
      id: 1,
      name: "Dr. Example Teacher",
      designation: "Professor",
      department: "Arts",
      email: "teacher1@acscsatara.ac.in",
      phone: "+91 2162-265077",
      qualification: "Ph.D."
    },
    {
      id: 2,
      name: "Prof. Example Teacher",
      designation: "Associate Professor",
      department: "Commerce",
      email: "teacher2@acscsatara.ac.in",
      phone: "+91 2162-265077",
      qualification: "M.Com, M.Phil"
    },
    {
      id: 3,
      name: "Dr. Example Teacher",
      designation: "Assistant Professor",
      department: "Science",
      email: "teacher3@acscsatara.ac.in",
      phone: "+91 2162-265077",
      qualification: "Ph.D."
    },
    {
      id: 4,
      name: "Prof. Example Teacher",
      designation: "Professor",
      department: "Arts",
      email: "teacher4@acscsatara.ac.in",
      phone: "+91 2162-265077",
      qualification: "M.A, Ph.D."
    },
    {
      id: 5,
      name: "Dr. Example Teacher",
      designation: "Associate Professor",
      department: "Commerce",
      email: "teacher5@acscsatara.ac.in",
      phone: "+91 2162-265077",
      qualification: "Ph.D. in Commerce"
    },
    {
      id: 6,
      name: "Prof. Example Teacher",
      designation: "Assistant Professor",
      department: "Science",
      email: "teacher6@acscsatara.ac.in",
      phone: "+91 2162-265077",
      qualification: "M.Sc, Ph.D."
    }
  ];

  useEffect(() => {
    const fetchTeachingStaffData = async () => {
      try {
        // TODO: Replace with actual backend API endpoint
        // const response = await fetch('/api/contact/teaching-staff');
        // const data = await response.json();
        // setTeachingStaffData(data);
        
        setTeachingStaffData(defaultTeachingStaffData);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching teaching staff data:', error);
        setTeachingStaffData(defaultTeachingStaffData);
        setLoading(false);
      }
    };

    fetchTeachingStaffData();
  }, []);

  const departments = ['All', 'Arts', 'Commerce', 'Science'];
  const filteredStaff = selectedDepartment === 'All' 
    ? teachingStaffData 
    : teachingStaffData.filter(staff => staff.department === selectedDepartment);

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
            <h1 className="text-xl sm:text-2xl md:text-3xl font-bold tracking-wide">TEACHING STAFF</h1>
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
              Contact information for all teaching staff members. Filter by department to find specific faculty.
            </p>
          </div>

          {/* Department Filter */}
          <div className="mb-6 flex flex-wrap gap-3 justify-center">
            {departments.map((dept) => (
              <button
                key={dept}
                onClick={() => setSelectedDepartment(dept)}
                className={`px-4 py-2 rounded-lg font-semibold transition-all duration-300 ${
                  selectedDepartment === dept
                    ? 'bg-gradient-to-r from-[#0097B2] to-[#234E70] text-white shadow-lg'
                    : 'bg-white text-[#234E70] border-2 border-[#0097B2] hover:bg-[#0097B2]/10'
                }`}
              >
                {dept}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="flex justify-center items-center py-20">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#0097B2]"></div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredStaff.map((staff) => (
                <div
                  key={staff.id}
                  className="bg-white rounded-lg border border-gray-200 shadow-lg p-6 hover:shadow-xl transition-shadow duration-300"
                >
                  <div className="mb-4">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <h3 className="text-lg font-bold text-[#234E70] mb-1">{staff.name}</h3>
                        <p className="text-sm text-[#0097B2] font-semibold mb-1">{staff.designation}</p>
                        <p className="text-xs text-gray-600 mb-2">{staff.qualification}</p>
                      </div>
                      <span className="px-2 py-1 text-xs font-semibold bg-[#FFAE50]/20 text-[#234E70] rounded">
                        {staff.department}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-2 mt-4 pt-4 border-t border-gray-200">
                    {/* Email */}
                    <div className="flex items-center space-x-2">
                      <svg className="w-4 h-4 text-[#0097B2] flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"/>
                        <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"/>
                      </svg>
                      <a href={`mailto:${staff.email}`} className="text-xs text-[#234E70] hover:text-[#0097B2] transition-colors break-all">
                        {staff.email}
                      </a>
                    </div>

                    {/* Phone */}
                    <div className="flex items-center space-x-2">
                      <svg className="w-4 h-4 text-[#0097B2] flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"/>
                      </svg>
                      <a href={`tel:${staff.phone}`} className="text-xs text-[#234E70] hover:text-[#0097B2] transition-colors">
                        {staff.phone}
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
                  Teaching staff contact information will be updated regularly. For the most current information, 
                  please contact the respective department office. Staff data will be fetched from the backend API when available.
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

