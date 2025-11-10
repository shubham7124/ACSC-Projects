"use client";

import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const pathname = usePathname();
  
  // Function to determine active tab based on current path
  const getActiveTabFromPath = (path) => {
    if (path === '/') return 'HOME';
    if (path.startsWith('/ABOUT-US/')) return 'ABOUT US';
    if (path.startsWith('/ADMINISTRATION/')) return 'ADMINISTRATION';
    if (path.startsWith('/arts/') || path.startsWith('/commerce') || path.startsWith('/science/')) return 'DEPARTMENTAL PROFILE';
    if (path.startsWith('/EXAMINATION/')) return 'EXAMINATION';
    if (path.startsWith('/RESEARCH/')) return 'RESEARCH';
    if (path.startsWith('/IQAC/') || path.startsWith('/NAAC-Documents')) return 'IQAC/NAAC';
    if (path.startsWith('/FEEDBACK/')) return 'FEEDBACK';
    if (path.startsWith('/POLICIES/')) return 'POLICIES';
    return 'HOME';
  };

  // Initialize activeTab with the correct value from the start
  const [activeTab, setActiveTab] = useState(() => getActiveTabFromPath(pathname));
  const [isAboutUsOpen, setIsAboutUsOpen] = useState(false);
  const [isAdministrationOpen, setIsAdministrationOpen] = useState(false);
  const [isDepartmentalOpen, setIsDepartmentalOpen] = useState(false);
  const [isExaminationOpen, setIsExaminationOpen] = useState(false);
  const [isResearchOpen, setIsResearchOpen] = useState(false);
  const [isIqacOpen, setIsIqacOpen] = useState(false);
  const [isFeedbackOpen, setIsFeedbackOpen] = useState(false);
  const [isPoliciesOpen, setIsPoliciesOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [mobileDropdownOpen, setMobileDropdownOpen] = useState(null);

  // Update active tab when pathname changes
  useEffect(() => {
    const newActiveTab = getActiveTabFromPath(pathname);
    setActiveTab(newActiveTab);
  }, [pathname]);

    return (
    <header className="bg-gradient-to-r from-[#234E70] to-[#0097B2] shadow-xl border-b-4 border-[#FFAE50] relative z-50 overflow-visible">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white to-transparent transform -skew-x-12"></div>
      </div>
      
      <div className="max-w-7xl mx-auto relative z-10 py-1 sm:py-1 md:py-1 lg:py-1 xl:py-1 2xl:py-1">
        
        {/* Desktop Navigation - Enhanced Breakpoints */}
        <nav className="hidden xl:flex xl:justify-center xl:items-center xl:space-x-1 xl:px-4 2xl:space-x-2 2xl:px-6">
          
          {/* Home - Active Tab */}
          <div 
            className={`flex items-center justify-center py-1 px-3 xl:px-4 2xl:px-6 transition-all duration-300 group relative cursor-pointer rounded-lg ${
              activeTab === 'HOME' 
                ? 'bg-[#FFAE50] shadow-lg' 
                : ''
            }`}
          >
            <a href="/" onClick={() => setActiveTab('HOME')} className="text-white font-semibold text-sm xl:text-base 2xl:text-lg transition-all duration-300 whitespace-nowrap flex items-center space-x-1">
              <span>HOME</span>
            </a>
          </div>
          
          {/* About Us with Dropdown */}
          <div 
            className={`relative flex items-center justify-center py-1 px-3 sm:px-4 transition-all duration-300 group cursor-pointer rounded-lg ${
              activeTab === 'ABOUT US' || isAboutUsOpen
                ? 'bg-[#FFAE50] shadow-lg' 
                : ''
            }`}
            onMouseEnter={() => setIsAboutUsOpen(true)}
            onMouseLeave={() => setIsAboutUsOpen(false)}
            onClick={() => setActiveTab('ABOUT US')}
          >
            <a href="#" className="text-white font-semibold text-sm transition-colors duration-300  whitespace-nowrap flex items-center space-x-1">
              <span>ABOUT US</span>
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </a>
            
            {/* Clean Dropdown Menu */}
            {isAboutUsOpen && (
              <div className="absolute top-full left-0 mt-0 w-56 bg-gradient-to-r from-[#234E70] to-[#0097B2] rounded-lg shadow-xl border border-gray-200 z-50">
                <div className="py-2">
                  <a href="/ABOUT-US/about-founder" className="block px-4 py-2 text-sm text-white hover:bg-[#FFAE50] hover:text-white transition-colors duration-200">
                    About Founder
                  </a>
                  <a href="/ABOUT-US/about-sanstha" className="block px-4 py-2 text-sm text-white hover:bg-[#FFAE50] hover:text-white transition-colors duration-200">
                    About Sanstha
                  </a>
                  <a href="/ABOUT-US/about-management" className="block px-4 py-2 text-sm text-white hover:bg-[#FFAE50] hover:text-white transition-colors duration-200">
                    About Management
                  </a>
                  <a href="/ABOUT-US/College-at-a-Glance" className="block px-4 py-2 text-sm text-white hover:bg-[#FFAE50] hover:text-white transition-colors duration-200">
                    College at a Glance
                  </a>
                  <a href="/ABOUT-US/vision-mission" className="block px-4 py-2 text-sm text-white hover:bg-[#FFAE50] hover:text-white transition-colors duration-200">
                    Vision & Mission
                  </a>
                  <a href="/ABOUT-US/past-principals" className="block px-4 py-2 text-sm text-white hover:bg-[#FFAE50] hover:text-white transition-colors duration-200">
                    Past Principals
                  </a>
                </div>
              </div>
            )}
          </div>
          
          {/* Administration with Dropdown */}
          <div 
            className={`relative flex items-center justify-center py-1 px-3 sm:px-4 transition-all duration-300 group cursor-pointer rounded-lg ${
              activeTab === 'ADMINISTRATION' || isAdministrationOpen
                ? 'bg-[#FFAE50] shadow-lg' 
                : ''
            }`}
            onMouseEnter={() => setIsAdministrationOpen(true)}
            onMouseLeave={() => setIsAdministrationOpen(false)}
            onClick={() => setActiveTab('ADMINISTRATION')}
          >
            <a href="#" className="text-white font-semibold text-sm transition-colors duration-300  whitespace-nowrap flex items-center space-x-1">
              <span>ADMINISTRATION</span>
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </a>
            
            {/* Clean Dropdown Menu */}
            {isAdministrationOpen && (
              <div className="absolute top-full left-0 mt-0 w-56 bg-gradient-to-r from-[#234E70] to-[#0097B2] rounded-lg shadow-xl border border-gray-200 z-50">
                <div className="py-2">
                  <a href="/ADMINISTRATION/cdc" className="block px-4 py-2 text-sm text-white hover:bg-[#FFAE50] hover:text-white transition-colors duration-200">
                    CDC
                  </a>
                  <a href="/ADMINISTRATION/college-committees" className="block px-4 py-2 text-sm text-white hover:bg-[#FFAE50] hover:text-white transition-colors duration-200">
                    College Committees
                  </a>
                  <a href="/ADMINISTRATION/statutory-committees" className="block px-4 py-2 text-sm text-white hover:bg-[#FFAE50] hover:text-white transition-colors duration-200">
                    Statutory Committees
                  </a>
                </div>
              </div>
            )}
          </div>
          
          {/* Departmental Profile with Dropdown */}
          <div 
            className={`relative flex items-center justify-center py-1 px-3 sm:px-4 transition-all duration-300 group cursor-pointer rounded-lg ${
              activeTab === 'DEPARTMENTAL PROFILE' || isDepartmentalOpen
                ? 'bg-[#FFAE50] shadow-lg' 
                : ''
            }`}
            onMouseEnter={() => setIsDepartmentalOpen(true)}
            onMouseLeave={() => setIsDepartmentalOpen(false)}
            onClick={() => setActiveTab('DEPARTMENTAL PROFILE')}
          >
            <a href="#" className="text-white font-semibold text-sm transition-colors duration-300  whitespace-nowrap flex items-center space-x-1">
              <span>DEPARTMENTS</span>
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </a>
            
            {/* Clean Dropdown Menu */}
            {isDepartmentalOpen && (
              <div className="absolute top-full left-0 mt-0 w-64 bg-gradient-to-r from-[#234E70] to-[#0097B2] rounded-lg shadow-xl border border-gray-200 z-50 max-h-80 overflow-y-auto">
                <div className="py-2">
                  <div className="px-3 py-1 text-xs font-semibold text-[#0095B0] bg-gray-50">Arts</div>
                  <a href="/arts/arts-marathi" className="block px-4 py-2 text-sm text-white hover:bg-[#FFAE50] hover:text-white transition-colors duration-200">Marathi</a>
                  <a href="/arts/arts-hindi" className="block px-4 py-2 text-sm text-white hover:bg-[#FFAE50] hover:text-white transition-colors duration-200">Hindi</a>
                  <a href="/arts/arts-english" className="block px-4 py-2 text-sm text-white hover:bg-[#FFAE50] hover:text-white transition-colors duration-200">English</a>
                  <a href="/arts/arts-history" className="block px-4 py-2 text-sm text-white hover:bg-[#FFAE50] hover:text-white transition-colors duration-200">History</a>
                  <a href="/arts/arts-sociology" className="block px-4 py-2 text-sm text-white hover:bg-[#FFAE50] hover:text-white transition-colors duration-200">Sociology</a>
                  <a href="/arts/arts-economics" className="block px-4 py-2 text-sm text-white hover:bg-[#FFAE50] hover:text-white transition-colors duration-200">Economics</a>
                  <a href="/arts/arts-political-science" className="block px-4 py-2 text-sm text-white hover:bg-[#FFAE50] hover:text-white transition-colors duration-200">Political Science</a>
                  <a href="/arts/arts-geography" className="block px-4 py-2 text-sm text-white hover:bg-[#FFAE50] hover:text-white transition-colors duration-200">Geography</a>
                  
                  <div className="px-3 py-1 text-xs font-semibold text-[#0095B0] bg-gray-50 mt-2">Commerce</div>
                  <a href="/commerce" className="block px-4 py-2 text-sm text-white hover:bg-[#FFAE50] hover:text-white transition-colors duration-200">Commerce</a>
                  
                  <div className="px-3 py-1 text-xs font-semibold text-[#0095B0] bg-gray-50 mt-2">Science</div>
                  <a href="/science/science-physics" className="block px-4 py-2 text-sm text-white hover:bg-[#FFAE50] hover:text-white transition-colors duration-200">Physics</a>
                  <a href="/science/science-chemistry" className="block px-4 py-2 text-sm text-white hover:bg-[#FFAE50] hover:text-white transition-colors duration-200">Chemistry</a>
                  <a href="/science/science-botony" className="block px-4 py-2 text-sm text-white hover:bg-[#FFAE50] hover:text-white transition-colors duration-200">Botany</a>
                  <a href="/science/science-zoology" className="block px-4 py-2 text-sm text-white hover:bg-[#FFAE50] hover:text-white transition-colors duration-200">Zoology</a>
                  <a href="#" className="block px-4 py-2 text-sm text-white hover:bg-[#FFAE50] hover:text-white transition-colors duration-200">Computer Science</a>
                  <a href="#" className="block px-4 py-2 text-sm text-white hover:bg-[#FFAE50] hover:text-white transition-colors duration-200">Micro Biology</a>
                </div>
              </div>
            )}
          </div>
          
          {/* Examination with Dropdown */}
          <div 
            className={`relative flex items-center justify-center py-1 px-3 sm:px-4 transition-all duration-300 group cursor-pointer rounded-lg ${
              activeTab === 'EXAMINATION' || isExaminationOpen
                ? 'bg-[#FFAE50] shadow-lg' 
                : ''
            }`}
            onMouseEnter={() => setIsExaminationOpen(true)}
            onMouseLeave={() => setIsExaminationOpen(false)}
            onClick={() => setActiveTab('EXAMINATION')}
          >
            <a href="#" className="text-white font-semibold text-sm transition-colors duration-300  whitespace-nowrap flex items-center space-x-1">
              <span>EXAMINATION</span>
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </a>
            
            {/* Clean Dropdown Menu */}
            {isExaminationOpen && (
              <div className="absolute top-full left-0 mt-0 w-64 bg-gradient-to-r from-[#234E70] to-[#0097B2] rounded-lg shadow-xl border border-gray-200 z-50">
                <div className="py-2">
                  <a href="/EXAMINATION/cie-calendar" className="block px-4 py-2 text-sm text-white hover:bg-[#FFAE50] hover:text-white transition-colors duration-200">CIE Calendar</a>
                  <a href="/EXAMINATION/college-internal-examination" className="block px-4 py-2 text-sm text-white hover:bg-[#FFAE50] hover:text-white transition-colors duration-200">College Internal Examination</a>
                  <a href="/EXAMINATION/university-examination" className="block px-4 py-2 text-sm text-white hover:bg-[#FFAE50] hover:text-white transition-colors duration-200">University Examination</a>
                  <a href="/EXAMINATION/results" className="block px-4 py-2 text-sm text-white hover:bg-[#FFAE50] hover:text-white transition-colors duration-200">Results</a>
                  <a href="/EXAMINATION/meritorious-students" className="block px-4 py-2 text-sm text-white hover:bg-[#FFAE50] hover:text-white transition-colors duration-200">Meritorious Students</a>
                  <a href="/EXAMINATION/convocation-ceremony" className="block px-4 py-2 text-sm text-white hover:bg-[#FFAE50] hover:text-white transition-colors duration-200">Convocation Ceremony</a>
                  <a href="/EXAMINATION/institutional-scholarship" className="block px-4 py-2 text-sm text-white hover:bg-[#FFAE50] hover:text-white transition-colors duration-200">Institutional Scholarship</a>
                </div>
              </div>
            )}
          </div>
          
          {/* Research with Dropdown */}
          <div 
            className={`relative flex items-center justify-center py-1 px-3 sm:px-4 transition-all duration-300 group cursor-pointer rounded-lg ${
              activeTab === 'RESEARCH' || isResearchOpen
                ? 'bg-[#FFAE50] shadow-lg' 
                : ''
            }`}
            onMouseEnter={() => setIsResearchOpen(true)}
            onMouseLeave={() => setIsResearchOpen(false)}
            onClick={() => setActiveTab('RESEARCH')}
          >
            <a href="#" className="text-white font-semibold text-sm transition-colors duration-300  whitespace-nowrap flex items-center space-x-1">
              <span>RESEARCH</span>
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </a>
            
            {/* Clean Dropdown Menu */}
            {isResearchOpen && (
              <div className="absolute top-full left-0 mt-0 w-64 bg-gradient-to-r from-[#234E70] to-[#0097B2] rounded-lg shadow-xl border border-gray-200 z-50">
                <div className="py-2">
                  <a href="/RESEARCH/Research-Guides" className="block px-4 py-2 text-sm text-white hover:bg-[#FFAE50] hover:text-white transition-colors duration-200">Research Guides</a>
                  <a href="/RESEARCH/Research-Projects" className="block px-4 py-2 text-sm text-white hover:bg-[#FFAE50] hover:text-white transition-colors duration-200">Research Projects</a>
                  <a href="/RESEARCH/Seminar-Conference-Workshop" className="block px-4 py-2 text-sm text-white hover:bg-[#FFAE50] hover:text-white transition-colors duration-200">Seminar/Conference/Workshop</a>
                  <a href="/RESEARCH/Avishkar" className="block px-4 py-2 text-sm text-white hover:bg-[#FFAE50] hover:text-white transition-colors duration-200">Avishkar</a>
                  <a href="/RESEARCH/Plagiarism" className="block px-4 py-2 text-sm text-white hover:bg-[#FFAE50] hover:text-white transition-colors duration-200">Plagiarism</a>
                  <a href="/RESEARCH/IPR-Activity" className="block px-4 py-2 text-sm text-white hover:bg-[#FFAE50] hover:text-white transition-colors duration-200">IPR Activity</a>
                </div>
              </div>
            )}
          </div>
          
          {/* IQAC/NAAC with Dropdown */}
          <div 
            className={`relative flex items-center justify-center py-1 px-3 sm:px-4 transition-all duration-300 group cursor-pointer rounded-lg ${
              activeTab === 'IQAC/NAAC' || isIqacOpen
                ? 'bg-[#FFAE50] shadow-lg' 
                : ''
            }`}
            onMouseEnter={() => setIsIqacOpen(true)}
            onMouseLeave={() => setIsIqacOpen(false)}
            onClick={() => setActiveTab('IQAC/NAAC')}
          >
            <a href="#" className="text-white font-semibold text-sm transition-colors duration-300  whitespace-nowrap flex items-center space-x-1">
              <span>IQAC/NAAC</span>
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </a>
            
            {/* Clean Dropdown Menu */}
            {isIqacOpen && (
              <div className="absolute top-full left-0 mt-0 w-64 bg-gradient-to-r from-[#234E70] to-[#0097B2] rounded-lg shadow-xl border border-gray-200 z-50 max-h-80 overflow-y-auto">
                <div className="py-2">
                  <a href="/IQAC/NAAC/IQAC-Committee" className="block px-4 py-2 text-sm text-white hover:bg-[#FFAE50] hover:text-white transition-colors duration-200">IQAC Committee</a>
                  <a href="/IQAC/NAAC/Core-Values" className="block px-4 py-2 text-sm text-white hover:bg-[#FFAE50] hover:text-white transition-colors duration-200">Core Values</a>
                  <a href="/IQAC/NAAC/Perspective-Plan" className="block px-4 py-2 text-sm text-white hover:bg-[#FFAE50] hover:text-white transition-colors duration-200">Perspective Plan</a>
                  <a href="/IQAC/NAAC/Meeting-Minutes" className="block px-4 py-2 text-sm text-white hover:bg-[#FFAE50] hover:text-white transition-colors duration-200">Meeting Minutes</a>
                  <a href="/IQAC/NAAC/1st%20Cycle" className="block px-4 py-2 text-sm text-white hover:bg-[#FFAE50] hover:text-white transition-colors duration-200">1st Cycle</a>
                  <a href="/IQAC/NAAC/2nd%20Cycle" className="block px-4 py-2 text-sm text-white hover:bg-[#FFAE50] hover:text-white transition-colors duration-200">2nd Cycle</a>
                  <a href="/IQAC/NAAC/AQARs" className="block px-4 py-2 text-sm text-white hover:bg-[#FFAE50] hover:text-white transition-colors duration-200">AQARs</a>
                  <a href="/IQAC/NAAC/IIQA" className="block px-4 py-2 text-sm text-white hover:bg-[#FFAE50] hover:text-white transition-colors duration-200">IIQA</a>
                  <a href="/IQAC/NAAC/SSR" className="block px-4 py-2 text-sm text-white hover:bg-[#FFAE50] hover:text-white transition-colors duration-200">SSR</a>
                  <a href="/IQAC/NAAC/IIQA-Undertaking" className="block px-4 py-2 text-sm text-white hover:bg-[#FFAE50] hover:text-white transition-colors duration-200">IIQA Undertaking</a>
                  <a href="/IQAC/NAAC/SSR-Links" className="block px-4 py-2 text-sm text-white hover:bg-[#FFAE50] hover:text-white transition-colors duration-200">SSR Links</a>
                </div>
              </div>
            )}
          </div>
  
          {/* Feedback with Dropdown */}
          <div 
            className={`relative flex items-center justify-center py-1 px-3 sm:px-4 transition-all duration-300 group cursor-pointer rounded-lg ${
              activeTab === 'FEEDBACK' || isFeedbackOpen
                ? 'bg-[#FFAE50] shadow-lg' 
                : ''
            }`}
            onMouseEnter={() => setIsFeedbackOpen(true)}
            onMouseLeave={() => setIsFeedbackOpen(false)}
            onClick={() => setActiveTab('FEEDBACK')}
          >
            <a href="#" className="text-white font-semibold text-sm transition-colors duration-300  whitespace-nowrap flex items-center space-x-1">
              <span>FEEDBACK</span>
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </a>
            
            {/* Clean Dropdown Menu */}
            {isFeedbackOpen && (
              <div className="absolute top-full left-0 mt-0 w-64 bg-gradient-to-r from-[#234E70] to-[#0097B2] rounded-lg shadow-xl border border-gray-200 z-50">
                <div className="py-2">
                  <a href="/FEEDBACK/Feedback-Links" className="block px-4 py-2 text-sm text-white hover:bg-[#FFAE50] hover:text-white transition-colors duration-200">Feedback Links</a>
                  <a href="/FEEDBACK/Feedback-Analysis" className="block px-4 py-2 text-sm text-white hover:bg-[#FFAE50] hover:text-white transition-colors duration-200">Feedback Analysis</a>
                  <a href="/FEEDBACK/Action%20Taken%20Report" className="block px-4 py-2 text-sm text-white hover:bg-[#FFAE50] hover:text-white transition-colors duration-200">Action Taken Report</a>
                </div>
              </div>
            )}
          </div>
  
          {/* Policies with Dropdown */}
          <div 
            className={`relative flex items-center justify-center py-1 px-3 sm:px-4 transition-all duration-300 group cursor-pointer rounded-lg ${
              activeTab === 'POLICIES' || isPoliciesOpen
                ? 'bg-[#FFAE50] shadow-lg' 
                : ''
            }`}
            onMouseEnter={() => setIsPoliciesOpen(true)}
            onMouseLeave={() => setIsPoliciesOpen(false)}
            onClick={() => setActiveTab('POLICIES')}
          >
            <a href="#" className="text-white font-semibold text-sm transition-colors duration-300  whitespace-nowrap flex items-center space-x-1">
              <span>POLICIES</span>
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </a>
            
            {/* Clean Dropdown Menu */}
            {isPoliciesOpen && (
              <div className="absolute top-full left-0 mt-0 w-64 bg-gradient-to-r from-[#234E70] to-[#0097B2] rounded-lg shadow-xl border border-gray-200 z-50">
                <div className="py-2">
                    <a href="/POLICIES/Policy%20of%20the%20college" className="block px-4 py-2 text-sm text-white hover:bg-[#FFAE50] hover:text-white transition-colors duration-200">Policies of the College</a>
                </div>
              </div>
            )}
          </div>
  
          </nav>
  
          {/* Mobile Menu Button */}
        <div className="xl:hidden flex justify-between items-center px-3 py-2">
          <div className="text-white font-bold text-sm">MENU</div>
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-white hover:text-[#FFAE50] transition-colors duration-200"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
              </svg>
            </button>
          </div>

        {/* Mobile Menu Dropdown with Submenus */}
        {isMobileMenuOpen && (
          <div className="xl:hidden bg-gradient-to-r from-[#234E70] to-[#0097B2] border-t border-[#FFAE50] transform transition-all duration-300 ease-in-out">
            <div className="px-4 py-2 space-y-1">
              
              {/* HOME */}
              <div className="border-b border-[#FFAE50]/20 pb-1">
                <a 
                  href="/" 
                  className={`block py-2 px-3 text-sm font-semibold transition-colors duration-200 rounded-lg ${
                    activeTab === 'HOME'
                      ? 'bg-[#FFAE50] text-white shadow-lg'
                      : 'text-white'
                  }`}
                  onClick={() => setActiveTab('HOME')}
                >
                  HOME
                </a>
              </div>

              {/* ABOUT US with Dropdown */}
              <div className="border-b border-[#FFAE50]/20 pb-1">
                <button
                  className={`w-full flex items-center justify-between py-2 px-3 text-sm font-semibold transition-colors duration-200 rounded-lg ${
                    mobileDropdownOpen === 'ABOUT_US' || activeTab === 'ABOUT US'
                      ? 'bg-[#FFAE50] text-white shadow-lg'
                      : 'text-white'
                  }`}
                  onClick={() => setMobileDropdownOpen(mobileDropdownOpen === 'ABOUT_US' ? null : 'ABOUT_US')}
                >
                  <span>ABOUT US</span>
                  <svg 
                    className={`w-4 h-4 transition-transform duration-200 ${mobileDropdownOpen === 'ABOUT_US' ? 'rotate-180' : ''}`}
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {mobileDropdownOpen === 'ABOUT_US' && (
                  <div className="ml-4 mt-2 space-y-1 bg-white/10 rounded-lg p-2">
                    <a href="/ABOUT-US/about-founder" className="block text-white/90 hover:text-[#FFAE50] py-2 px-3 text-xs font-medium transition-colors duration-200 rounded hover:bg-[#FFAE50]/20">About Founder</a>
                    <a href="/ABOUT-US/about-sanstha" className="block text-white/90 hover:text-[#FFAE50] py-2 px-3 text-xs font-medium transition-colors duration-200 rounded hover:bg-[#FFAE50]/20">About Sanstha</a>
                    <a href="/ABOUT-US/about-management" className="block text-white/90 hover:text-[#FFAE50] py-2 px-3 text-xs font-medium transition-colors duration-200 rounded hover:bg-[#FFAE50]/20">About Management</a>
                    <a href="/ABOUT-US/College-at-a-Glance" className="block text-white/90 hover:text-[#FFAE50] py-2 px-3 text-xs font-medium transition-colors duration-200 rounded hover:bg-[#FFAE50]/20">College at a Glance</a>
                    <a href="/ABOUT-US/vision-mission" className="block text-white/90 hover:text-[#FFAE50] py-2 px-3 text-xs font-medium transition-colors duration-200 rounded hover:bg-[#FFAE50]/20">Vision & Mission</a>
                    <a href="/ABOUT-US/past-principals" className="block text-white/90 hover:text-[#FFAE50] py-2 px-3 text-xs font-medium transition-colors duration-200 rounded hover:bg-[#FFAE50]/20">Past Principals</a>
                  </div>
                )}
              </div>

              {/* Continue with other menu items... */}
              <div className="border-b border-[#FFAE50]/20 pb-1">
                <button
                  className={`w-full flex items-center justify-between py-2 px-3 text-sm font-semibold transition-colors duration-200 rounded-lg ${
                    mobileDropdownOpen === 'ADMINISTRATION' || activeTab === 'ADMINISTRATION'
                      ? 'bg-[#FFAE50] text-white shadow-lg'
                      : 'text-white'
                  }`}
                  onClick={() => setMobileDropdownOpen(mobileDropdownOpen === 'ADMINISTRATION' ? null : 'ADMINISTRATION')}
                >
                  <span>ADMINISTRATION</span>
                  <svg 
                    className={`w-4 h-4 transition-transform duration-200 ${mobileDropdownOpen === 'ADMINISTRATION' ? 'rotate-180' : ''}`}
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {mobileDropdownOpen === 'ADMINISTRATION' && (
                  <div className="ml-4 mt-2 space-y-1 bg-white/10 rounded-lg p-2">
                    <a href="/ADMINISTRATION/cdc" className="block text-white/90 hover:text-[#FFAE50] py-2 px-3 text-xs font-medium transition-colors duration-200 rounded hover:bg-[#FFAE50]/20">CDC</a>
                    <a href="/ADMINISTRATION/college-committees" className="block text-white/90 hover:text-[#FFAE50] py-2 px-3 text-xs font-medium transition-colors duration-200 rounded hover:bg-[#FFAE50]/20">College Committees</a>
                    <a href="/ADMINISTRATION/statutory-committees" className="block text-white/90 hover:text-[#FFAE50] py-2 px-3 text-xs font-medium transition-colors duration-200 rounded hover:bg-[#FFAE50]/20">Statutory Committees</a>
                  </div>
                )}
              </div>

              {/* DEPARTMENTAL PROFILE with Dropdown */}
              <div className="border-b border-[#FFAE50]/20 pb-1">
                <button
                  className={`w-full flex items-center justify-between py-2 px-3 text-sm font-semibold transition-colors duration-200 rounded-lg ${
                    mobileDropdownOpen === 'DEPARTMENTAL' || activeTab === 'DEPARTMENTAL PROFILE'
                      ? 'bg-[#FFAE50] text-white shadow-lg'
                      : 'text-white'
                  }`}
                  onClick={() => setMobileDropdownOpen(mobileDropdownOpen === 'DEPARTMENTAL' ? null : 'DEPARTMENTAL')}
                >
                  <span>DEPARTMENTAL PROFILE</span>
                  <svg 
                    className={`w-4 h-4 transition-transform duration-200 ${mobileDropdownOpen === 'DEPARTMENTAL' ? 'rotate-180' : ''}`}
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {mobileDropdownOpen === 'DEPARTMENTAL' && (
                  <div className="ml-4 mt-2 space-y-1 bg-white/10 rounded-lg p-2">
                    {/* ARTS Section */}
                    <div className="bg-gradient-to-r from-[#FFAE50] to-[#B6862C] text-white text-xs font-bold mb-2 px-3 py-2 rounded-md shadow-md">
                      <span className="flex items-center">
                        <svg className="w-3 h-3 mr-2" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                        </svg>
                        ARTS
                      </span>
                    </div>
                    <a href="/arts/arts-marathi" className="block text-white/90 hover:text-[#FFAE50] py-2 px-3 text-xs font-medium transition-colors duration-200 rounded hover:bg-[#FFAE50]/20">Marathi</a>
                    <a href="/arts/arts-hindi" className="block text-white/90 hover:text-[#FFAE50] py-2 px-3 text-xs font-medium transition-colors duration-200 rounded hover:bg-[#FFAE50]/20">Hindi</a>
                    <a href="/arts/arts-english" className="block text-white/90 hover:text-[#FFAE50] py-2 px-3 text-xs font-medium transition-colors duration-200 rounded hover:bg-[#FFAE50]/20">English</a>
                    <a href="/arts/arts-history" className="block text-white/90 hover:text-[#FFAE50] py-2 px-3 text-xs font-medium transition-colors duration-200 rounded hover:bg-[#FFAE50]/20">History</a>
                    <a href="/arts/arts-sociology" className="block text-white/90 hover:text-[#FFAE50] py-2 px-3 text-xs font-medium transition-colors duration-200 rounded hover:bg-[#FFAE50]/20">Sociology</a>
                    <a href="/arts/arts-economics" className="block text-white/90 hover:text-[#FFAE50] py-2 px-3 text-xs font-medium transition-colors duration-200 rounded hover:bg-[#FFAE50]/20">Economics</a>
                    <a href="/arts/arts-political-science" className="block text-white/90 hover:text-[#FFAE50] py-2 px-3 text-xs font-medium transition-colors duration-200 rounded hover:bg-[#FFAE50]/20">Political Science</a>
                    <a href="/arts/arts-geography" className="block text-white/90 hover:text-[#FFAE50] py-2 px-3 text-xs font-medium transition-colors duration-200 rounded hover:bg-[#FFAE50]/20">Geography</a>
                    
                    {/* COMMERCE Section */}
                    <div className="bg-gradient-to-r from-[#FFAE50] to-[#B6862C] text-white text-xs font-bold mb-2 px-3 py-2 rounded-md shadow-md mt-3">
                      <span className="flex items-center">
                        <svg className="w-3 h-3 mr-2" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z"/>
                        </svg>
                        COMMERCE
                      </span>
                    </div>
                    <a href="/commerce" className="block text-white/90 hover:text-[#FFAE50] py-2 px-3 text-xs font-medium transition-colors duration-200 rounded hover:bg-[#FFAE50]/20">Commerce</a>
                    
                    {/* SCIENCE Section */}
                    <div className="bg-gradient-to-r from-[#FFAE50] to-[#B6862C] text-white text-xs font-bold mb-2 px-3 py-2 rounded-md shadow-md mt-3">
                      <span className="flex items-center">
                        <svg className="w-3 h-3 mr-2" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M3 3a1 1 0 000 2v8a2 2 0 002 2h2.586l-1.293 1.293a1 1 0 101.414 1.414L10 15.414l2.293 2.293a1 1 0 001.414-1.414L12.414 15H15a2 2 0 002-2V5a1 1 0 100-2H3zm11.707 4.707a1 1 0 00-1.414-1.414L10 9.586 8.707 8.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                        </svg>
                        SCIENCE
                      </span>
                    </div>
                    <a href="/science/science-physics" className="block text-white/90 hover:text-[#FFAE50] py-2 px-3 text-xs font-medium transition-colors duration-200 rounded hover:bg-[#FFAE50]/20">Physics</a>
                    <a href="/science/science-chemistry" className="block text-white/90 hover:text-[#FFAE50] py-2 px-3 text-xs font-medium transition-colors duration-200 rounded hover:bg-[#FFAE50]/20">Chemistry</a>
                    <a href="/science/science-botony" className="block text-white/90 hover:text-[#FFAE50] py-2 px-3 text-xs font-medium transition-colors duration-200 rounded hover:bg-[#FFAE50]/20">Botany</a>
                    <a href="/science/science-zoology" className="block text-white/90 hover:text-[#FFAE50] py-2 px-3 text-xs font-medium transition-colors duration-200 rounded hover:bg-[#FFAE50]/20">Zoology</a>
                    <a href="/science/science-computer-science" className="block text-white/90 hover:text-[#FFAE50] py-2 px-3 text-xs font-medium transition-colors duration-200 rounded hover:bg-[#FFAE50]/20">Computer Science</a>
                    <a href="/science/science-micro-biology" className="block text-white/90 hover:text-[#FFAE50] py-2 px-3 text-xs font-medium transition-colors duration-200 rounded hover:bg-[#FFAE50]/20">Micro Biology</a>
                  </div>
                )}
              </div>

              {/* EXAMINATION with Dropdown */}
              <div className="border-b border-[#FFAE50]/20 pb-1">
                <button
                  className={`w-full flex items-center justify-between py-2 px-3 text-sm font-semibold transition-colors duration-200 rounded-lg ${
                    mobileDropdownOpen === 'EXAMINATION' || activeTab === 'EXAMINATION'
                      ? 'bg-[#FFAE50] text-white shadow-lg'
                      : 'text-white'
                  }`}
                  onClick={() => setMobileDropdownOpen(mobileDropdownOpen === 'EXAMINATION' ? null : 'EXAMINATION')}
                >
                  <span>EXAMINATION</span>
                  <svg 
                    className={`w-4 h-4 transition-transform duration-200 ${mobileDropdownOpen === 'EXAMINATION' ? 'rotate-180' : ''}`}
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {mobileDropdownOpen === 'EXAMINATION' && (
                  <div className="ml-4 mt-2 space-y-1 bg-white/10 rounded-lg p-2">
                    <a href="/EXAMINATION/cie-calendar" className="block text-white/90 hover:text-[#FFAE50] py-2 px-3 text-xs font-medium transition-colors duration-200 rounded hover:bg-[#FFAE50]/20">CIE Calendar</a>
                    <a href="/EXAMINATION/college-internal-examination" className="block text-white/90 hover:text-[#FFAE50] py-2 px-3 text-xs font-medium transition-colors duration-200 rounded hover:bg-[#FFAE50]/20">College Internal Examination</a>
                    <a href="/EXAMINATION/university-examination" className="block text-white/90 hover:text-[#FFAE50] py-2 px-3 text-xs font-medium transition-colors duration-200 rounded hover:bg-[#FFAE50]/20">University Examination</a>
                    <a href="/EXAMINATION/results" className="block text-white/90 hover:text-[#FFAE50] py-2 px-3 text-xs font-medium transition-colors duration-200 rounded hover:bg-[#FFAE50]/20">Results</a>
                    <a href="/EXAMINATION/meritorious-students" className="block text-white/90 hover:text-[#FFAE50] py-2 px-3 text-xs font-medium transition-colors duration-200 rounded hover:bg-[#FFAE50]/20">Meritorious Students</a>
                    <a href="/EXAMINATION/convocation-ceremony" className="block text-white/90 hover:text-[#FFAE50] py-2 px-3 text-xs font-medium transition-colors duration-200 rounded hover:bg-[#FFAE50]/20">Convocation Ceremony</a>
                    <a href="/EXAMINATION/institutional-scholarship" className="block text-white/90 hover:text-[#FFAE50] py-2 px-3 text-xs font-medium transition-colors duration-200 rounded hover:bg-[#FFAE50]/20">Institutional Scholarship</a>
                  </div>
                )}
              </div>

              {/* RESEARCH with Dropdown */}
              <div className="border-b border-[#FFAE50]/20 pb-1">
                <button
                  className={`w-full flex items-center justify-between py-2 px-3 text-sm font-semibold transition-colors duration-200 rounded-lg ${
                    mobileDropdownOpen === 'RESEARCH' || activeTab === 'RESEARCH'
                      ? 'bg-[#FFAE50] text-white shadow-lg'
                      : 'text-white'
                  }`}
                  onClick={() => setMobileDropdownOpen(mobileDropdownOpen === 'RESEARCH' ? null : 'RESEARCH')}
                >
                  <span>RESEARCH</span>
                  <svg 
                    className={`w-4 h-4 transition-transform duration-200 ${mobileDropdownOpen === 'RESEARCH' ? 'rotate-180' : ''}`}
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {mobileDropdownOpen === 'RESEARCH' && (
                  <div className="ml-4 mt-2 space-y-1 bg-white/10 rounded-lg p-2">
                    <a href="/RESEARCH/Research-Guides" className="block text-white/90 hover:text-[#FFAE50] py-2 px-3 text-xs font-medium transition-colors duration-200 rounded hover:bg-[#FFAE50]/20">Research Guides</a>
                    <a href="/RESEARCH/Research-Projects" className="block text-white/90 hover:text-[#FFAE50] py-2 px-3 text-xs font-medium transition-colors duration-200 rounded hover:bg-[#FFAE50]/20">Research Projects</a>
                    <a href="/RESEARCH/Seminar-Conference-Workshop" className="block text-white/90 hover:text-[#FFAE50] py-2 px-3 text-xs font-medium transition-colors duration-200 rounded hover:bg-[#FFAE50]/20">Seminar/Conference/Workshop</a>
                    <a href="/RESEARCH/Avishkar" className="block text-white/90 hover:text-[#FFAE50] py-2 px-3 text-xs font-medium transition-colors duration-200 rounded hover:bg-[#FFAE50]/20">Avishkar</a>
                    <a href="/RESEARCH/IPR-Activity" className="block text-white/90 hover:text-[#FFAE50] py-2 px-3 text-xs font-medium transition-colors duration-200 rounded hover:bg-[#FFAE50]/20">IPR Activity</a>
                    <a href="/RESEARCH/Plagiarism" className="block text-white/90 hover:text-[#FFAE50] py-2 px-3 text-xs font-medium transition-colors duration-200 rounded hover:bg-[#FFAE50]/20">Plagiarism</a>
                  </div>
                )}
              </div>

              {/* IQAC/NAAC with Dropdown */}
              <div className="border-b border-[#FFAE50]/20 pb-1">
                <button
                  className={`w-full flex items-center justify-between py-2 px-3 text-sm font-semibold transition-colors duration-200 rounded-lg ${
                    mobileDropdownOpen === 'IQAC' || activeTab === 'IQAC/NAAC'
                      ? 'bg-[#FFAE50] text-white shadow-lg'
                      : 'text-white'
                  }`}
                  onClick={() => setMobileDropdownOpen(mobileDropdownOpen === 'IQAC' ? null : 'IQAC')}
                >
                  <span>IQAC/NAAC</span>
                  <svg 
                    className={`w-4 h-4 transition-transform duration-200 ${mobileDropdownOpen === 'IQAC' ? 'rotate-180' : ''}`}
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {mobileDropdownOpen === 'IQAC' && (
                  <div className="ml-4 mt-2 space-y-1 bg-white/10 rounded-lg p-2">
                    <a href="/IQAC/NAAC/IQAC-Committee" className="block text-white/90 hover:text-[#FFAE50] py-2 px-3 text-xs font-medium transition-colors duration-200 rounded hover:bg-[#FFAE50]/20">IQAC Committee</a>
                    <a href="/IQAC/NAAC/Core-Values" className="block text-white/90 hover:text-[#FFAE50] py-2 px-3 text-xs font-medium transition-colors duration-200 rounded hover:bg-[#FFAE50]/20">Core Values</a>
                    <a href="/IQAC/NAAC/Perspective-Plan" className="block text-white/90 hover:text-[#FFAE50] py-2 px-3 text-xs font-medium transition-colors duration-200 rounded hover:bg-[#FFAE50]/20">Perspective Plan</a>
                    <a href="/IQAC/NAAC/Meeting-Minutes" className="block text-white/90 hover:text-[#FFAE50] py-2 px-3 text-xs font-medium transition-colors duration-200 rounded hover:bg-[#FFAE50]/20">Meeting Minutes</a>
                    <a href="/IQAC/NAAC/1st%20Cycle" className="block text-white/90 hover:text-[#FFAE50] py-2 px-3 text-xs font-medium transition-colors duration-200 rounded hover:bg-[#FFAE50]/20">1st Cycle</a>
                    <a href="/IQAC/NAAC/2nd%20Cycle" className="block text-white/90 hover:text-[#FFAE50] py-2 px-3 text-xs font-medium transition-colors duration-200 rounded hover:bg-[#FFAE50]/20">2nd Cycle</a>
                    <a href="/IQAC/NAAC/AQARs" className="block text-white/90 hover:text-[#FFAE50] py-2 px-3 text-xs font-medium transition-colors duration-200 rounded hover:bg-[#FFAE50]/20">AQARs</a>
                    <a href="/IQAC/NAAC/IIQA" className="block text-white/90 hover:text-[#FFAE50] py-2 px-3 text-xs font-medium transition-colors duration-200 rounded hover:bg-[#FFAE50]/20">IIQA</a>
                    <a href="/IQAC/NAAC/SSR" className="block text-white/90 hover:text-[#FFAE50] py-2 px-3 text-xs font-medium transition-colors duration-200 rounded hover:bg-[#FFAE50]/20">SSR</a>
                    <a href="/IQAC/NAAC/IIQA-Undertaking" className="block text-white/90 hover:text-[#FFAE50] py-2 px-3 text-xs font-medium transition-colors duration-200 rounded hover:bg-[#FFAE50]/20">IIQA Undertaking</a>
                    <a href="/IQAC/NAAC/SSR-Links" className="block text-white/90 hover:text-[#FFAE50] py-2 px-3 text-xs font-medium transition-colors duration-200 rounded hover:bg-[#FFAE50]/20">SSR Links</a>
                  </div>
                )}
              </div>

              {/* FEEDBACK with Dropdown */}
              <div className="border-b border-[#FFAE50]/20 pb-1">
                <button
                  className={`w-full flex items-center justify-between py-2 px-3 text-sm font-semibold transition-colors duration-200 rounded-lg ${
                    mobileDropdownOpen === 'FEEDBACK' || activeTab === 'FEEDBACK'
                      ? 'bg-[#FFAE50] text-white shadow-lg'
                      : 'text-white'
                  }`}
                  onClick={() => setMobileDropdownOpen(mobileDropdownOpen === 'FEEDBACK' ? null : 'FEEDBACK')}
                >
                  <span>FEEDBACK</span>
                  <svg 
                    className={`w-4 h-4 transition-transform duration-200 ${mobileDropdownOpen === 'FEEDBACK' ? 'rotate-180' : ''}`}
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {mobileDropdownOpen === 'FEEDBACK' && (
                  <div className="ml-4 mt-2 space-y-1 bg-white/10 rounded-lg p-2">
                    <a href="/FEEDBACK/Feedback-Links" className="block text-white/90 hover:text-[#FFAE50] py-2 px-3 text-xs font-medium transition-colors duration-200 rounded hover:bg-[#FFAE50]/20">Feedback Links</a>
                    <a href="/FEEDBACK/Feedback-Analysis" className="block text-white/90 hover:text-[#FFAE50] py-2 px-3 text-xs font-medium transition-colors duration-200 rounded hover:bg-[#FFAE50]/20">Feedback Analysis</a>
                    <a href="/FEEDBACK/Action%20Taken%20Report" className="block text-white/90 hover:text-[#FFAE50] py-2 px-3 text-xs font-medium transition-colors duration-200 rounded hover:bg-[#FFAE50]/20">Action Taken Report</a>
                  </div>
                )}
              </div>

              {/* POLICIES with Dropdown */}
              <div>
                <button
                  className={`w-full flex items-center justify-between py-2 px-3 text-sm font-semibold transition-colors duration-200 rounded-lg ${
                    mobileDropdownOpen === 'POLICIES' || activeTab === 'POLICIES'
                      ? 'bg-[#FFAE50] text-white shadow-lg'
                      : 'text-white'
                  }`}
                  onClick={() => setMobileDropdownOpen(mobileDropdownOpen === 'POLICIES' ? null : 'POLICIES')}
                >
                  <span>POLICIES</span>
                  <svg 
                    className={`w-4 h-4 transition-transform duration-200 ${mobileDropdownOpen === 'POLICIES' ? 'rotate-180' : ''}`}
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {mobileDropdownOpen === 'POLICIES' && (
                  <div className="ml-4 mt-2 space-y-1 bg-white/10 rounded-lg p-2">
                    <a href="/POLICIES/Policy%20of%20the%20college" className="block text-white/90 hover:text-[#FFAE50] py-2 px-3 text-xs font-medium transition-colors duration-200 rounded hover:bg-[#FFAE50]/20">Policies of the College</a>
                  </div>
                )}
              </div>

            </div>
          </div>
        )}

        {/* Mobile/Tablet Navigation - Enhanced Responsive Design */}
        <nav className="xl:hidden hidden">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-1 p-2">
            {/* Home - Active Tab */}
            <a href="#" className="bg-[#FFAE50] hover:from-[#B6862C] hover:to-[#FFAE50] py-2 sm:py-3 md:py-3 lg:py-4 px-1 text-center shadow-md hover:shadow-lg transition-all duration-300 group rounded">
              <div className="flex flex-col items-center justify-center space-y-0.5">
                <span className="text-white font-semibold text-xs sm:text-sm md:text-sm lg:text-base  transition-all duration-300 whitespace-nowrap">HOME</span>
              </div>
            </a>
            
            {/* About Us */}
            <a href="#" className="bg-gradient-to-r from-[#234E70] to-[#0097B2] hover:from-[#FFAE50] hover:to-[#B6862C] py-3 px-1 text-center transition-all duration-300 group rounded">
              <div className="flex flex-col items-center justify-center space-y-0.5">
                <span className="text-white font-semibold text-xs  transition-colors duration-300 whitespace-nowrap">ABOUT</span>
              </div>
            </a>
            
            {/* Administration */}
            <a href="#" className="bg-gradient-to-r from-[#234E70] to-[#0097B2] hover:from-[#FFAE50] hover:to-[#B6862C] py-3 px-1 text-center transition-all duration-300 group rounded">
              <div className="flex flex-col items-center justify-center space-y-0.5">
                <span className="text-white font-semibold text-xs  transition-colors duration-300 whitespace-nowrap">ADMIN</span>
              </div>
            </a>
            
            {/* Departmental Profile */}
            <a href="#" className="bg-gradient-to-r from-[#234E70] to-[#0097B2] hover:from-[#FFAE50] hover:to-[#B6862C] py-3 px-1 text-center transition-all duration-300 group rounded">
              <div className="flex flex-col items-center justify-center space-y-0.5">
                <span className="text-white font-semibold text-xs  transition-colors duration-300 whitespace-nowrap">DEPT</span>
              </div>
            </a>
            
            {/* Examination */}
            <a href="#" className="bg-gradient-to-r from-[#234E70] to-[#0097B2] hover:from-[#FFAE50] hover:to-[#B6862C] py-3 px-1 text-center transition-all duration-300 group rounded">
              <div className="flex flex-col items-center justify-center space-y-0.5">
                <span className="text-white font-semibold text-xs  transition-colors duration-300 whitespace-nowrap">EXAM</span>
              </div>
            </a>
            
            {/* Research */}
            <a href="#" className="bg-gradient-to-r from-[#234E70] to-[#0097B2] hover:from-[#FFAE50] hover:to-[#B6862C] py-3 px-1 text-center transition-all duration-300 group rounded">
              <div className="flex flex-col items-center justify-center space-y-0.5">
                <span className="text-white font-semibold text-xs  transition-colors duration-300 whitespace-nowrap">RESEARCH</span>
              </div>
            </a>
            
            {/* IQAC/NAAC */}
            <a href="#" className="bg-gradient-to-r from-[#234E70] to-[#0097B2] hover:from-[#FFAE50] hover:to-[#B6862C] py-3 px-1 text-center transition-all duration-300 group rounded">
              <div className="flex flex-col items-center justify-center space-y-0.5">
                <span className="text-white font-semibold text-xs  transition-colors duration-300 whitespace-nowrap">IQAC</span>
              </div>
            </a>
            
            {/* Feedback */}
            <a href="#" className="bg-gradient-to-r from-[#234E70] to-[#0097B2] hover:from-[#FFAE50] hover:to-[#B6862C] py-3 px-1 text-center transition-all duration-300 group rounded">
              <div className="flex flex-col items-center justify-center space-y-0.5">
                <span className="text-white font-semibold text-xs  transition-colors duration-300 whitespace-nowrap">FEEDBACK</span>
              </div>
            </a>
            
            {/* Policies */}
            <a href="#" className="bg-gradient-to-r from-[#234E70] to-[#0097B2] hover:from-[#FFAE50] hover:to-[#B6862C] py-3 px-1 text-center transition-all duration-300 group rounded">
              <div className="flex flex-col items-center justify-center space-y-0.5">
                <span className="text-white font-semibold text-xs  transition-colors duration-300 whitespace-nowrap">POLICIES</span>
              </div>
            </a>
          </div>
        </nav>
  
        </div>
      </header>
    );
  }
  