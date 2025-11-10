"use client";

import { useState } from 'react';

export default function ProfileCards({ profiles = [] }) {
  const [imageErrors, setImageErrors] = useState({});
  // Default profiles if none provided from backend
  const defaultProfiles = [
    {
      id: 1,
      name: "Principal Abhaykumar Salunkhe",
      title: "Chairman Honourable",
      photo: "/chairman.jpg",
    },
    {
      id: 2,
      name: "Principal Sau Shubhangi Gawade",
      title: "Secretary Honourable",
      photo: "/secretary.jpg",
    },
    {
      id: 3,
      name: "Captain Dr. Mahesh Gaikwad",
      title: "In Charge Principal",
      photo: "/principal.jpg",
    },
  ];

  const displayProfiles = profiles.length > 0 ? profiles : defaultProfiles;

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#234E70] to-[#0097B2] text-white px-4 py-3 flex-shrink-0">
        <div className="flex items-center space-x-2.5">
          <svg className="w-5 h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3z" />
          </svg>
          <h3 className="text-sm font-bold tracking-wide">KEY PERSONNEL</h3>
        </div>
      </div>

      {/* Profile Cards Grid */}
      <div className="p-2 sm:p-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-3">
          {displayProfiles.map((profile) => (
            <div
              key={profile.id}
              className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-all duration-300 flex flex-col h-full"
            >
              {/* Image Container Wrapper */}
              <div className="relative w-full bg-gray-50 flex items-center justify-center p-2 sm:p-2.5 flex-shrink-0">
                {/* Square Container for Image */}
                <div className="relative w-full max-w-[120px] sm:max-w-[140px] md:max-w-[160px] aspect-square bg-white rounded-lg shadow-md overflow-hidden border border-gray-200">
                  {profile.photo && !imageErrors[profile.id] ? (
                      <img
                        src={profile.photo}
                        alt={profile.name}
                      className="w-full h-full object-cover"
                      style={{ objectPosition: 'center top' }}
                      onError={() => setImageErrors(prev => ({ ...prev, [profile.id]: true }))}
                      loading="lazy"
                      />
                ) : (
                    <div className="w-full h-full bg-gradient-to-br from-[#0097B2] to-[#007A9B] flex items-center justify-center">
                    <svg
                        className="w-8 h-8 sm:w-10 sm:h-10 text-white"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                )}
                </div>
              </div>

              {/* Content */}
              <div className="p-2 sm:p-2.5 flex flex-col flex-1 justify-between">
                <div className="text-center">
                  <h4 className="text-[11px] sm:text-xs font-bold text-gray-900 mb-1 line-clamp-2">
                    {profile.name}
                  </h4>
                  <p className="text-[9px] sm:text-[10px] text-[#0097B2] font-semibold mb-1.5">
                    {profile.title}
                  </p>
                </div>

                  {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-1.5">
                  <button className="flex-1 bg-[#0097B2] hover:bg-[#007A9B] text-white px-2 py-1 rounded-lg text-[9px] sm:text-[10px] font-medium transition-colors duration-200 flex items-center justify-center space-x-1">
                      <svg
                      className="w-2.5 h-2.5"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                        <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                      </svg>
                      <span>Contact</span>
                    </button>
                  <button className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 px-2 py-1 rounded-lg text-[9px] sm:text-[10px] font-medium transition-colors duration-200 flex items-center justify-center space-x-1">
                      <svg
                      className="w-2.5 h-2.5"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                          clipRule="evenodd"
                        />
                      </svg>
                      <span>Profile</span>
                    </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
