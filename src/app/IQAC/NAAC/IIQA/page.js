"use client";

import Topbar from "@/components/Topbar";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function QualityInitiativesPage() {
  const initiatives = [
    {
      title: "Outcome-Based Education (OBE)",
      description: "Implementation of OBE framework with clearly defined Program Outcomes, Program Specific Outcomes, and Course Outcomes",
      icon: "🎯",
      impact: "Enhanced learning effectiveness and measurable student outcomes"
    },
    {
      title: "ICT Integration in Teaching-Learning",
      description: "Smart classrooms, digital content delivery, online learning platforms, and blended learning approaches",
      icon: "💻",
      impact: "Improved student engagement and accessibility to learning resources"
    },
    {
      title: "Continuous Internal Evaluation (CIE)",
      description: "Regular assessment through assignments, presentations, practical work, and formative evaluations",
      icon: "📝",
      impact: "Better tracking of student progress and timely interventions"
    },
    {
      title: "Faculty Development Programs",
      description: "Workshops, seminars, orientation programs, and training sessions for professional enhancement",
      icon: "👨‍🏫",
      impact: "Updated teaching methodologies and enhanced faculty competencies"
    },
    {
      title: "Research Promotion",
      description: "Research seed money, paper publication support, conference participation, and research mentoring",
      icon: "🔬",
      impact: "Increased research output and academic publications"
    },
    {
      title: "Student Mentoring System",
      description: "Individual mentoring, academic counseling, career guidance, and personal development support",
      icon: "🤝",
      impact: "Improved student performance and holistic development"
    },
    {
      title: "Industry-Academia Collaboration",
      description: "MoUs with industries, guest lectures, internships, and industrial visits",
      icon: "🏭",
      impact: "Enhanced employability and industry-ready graduates"
    },
    {
      title: "Green Campus Initiatives",
      description: "Energy conservation, waste management, water harvesting, and environmental awareness programs",
      icon: "🌱",
      impact: "Sustainable campus and environmental consciousness"
    },
    {
      title: "E-Governance",
      description: "Digital administration, online fee payment, student portal, and automated processes",
      icon: "🖥️",
      impact: "Transparent and efficient administrative processes"
    },
    {
      title: "Extension and Outreach",
      description: "NSS activities, community engagement, social responsibility programs, and rural outreach",
      icon: "🤲",
      impact: "Social impact and community development"
    },
    {
      title: "Library Automation",
      description: "Digital library, e-resources, OPAC, institutional repository, and remote access",
      icon: "📚",
      impact: "Enhanced access to knowledge resources"
    },
    {
      title: "Gender Equity Initiatives",
      description: "Women empowerment programs, gender sensitization, safety measures, and equal opportunities",
      icon: "⚖️",
      impact: "Inclusive and safe learning environment"
    }
  ];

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
            Quality Initiatives
          </h1>
          <p className="text-xs md:text-sm text-gray-100 max-w-2xl mx-auto">
            Institutional Quality Enhancement Measures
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
          <span className="hover:text-[#0097B2] transition-colors cursor-pointer font-medium">
            IQAC/NAAC
          </span>{" "}
          <span className="text-gray-400">/</span>{" "}
          <span className="text-[#234E70] font-semibold">Quality Initiatives</span>
        </div>
      </div>

      {/* ===== Main Content Section ===== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10">
        
        {/* Introduction Card */}
        <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8 mb-8 border-l-4 border-[#0097B2]">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 md:w-14 md:h-14 bg-[#0097B2]/10 rounded-xl flex items-center justify-center text-[#0097B2]">
              <svg className="w-6 h-6 md:w-7 md:h-7" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd"/>
              </svg>
            </div>
            <div>
              <h2 className="text-xl md:text-2xl font-bold text-[#234E70]">
                Quality Enhancement Initiatives
              </h2>
              <p className="text-xs md:text-sm text-[#B6862C] font-semibold">
                Continuous Improvement Measures
              </p>
            </div>
          </div>
          <div className="space-y-3 text-sm md:text-base text-gray-700 leading-relaxed">
            <p>
              Our institution is committed to continuous quality enhancement through various strategic initiatives. These initiatives are designed to improve academic delivery, research output, infrastructure facilities, student support services, and overall institutional effectiveness.
            </p>
            <p>
              Each initiative is carefully planned, implemented, and monitored by the IQAC in collaboration with various departments and stakeholders, ensuring measurable impact on institutional quality.
            </p>
          </div>
        </div>

        {/* Initiatives Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mb-8">
          {initiatives.map((initiative, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-5 shadow-md border-2 border-gray-200 hover:border-[#0097B2] hover:shadow-lg transition-all duration-300"
            >
              <div className="text-4xl mb-3">{initiative.icon}</div>
              <h3 className="text-base md:text-lg font-bold text-[#234E70] mb-2">
                {initiative.title}
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed mb-3">
                {initiative.description}
              </p>
              <div className="pt-3 border-t border-gray-200">
                <p className="text-xs font-semibold text-[#0097B2] mb-1">Impact:</p>
                <p className="text-xs text-gray-600 leading-relaxed">
                  {initiative.impact}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Implementation Framework */}
        <div className="bg-gradient-to-r from-[#F8FCDB] to-[#FFFBC4] rounded-2xl p-6 md:p-8 border-l-4 border-[#B6862C] shadow-lg">
          <div className="flex items-start gap-3 mb-4">
            <div className="w-10 h-10 bg-[#B6862C]/10 rounded-xl flex items-center justify-center text-[#B6862C] flex-shrink-0">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M4 2a1 1 0 011 1v2.101a7.002 7.002 0 0111.601 2.566 1 1 0 11-1.885.666A5.002 5.002 0 005.999 7H9a1 1 0 010 2H4a1 1 0 01-1-1V3a1 1 0 011-1zm.008 9.057a1 1 0 011.276.61A5.002 5.002 0 0014.001 13H11a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0v-2.101a7.002 7.002 0 01-11.601-2.566 1 1 0 01.61-1.276z" clipRule="evenodd"/>
              </svg>
            </div>
            <div className="flex-1">
              <h3 className="text-lg md:text-xl font-bold text-[#234E70] mb-3">
                Implementation Process
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="text-sm font-bold text-[#234E70] mb-2">Planning Phase</h4>
                  <ul className="space-y-1 text-xs text-gray-700">
                    <li className="flex items-start gap-2">
                      <span className="text-[#B6862C]">•</span>
                      <span>Identify quality gaps and improvement areas</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#B6862C]">•</span>
                      <span>Set objectives and success metrics</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#B6862C]">•</span>
                      <span>Allocate resources and responsibilities</span>
                    </li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#234E70] mb-2">Execution & Monitoring</h4>
                  <ul className="space-y-1 text-xs text-gray-700">
                    <li className="flex items-start gap-2">
                      <span className="text-[#B6862C]">•</span>
                      <span>Implement initiatives as per action plan</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#B6862C]">•</span>
                      <span>Regular monitoring and progress tracking</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#B6862C]">•</span>
                      <span>Documentation and impact assessment</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

      </section>

      {/* ===== Footer ===== */}
      <Footer />
    </div>
  );
}

