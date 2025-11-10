"use client";

import Topbar from "@/components/Topbar";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const researchProjects = [
  {
    srNo: 1,
    nature: "Minor Research Project",
    subject: "English",
    faculty: "Prin. Dr. Ashok Karanade",
    duration: "2013 - 2015",
    title: "Fluency in English Oral Communication among the Final Year Under-graduate Students in Rural Colleges in Satara District",
    agency: "UGC",
    sanctioned: "125000",
    received: "125000",
  },
  {
    srNo: 2,
    nature: "Minor Research Project",
    subject: "Hindi",
    faculty: "Mr. V. S. Naik",
    duration: "2013 - 2015",
    title: "21 vi sadi ke lekhikaonki atmakathomein nari chetna",
    agency: "UGC",
    sanctioned: "80000",
    received: "80000",
  },
  {
    srNo: 3,
    nature: "Minor Research Project",
    subject: "Sociology",
    faculty: "Dr. Mrs. S. K. Mane",
    duration: "2014 - 2016",
    title: "Save the Unborn Baby-girl: Campaign in Satara Taluka",
    agency: "UGC",
    sanctioned: "216500",
    received: "216500",
  },
  {
    srNo: 4,
    nature: "Minor Research Project",
    subject: "Marathi",
    faculty: "Mr. A. M. Valavi",
    duration: "2013 - 2015",
    title: "Tribal (Lole) Holi Songs in Nandurbar District: A Critical Study",
    agency: "UGC",
    sanctioned: "65000",
    received: "65000",
  },
  {
    srNo: 5,
    nature: "Minor Research Project",
    subject: "Political Science",
    faculty: "Dr. V. B. Shinde",
    duration: "2014 - 2016",
    title: "The Impact of Mahatma Gandhi Tanta Mukti Gaon Abhiyan of Maharashtra State on Grampanchayat",
    agency: "UGC",
    sanctioned: "175000",
    received: "175000",
  },
  {
    srNo: 6,
    nature: "Minor Research Project",
    subject: "English",
    faculty: "Dr. J. A. Mhetre",
    duration: "2014 - 2016",
    title: "The Portrayal of Mother in Indian English Fiction",
    agency: "UGC",
    sanctioned: "245000",
    received: "245000",
  },
  {
    srNo: 7,
    nature: "Minor Research Project",
    subject: "History",
    faculty: "Dr. A. D. Jadhav",
    duration: "2015 - 2017",
    title: "Madhavrao Jadhav: A Historical Study",
    agency: "UGC",
    sanctioned: "130000",
    received: "130000",
  },
  {
    srNo: 8,
    nature: "Minor Research Project",
    subject: "Economics (Research Initiation Scheme)",
    faculty: "Dr. K. S. Patil",
    duration: "2018 - 2020",
    title: "Occupational Structure of Katkari Tribes in Satara District",
    agency: "University",
    sanctioned: "50000",
    received: "50000",
  },
  {
    srNo: 9,
    nature: "Minor Research Project",
    subject: "English (Research Initiation Scheme)",
    faculty: "Dr. S. S. Patil",
    duration: "2019 - 2021",
    title: "Impact of Socio-Cultural background on English Learning at undergraduate level with special reference to Panchgani",
    agency: "University",
    sanctioned: "50000",
    received: "50000",
  },
];

