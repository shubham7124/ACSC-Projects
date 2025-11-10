"use client";

import RecentActivities from "./RecentActivities";
import Downloads from "./Downloads";
import ScrollAnimation from "./ScrollAnimation";
import Link from "next/link";

export default function RecentActivitiesDownloadsSection() {
  return (
    <section className="pb-4 sm:pb-5 md:pb-6 lg:pb-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 md:gap-6">
        
        {/* Left Sidebar - Static Content Section */}
        <ScrollAnimation direction="fadeRight" delay={100} duration={900} className="lg:col-span-3">
          <div className="bg-gradient-to-br from-[#E6F3FF] via-[#F0F7FF] to-[#E6F3FF] rounded-xl shadow-lg border border-gray-200 p-6 sm:p-8 h-full flex flex-col relative overflow-hidden">
            {/* Decorative Background Elements */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#0097B2]/10 to-transparent rounded-full blur-2xl"></div>
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-[#FFAE50]/10 to-transparent rounded-full blur-xl"></div>
            
            <div className="relative z-10 flex flex-col h-full">
              {/* Main Heading */}
              <div className="mb-6">
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#234E70] mb-3 uppercase tracking-tight">
                  Campus Life & Resources
                </h2>
                
                {/* Decorative Separator */}
                <div className="relative w-full h-1 mb-4">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#0097B2] to-transparent opacity-60"></div>
                  <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-[#FFAE50] rounded-full shadow-lg"></div>
                </div>
              </div>

              {/* Description */}
              <div className="mb-6 flex-1">
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Stay updated with our latest campus activities, events, and access important documents and resources for your academic journey.
                </p>
                
                {/* Stats or Highlights */}
                <div className="space-y-3 mt-6">
                  <div className="flex items-center space-x-3 p-3 bg-white/60 rounded-lg backdrop-blur-sm border border-gray-200/50">
                    <div className="w-10 h-10 bg-gradient-to-br from-[#0097B2] to-[#234E70] rounded-lg flex items-center justify-center flex-shrink-0">
                      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600">Recent Activities</p>
                      <p className="text-sm font-semibold text-[#234E70]">Live Updates</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3 p-3 bg-white/60 rounded-lg backdrop-blur-sm border border-gray-200/50">
                    <div className="w-10 h-10 bg-gradient-to-br from-[#FFAE50] to-[#B6862C] rounded-lg flex items-center justify-center flex-shrink-0">
                      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600">Downloads</p>
                      <p className="text-sm font-semibold text-[#234E70]">Quick Access</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Call to Action Button */}
              <div className="mt-auto">
                <Link 
                  href="/activities"
                  className="block w-full bg-gradient-to-r from-[#0097B2] to-[#234E70] hover:from-[#007A9B] hover:to-[#1a3d56] text-white text-center px-6 py-3 rounded-lg font-semibold text-sm sm:text-base transition-all duration-300 shadow-md hover:shadow-lg transform hover:scale-105 uppercase tracking-wide"
                >
                  Explore More
                </Link>
              </div>
            </div>
          </div>
        </ScrollAnimation>

        {/* Right Side - Dynamic Content Section */}
        <div className="lg:col-span-9 space-y-4 sm:space-y-5 md:space-y-6">
          
          {/* Recent Activities - Top Section */}
          <ScrollAnimation direction="slideLeft" delay={150} duration={900}>
            <div className="h-[400px] sm:h-[450px] md:h-[500px]">
              <RecentActivities />
            </div>
          </ScrollAnimation>
          
          {/* Downloads - Bottom Section */}
          <ScrollAnimation direction="slideRight" delay={200} duration={900}>
            <div className="h-[400px] sm:h-[450px] md:h-[500px]">
              <Downloads />
            </div>
          </ScrollAnimation>
          
        </div>

      </div>
    </section>
  );
}
