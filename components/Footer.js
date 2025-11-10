"use client";

import { useState } from 'react';
import VisitorCounter from './VisitorCounter';

export default function Footer() {
  const [currentYear] = useState(new Date().getFullYear());

  // Quick Links Data - From Left Sidebar Navigation
  const quickLinks = [
    { name: "Academics", href: "/Academics" },
    { name: "Facilities", href: "/facilities" },
    { name: "Courses", href: "/courses" },
    { name: "Activities", href: "/activities" },
    { name: "Students' Corner", href: "/students" },
    { name: "College Publication", href: "/publications" },
    { name: "Distance Learning", href: "/distance-learning" },
    { name: "Admission", href: "/admission" },
    { name: "Alumni", href: "/alumni" },
    { name: "Code of Conduct", href: "/code-of-conduct" },
    { name: "Collaboration", href: "/collaboration" },
    { name: "Academic Calendar", href: "/calendar" },
    { name: "Audit & Certification", href: "/audit-certification" },
    { name: "RTI", href: "/rti" },
    { name: "Gallery", href: "/gallery" }
  ];

  // Important Links Data - From About Us Dropdown
  const importantLinks = [
    { name: "About Founder", href: "/ABOUT-US/about-founder", external: false },
    { name: "About Sanstha", href: "/ABOUT-US/about-sanstha", external: false },
    { name: "About Management", href: "/ABOUT-US/about-management", external: false },
    { name: "College at a Glance", href: "/ABOUT-US/College-at-a-Glance", external: false },
    { name: "Vision & Mission", href: "/ABOUT-US/vision-mission", external: false },
    { name: "Past Principals", href: "/ABOUT-US/past-principals", external: false }
  ];

  // Social Media Links - Removed Pinterest and WhatsApp
  const socialLinks = [
    { name: "Facebook", href: "#", icon: "facebook", color: "hover:text-blue-400" },
    { name: "Twitter", href: "#", icon: "twitter", color: "hover:text-blue-300" },
    { name: "Instagram", href: "#", icon: "instagram", color: "hover:text-pink-400" },
    { name: "YouTube", href: "#", icon: "youtube", color: "hover:text-red-400" },
    { name: "LinkedIn", href: "#", icon: "linkedin", color: "hover:text-blue-500" }
  ];

  // Contact Information
  const contactInfo = {
    address: "Arts, Commerce and Science College, Nagthane, Tal. & Dist. Satara - 415519",
    phone: "+91 2162-265077",
    email: "info@acscsatara.ac.in",
    website: "www.acscsatara.ac.in",
    timing: "Mon-Fri: 9:00 AM - 5:00 PM"
  };

  // Split quick links into two columns
  const quickLinksColumn1 = quickLinks.slice(0, Math.ceil(quickLinks.length / 2));
  const quickLinksColumn2 = quickLinks.slice(Math.ceil(quickLinks.length / 2));

    return (
    <footer className="bg-gradient-to-br from-[#234E70] to-[#0097B2] text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white to-transparent transform -skew-x-12"></div>
      </div>
      
      <div className="relative z-10">
        {/* Main Footer Content */}
        <div className="max-w-7xl mx-auto px-2 sm:px-3 md:px-4 lg:px-6 xl:px-8 2xl:px-12 py-6 sm:py-8 md:py-10 lg:py-12 xl:py-14 2xl:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 sm:gap-8 md:gap-10 lg:gap-12 xl:gap-16">
            
            {/* College Information */}
            <div className="lg:col-span-1">
              <div className="mb-6">
                {/* College Logo/Name */}
                <div className="mb-6">
                  <h3 className="text-xl sm:text-2xl font-bold text-[#FFAE50] mb-2">
                    ACSC Satara
                  </h3>
                  <p className="text-sm sm:text-base text-white leading-relaxed">
                    Arts, Commerce and Science College
                  </p>
                  <p className="text-xs sm:text-sm text-white opacity-90 mt-1">
                    NAAC Grade 'A+' • Est. 2000
                  </p>
                </div>

                {/* Office Hours Section - Replaced Statistics */}
                <div className="mb-6 p-4 bg-gradient-to-r from-[#FFAE50]/20 to-[#B6862C]/20 rounded-lg backdrop-blur-sm border border-[#FFAE50]/30">
                  <h5 className="text-sm sm:text-base font-semibold text-[#FFAE50] mb-2 flex items-center">
                    <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd"/>
                    </svg>
                    Office Hours
                  </h5>
                  <p className="text-xs sm:text-sm text-white font-medium">{contactInfo.timing}</p>
                  <p className="text-xs sm:text-sm text-white/90 mt-1">Sat: 9:00 AM - 1:00 PM</p>
                </div>

                {/* Contact Info */}
                <div className="space-y-3 sm:space-y-4">
                  <div className="flex items-start space-x-3">
                    <svg className="w-4 h-4 sm:w-5 sm:h-5 text-[#FFAE50] mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd"/>
                    </svg>
                    <p className="text-xs sm:text-sm text-white leading-relaxed">{contactInfo.address}</p>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <svg className="w-4 h-4 sm:w-5 sm:h-5 text-[#FFAE50] flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"/>
                    </svg>
                    <a href={`tel:${contactInfo.phone}`} className="text-xs sm:text-sm text-white hover:text-[#FFAE50] transition-colors">
                      {contactInfo.phone}
                    </a>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <svg className="w-4 h-4 sm:w-5 sm:h-5 text-[#FFAE50] flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"/>
                      <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"/>
                    </svg>
                    <a href={`mailto:${contactInfo.email}`} className="text-xs sm:text-sm text-white hover:text-[#FFAE50] transition-colors break-all">
                      {contactInfo.email}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Links - Two Columns */}
            <div className="lg:col-span-2">
              <h4 className="text-base sm:text-lg font-bold text-[#FFAE50] mb-4 sm:mb-6 relative">
                Quick Navigation
                <div className="absolute -bottom-1 sm:-bottom-2 left-0 w-8 sm:w-12 h-0.5 bg-[#FFAE50]"></div>
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
                {/* Column 1 */}
                <div className="space-y-2 sm:space-y-3">
                  {quickLinksColumn1.map((link, index) => (
                    <a 
                      key={index}
                      href={link.href}
                      className="block text-xs sm:text-sm text-white hover:text-[#FFAE50] transition-all duration-300 hover:translate-x-1 flex items-center space-x-2"
                    >
                      <svg className="w-3 h-3 text-[#FFAE50] flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd"/>
                      </svg>
                      <span>{link.name}</span>
                    </a>
                  ))}
                </div>
                
                {/* Column 2 */}
                <div className="space-y-2 sm:space-y-3">
                  {quickLinksColumn2.map((link, index) => (
                    <a 
                      key={index}
                      href={link.href}
                      className="block text-xs sm:text-sm text-white hover:text-[#FFAE50] transition-all duration-300 hover:translate-x-1 flex items-center space-x-2"
                    >
                      <svg className="w-3 h-3 text-[#FFAE50] flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd"/>
                      </svg>
                      <span>{link.name}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* About Us Links */}
            <div className="lg:col-span-1">
              <h4 className="text-base sm:text-lg font-bold text-[#FFAE50] mb-4 sm:mb-6 relative">
                About Us
                <div className="absolute -bottom-1 sm:-bottom-2 left-0 w-8 sm:w-12 h-0.5 bg-[#FFAE50]"></div>
              </h4>
              <div className="space-y-2 sm:space-y-3">
                {importantLinks.map((link, index) => (
                  <a 
                    key={index}
                    href={link.href}
                    className="flex items-center space-x-3 text-xs sm:text-sm text-white hover:text-[#FFAE50] transition-all duration-300 group"
                  >
                    <svg className="w-3 h-3 sm:w-4 sm:h-4 group-hover:scale-110 transition-transform duration-300 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd"/>
                    </svg>
                    <span className="break-words">{link.name}</span>
                  </a>
                ))}
              </div>
              
              {/* Visitor Counter - Below About Us Links */}
              <VisitorCounter />
            </div>
          </div>

          {/* Map Section - Moved up right below links */}
          <div className="mt-8 sm:mt-10">
            <div className="bg-gradient-to-r from-[#FFAE50]/20 to-[#B6862C]/20 rounded-lg p-4 sm:p-6 backdrop-blur-sm border border-[#FFAE50]/30">
              <h4 className="text-base sm:text-lg font-bold text-[#FFAE50] mb-4 sm:mb-6 relative">
                Our Location
                <div className="absolute -bottom-1 sm:-bottom-2 left-0 w-8 sm:w-12 h-0.5 bg-[#FFAE50]"></div>
              </h4>
              
              <p className="text-xs sm:text-sm text-white/90 mb-4">
                Find us on the map and get directions to our campus
              </p>
              <div className="w-full overflow-hidden rounded-md border border-white/20 mb-4">
                <iframe
                  title="ACSC Satara Location Map"
                  src={`https://www.google.com/maps?q=${encodeURIComponent(contactInfo.address)}&output=embed`}
                  className="w-full h-48 sm:h-56 md:h-64 lg:h-56 xl:h-64"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href="https://maps.app.goo.gl/Po3ruRjLCGDMuvDL8"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-4 py-2 bg-[#FFAE50] hover:bg-[#B9965B] text-white text-xs sm:text-sm font-semibold rounded-lg transition-colors duration-300"
                >
                  Get Directions
                </a>
                <a
                  href="https://maps.app.goo.gl/Po3ruRjLCGDMuvDL8"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-4 py-2 bg-white/15 hover:bg-white/25 text-white text-xs sm:text-sm font-semibold rounded-lg transition-colors duration-300"
                >
                  Open in Maps
                </a>
              </div>
            </div>
          </div>

          {/* Social Media Section */}
          <div className="mt-8 sm:mt-10">
            <h4 className="text-base sm:text-lg font-bold text-[#FFAE50] mb-4 sm:mb-6 relative">
              Connect With Us
              <div className="absolute -bottom-1 sm:-bottom-2 left-0 w-8 sm:w-12 h-0.5 bg-[#FFAE50]"></div>
            </h4>
            
            <div className="mb-6">
              <p className="text-xs sm:text-sm text-white mb-4">Follow us on social media for updates</p>
              <div className="grid grid-cols-5 gap-3 sm:gap-4">
                {socialLinks.map((social, index) => (
                  <a 
                    key={index}
                    href={social.href}
                    className={`p-3 sm:p-4 bg-gradient-to-r from-[#FFAE50]/20 to-[#B6862C]/20 rounded-lg backdrop-blur-sm text-center transition-all duration-300 hover:from-[#FFAE50]/30 hover:to-[#B6862C]/30 hover:scale-105 border border-[#FFAE50]/30 ${social.color}`}
                    aria-label={social.name}
                  >
                    <svg className="w-5 h-5 sm:w-6 sm:h-6 mx-auto" fill="currentColor" viewBox="0 0 24 24">
                      {social.icon === 'facebook' && (
                        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                      )}
                      {social.icon === 'twitter' && (
                        <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                      )}
                      {social.icon === 'instagram' && (
                        <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.347-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.402.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.357-.629-2.746-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24.009 12.017 24.009c6.624 0 11.99-5.367 11.99-11.988C24.007 5.367 18.641.001 12.017.001z"/>
                      )}
                      {social.icon === 'youtube' && (
                        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                      )}
                      {social.icon === 'linkedin' && (
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                      )}
                    </svg>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>


        {/* Bottom Bar */}
        <div className="border-t border-white border-opacity-20 bg-black bg-opacity-20">
          <div className="max-w-7xl mx-auto px-3 sm:px-4 py-4 sm:py-6">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-3 md:space-y-0">
              {/* Copyright */}
              <div className="text-center md:text-left">
                <p className="text-xs sm:text-sm text-white">
                  © {currentYear} Arts, Commerce and Science College, Nagthane. All rights reserved.
                </p>
                <p className="text-xs sm:text-sm text-white opacity-90 mt-1">
                  Designed with ❤️ for educational excellence • Powered by <a href="https://techsarthiservices.in/" target="_blank" rel="noopener noreferrer" className="text-[#FFAE50] hover:text-[#B9965B] underline transition-colors">Techsarthi</a>
                </p>
              </div>

              {/* Additional Links */}
              <div className="flex flex-wrap justify-center md:justify-end gap-3 sm:gap-6 text-xs">
                <a href="/privacy-policy" className="text-white hover:text-[#FFAE50] transition-colors">
                  Privacy Policy
                </a>
                <a href="/terms-conditions" className="text-white hover:text-[#FFAE50] transition-colors">
                  Terms & Conditions
                </a>
                <a href="/sitemap" className="text-white hover:text-[#FFAE50] transition-colors">
                  Sitemap
                </a>
                <a href="/accessibility" className="text-white hover:text-[#FFAE50] transition-colors">
                  Accessibility
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
      </footer>
    );
  }
  