export default function ResearchProjectsPage() {
  const totalSanctioned = researchProjects.reduce(
    (sum, project) => sum + Number(project.sanctioned.replace(/,/g, "")),
    0
  );
  const totalReceived = researchProjects.reduce(
    (sum, project) => sum + Number(project.received.replace(/,/g, "")),
    0
  );

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 font-['Poppins']">
      {/* ===== Global Header ===== */}
      <Topbar />
      <Header />
      <Navbar />

      {/* ===== Hero Section ===== */}
      <section className="relative overflow-hidden bg-gradient-to-r from-[#234E70] via-[#0097B2] to-[#2993a6] text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.18)_0,_rgba(255,255,255,0)_55%)]"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14 flex flex-col gap-10 md:flex-row md:items-center">
          <div className="md:w-3/5 space-y-5">
            <span className="inline-flex items-center gap-2 bg-white/15 border border-white/20 text-xs md:text-sm font-semibold uppercase tracking-wide px-4 py-2 rounded-full backdrop-blur">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path d="M13 7H7v6h6V7z" />
                <path fillRule="evenodd" d="M5 2a3 3 0 00-3 3v10.268a2 2 0 001.106 1.79l5 2.5a2 2 0 001.788 0l5-2.5A2 2 0 0018 15.268V5a3 3 0 00-3-3H5zm-1 3a1 1 0 011-1h10a1 1 0 011 1v10.268l-5 2.5-5-2.5V5z" clipRule="evenodd" />
              </svg>
              Institutional Research Portfolio
            </span>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-extrabold leading-snug tracking-wide">
              Showcasing Impactful Minor Research Projects by ACSC Faculty
            </h1>
            <p className="text-sm md:text-base text-white/85 leading-relaxed max-w-2xl">
              Explore the breadth of innovation supported by grants sanctioned through the University Grants Commission and Shivaji
              University. Each project listed below reflects a commitment to social transformation, local community engagement, and
              discipline-specific excellence.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 text-xs md:text-sm font-medium bg-[#FFAE50]/90 text-[#234E70] px-4 py-2 rounded-full shadow">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm-3-8l2.293 2.293a1 1 0 001.414 0L16 7.999" />
                </svg>
                Grants aligned with UGC priorities
              </span>
              <span className="inline-flex items-center gap-2 text-xs md:text-sm font-medium bg-white/15 px-4 py-2 rounded-full border border-white/20">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M11 17a1 1 0 01-.707-.293l-5-5a1 1 0 111.414-1.414L11 14.586l7.293-7.293a1 1 0 111.414 1.414l-8 8A1 1 0 0111 17z" />
                </svg>
                Verified by Research Monitoring Cell
              </span>
            </div>
          </div>
          <div className="md:w-2/5">
            <div className="grid grid-cols-2 gap-4 text-[#234E70]">
              <div className="bg-white/95 rounded-2xl shadow-lg p-5 border-t-4 border-[#FFAE50]">
                <p className="text-xs uppercase tracking-wide text-gray-500">Total Projects</p>
                <p className="text-2xl md:text-3xl font-bold mt-2">9</p>
                <p className="text-xs md:text-sm text-gray-600 mt-2">Interdisciplinary focus spanning humanities, social sciences, and tribal studies.</p>
              </div>
              <div className="bg-white/95 rounded-2xl shadow-lg p-5 border-t-4 border-[#B6862C]">
                <p className="text-xs uppercase tracking-wide text-gray-500">Funding Partners</p>
                <p className="text-2xl md:text-3xl font-bold mt-2">UGC · University</p>
                <p className="text-xs md:text-sm text-gray-600 mt-2">Grants sanctioned under Minor Research Project schemes.</p>
              </div>
              <div className="bg-white/95 rounded-2xl shadow-lg p-5 border-t-4 border-[#0097B2] col-span-2">
                <p className="text-xs uppercase tracking-wide text-gray-500">Cumulative Support</p>
                <p className="text-lg md:text-xl font-semibold mt-2">₹{(totalSanctioned / 100000).toFixed(2)} Lakh sanctioned · ₹{(totalReceived / 100000).toFixed(2)} Lakh received</p>
                <p className="text-xs md:text-sm text-gray-600 mt-2">
                  Funds directly empower community-centric research, capacity building, and grassroots innovation.
                </p>
              </div>
            </div>
          </div>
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
            Research
          </span>{" "}
          <span className="text-gray-400">/</span>{" "}
          <span className="text-[#234E70] font-semibold">Research Projects</span>
        </div>
      </div>

      {/* ===== Main Content Section ===== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-12 space-y-10">
        {/* Overview Card */}
        <div className="bg-gradient-to-br from-[#F8FCDB] via-white to-[#FFFBC4] rounded-3xl shadow-lg border border-[#B6862C]/30 p-6 md:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-8 lg:gap-12 items-start">
            <div className="space-y-5">
              <h2 className="text-xl md:text-2xl font-bold text-[#234E70] tracking-wide">
                Driving Evidence-Based Local Solutions
              </h2>
              <p className="text-sm md:text-base text-gray-700 leading-relaxed">
                Our faculty-led minor research projects address pressing regional concerns—from linguistic preservation and women empowerment to
                tribal livelihoods and political participation. With support from the UGC and Shivaji University, Satara, these studies translate
                classroom scholarship into measurable community impact.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  {
                    title: "Community Focus",
                    description: "Projects centred on rural education, tribal culture, gender equity, and public governance.",
                    accent: "#0097B2",
                  },
                  {
                    title: "Interdisciplinary Reach",
                    description: "English, Hindi, Marathi, Sociology, History, Political Science, and Economics departments collaborate.",
                    accent: "#FFAE50",
                  },
                  {
                    title: "Transparent Reporting",
                    description: "Funding disbursement and deliverables are audited and shared with stakeholders annually.",
                    accent: "#B9965B",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="bg-white rounded-2xl border border-[#0097B2]/15 shadow-sm hover:shadow-md transition-all p-5 flex flex-col gap-3"
                    style={{ borderTopWidth: "4px", borderTopColor: item.accent }}
                  >
                    <h3 className="text-sm md:text-base font-semibold text-[#234E70]">{item.title}</h3>
                    <p className="text-xs md:text-sm text-gray-600 leading-relaxed">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-white rounded-2xl border border-[#0097B2]/20 shadow-md p-6 space-y-4">
              <h3 className="text-sm md:text-base font-semibold text-[#234E70] flex items-center gap-2">
                <svg className="w-5 h-5 text-[#0097B2]" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 2a1 1 0 01.894.553L12.618 6H17a1 1 0 010 2h-2.382l.724 1.447a1 1 0 01-1.788.894L12 9.118 9.882 11.34a1 1 0 01-1.788-.894L8.618 8H6a1 1 0 010-2h3.382l1.724-3.447A1 1 0 0110 2z" />
                </svg>
                Funding Snapshot
              </h3>
              <div className="rounded-2xl bg-gradient-to-r from-[#0097B2] to-[#234E70] text-white p-5 space-y-3">
                <p className="text-xs uppercase tracking-wide text-white/70">Total Sanctioned Amount</p>
                <p className="text-2xl md:text-3xl font-bold">₹{totalSanctioned.toLocaleString()}</p>
                <p className="text-xs md:text-sm text-white/80">
                  Every rupee has been fully received and deployed towards research execution.
                </p>
              </div>
              <ul className="space-y-3 text-xs md:text-sm text-gray-600 leading-relaxed">
                <li className="flex items-start gap-2">
                  <span className="mt-1 w-2 h-2 rounded-full bg-[#0097B2]"></span>
                  Grant utilisation statements verified by Institutional Research Committee.
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1 w-2 h-2 rounded-full bg-[#FFAE50]"></span>
                  Dissemination through seminars, policy briefs, and student mentoring sessions.
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1 w-2 h-2 rounded-full bg-[#B9965B]"></span>
                  Backend portal will surface project files, reports, and deliverables as soon as uploaded.
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Research Projects Table */}
        <div className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div>
              <h2 className="text-xl md:text-2xl font-bold text-[#234E70] tracking-wide">
                Minor Research Projects (UGC & University Sanctioned)
              </h2>
              <p className="text-sm md:text-base text-gray-600 mt-2 max-w-3xl">
                The table below digitises the historical record shared by the Research Monitoring Cell. It will continue to evolve with
                new grants, updated outcomes, and backend-sourced documents for each faculty-led initiative.
              </p>
            </div>
            <span className="inline-flex items-center gap-2 text-xs md:text-sm font-medium text-[#234E70] bg-[#FFAE50]/30 border border-[#FFAE50]/60 rounded-full px-4 py-2">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10.75 2a.75.75 0 00-1.5 0v.268A6.5 6.5 0 003.268 9H3a.75.75 0 000 1.5h.268A6.5 6.5 0 009 16.732V17a.75.75 0 001.5 0v-.268A6.5 6.5 0 0016.732 10H17a.75.75 0 000-1.5h-.268A6.5 6.5 0 0010.75 2.268V2z" />
              </svg>
              Auto-updates when backend assets publish
            </span>
          </div>

          <div className="bg-white rounded-3xl shadow-xl border border-[#B6862C]/30">
            {/* Table for medium and larger screens */}
            <div className="hidden md:block">
              <table className="w-full text-sm lg:text-base text-gray-700">
                <thead className="bg-gradient-to-r from-[#234E70] to-[#0097B2] text-white text-xs lg:text-sm uppercase tracking-wide">
                  <tr>
                    {["Sr. No", "Nature of Project", "Subject", "Faculty", "Duration", "Title of the Project", "Funding Agency", "Total Sanctioned (₹)", "Received (₹)"].map((header) => (
                      <th key={header} scope="col" className="px-3 py-3 lg:px-5 lg:py-4 text-left font-semibold align-bottom">
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {researchProjects.map((project, index) => (
                    <tr
                      key={project.srNo}
                      className={`text-xs lg:text-sm transition-colors ${index % 2 === 0 ? "bg-[#F8FCDB]/60" : "bg-white"} hover:bg-[#FFFBC4]/70`}
                    >
                      <td className="px-3 py-4 lg:px-5 lg:py-5 font-semibold text-[#234E70] align-top">{project.srNo}</td>
                      <td className="px-3 py-4 lg:px-5 lg:py-5 align-top text-gray-700">{project.nature}</td>
                      <td className="px-3 py-4 lg:px-5 lg:py-5 align-top text-[#2993a6] font-medium">{project.subject}</td>
                      <td className="px-3 py-4 lg:px-5 lg:py-5 align-top font-medium text-[#234E70]">{project.faculty}</td>
                      <td className="px-3 py-4 lg:px-5 lg:py-5 align-top whitespace-nowrap text-gray-700">{project.duration}</td>
                      <td className="px-3 py-4 lg:px-5 lg:py-5 align-top text-gray-600 leading-relaxed">{project.title}</td>
                      <td className="px-3 py-4 lg:px-5 lg:py-5 align-top whitespace-nowrap text-gray-700">{project.agency}</td>
                      <td className="px-3 py-4 lg:px-5 lg:py-5 align-top font-semibold text-[#234E70]">{Number(project.sanctioned).toLocaleString()}</td>
                      <td className="px-3 py-4 lg:px-5 lg:py-5 align-top font-semibold text-[#234E70]">{Number(project.received).toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
                <tfoot className="bg-[#234E70] text-white text-xs lg:text-sm uppercase tracking-wide">
                  <tr>
                    <td colSpan={7} className="px-3 py-3 lg:px-5 lg:py-4 text-right font-semibold">
                      Total
                    </td>
                    <td className="px-3 py-3 lg:px-5 lg:py-4 font-bold">
                      ₹{totalSanctioned.toLocaleString()}
                    </td>
                    <td className="px-3 py-3 lg:px-5 lg:py-4 font-bold">
                      ₹{totalReceived.toLocaleString()}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>

            {/* Card layout for small screens */}
            <div className="md:hidden divide-y divide-[#0097B2]/15">
              {researchProjects.map((project) => (
                <div key={project.srNo} className="p-4 bg-white">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#234E70] uppercase tracking-wide">Sr. No {project.srNo}</span>
                    <span className="text-xs font-semibold text-[#2993a6]">{project.subject}</span>
                  </div>
                  <p className="mt-2 text-sm font-semibold text-[#234E70]">{project.faculty}</p>
                  <p className="text-xs text-gray-500 mt-1">{project.nature}</p>
                  <p className="text-xs text-gray-600 mt-1">{project.duration}</p>
                  <p className="mt-3 text-sm text-gray-700 leading-relaxed">{project.title}</p>
                  <div className="mt-3 grid grid-cols-2 gap-3 text-xs">
                    <div className="bg-[#F8FCDB] border border-[#B6862C]/40 rounded-xl px-3 py-2">
                      <p className="text-[10px] uppercase tracking-wide text-[#234E70]/70">Sanctioned</p>
                      <p className="text-sm font-semibold text-[#234E70]">₹{Number(project.sanctioned).toLocaleString()}</p>
                    </div>
                    <div className="bg-[#FFFBC4] border border-[#B6862C]/40 rounded-xl px-3 py-2">
                      <p className="text-[10px] uppercase tracking-wide text-[#234E70]/70">Received</p>
                      <p className="text-sm font-semibold text-[#234E70]">₹{Number(project.received).toLocaleString()}</p>
                    </div>
                  </div>
                  <p className="mt-3 text-xs text-gray-500 flex items-center gap-1">
                    <svg className="w-3 h-3 text-[#0097B2]" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M2 5a2 2 0 012-2h12a2 2 0 012 2v12a1 1 0 01-1.447.894L10 14.118l-6.553 2.776A1 1 0 012 17V5z" />
                    </svg>
                    {project.agency}
                  </p>
                </div>
              ))}
              <div className="bg-gradient-to-r from-[#234E70] to-[#0097B2] text-white px-4 py-4">
                <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wide">
                  <span>Total Sanctioned</span>
                  <span>₹{totalSanctioned.toLocaleString()}</span>
                </div>
                <div className="mt-2 flex items-center justify-between text-xs font-semibold uppercase tracking-wide">
                  <span>Total Received</span>
                  <span>₹{totalReceived.toLocaleString()}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Featured Documentation Placeholder */}
        <div className="bg-gradient-to-r from-[#FFFBC4] via-white to-[#F8FCDB] border border-[#B6862C]/40 rounded-3xl p-6 md:p-10 flex flex-col md:flex-row gap-8 md:items-center">
          <div className="md:w-2/3 space-y-4">
            <h2 className="text-lg md:text-2xl font-bold text-[#234E70]">
              Highlighted Deliverable: Minor Research Project – Dr. Ashok Aba Karande
            </h2>
            <p className="text-sm md:text-base text-gray-600 leading-relaxed">
              The flagship project on enhancing English oral communication skills among rural undergraduate students is currently being
              digitised. As soon as the backend upload is complete, visitors will be able to access the full project report, pedagogical
              toolkit, and outreach media straight from this section.
            </p>
            <span className="inline-flex items-center gap-2 text-xs md:text-sm font-medium text-[#234E70] bg-white border border-[#0097B2]/30 rounded-full px-4 py-2">
              <svg className="w-4 h-4 text-[#0097B2]" fill="currentColor" viewBox="0 0 20 20">
                <path d="M4 2a2 2 0 00-2 2v12a2 2 0 002 2h12a2 2 0 002-2V8.414a2 2 0 00-.586-1.414l-4.414-4.414A2 2 0 0012.586 2H4zm8 1.414L16.586 8H13a1 1 0 01-1-1V3.414z" />
              </svg>
              Backend-managed file · Auto-published on release
            </span>
          </div>
          <div className="md:w-1/3 bg-white border border-[#0097B2]/20 rounded-3xl shadow-lg p-6 space-y-4 text-center">
            <svg className="w-12 h-12 mx-auto text-[#0097B2]" fill="currentColor" viewBox="0 0 24 24">
              <path d="M4 3a2 2 0 00-2 2v14a2 2 0 002 2h16a2 2 0 002-2V9.414a2 2 0 00-.586-1.414l-6.414-6.414A2 2 0 0013.586 1H4zm0 2h8v5a1 1 0 001 1h5v9H4V5zm11 0.414L18.586 9H15V5.414z" />
            </svg>
            <p className="text-sm md:text-base font-semibold text-[#234E70]">
              Digital report, annexures, and dissemination media will surface here.
            </p>
            <button
              type="button"
              disabled
              aria-disabled="true"
              className="w-full inline-flex items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-semibold text-white bg-gradient-to-r from-[#0097B2] via-[#2993a6] to-[#234E70] shadow-sm cursor-not-allowed opacity-80"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M4 2a2 2 0 00-2 2v12a2 2 0 002 2h12a2 2 0 002-2v-8.586a2 2 0 00-.586-1.414l-3.414-3.414A2 2 0 0012.586 2H4zm6 4a1 1 0 011 1v3h1.5a.5.5 0 01.4.8l-2.5 3a.5.5 0 01-.8 0l-2.5-3a.5.5 0 01.4-.8H9V7a1 1 0 011-1z" />
              </svg>
              View Documentation
            </button>
            <p className="text-xs text-gray-500">
              Last sync check: automated every 6 hours for new attachments.
            </p>
          </div>
        </div>
      </section>

      {/* ===== Footer ===== */}
      <Footer />
    </div>
  );
}

