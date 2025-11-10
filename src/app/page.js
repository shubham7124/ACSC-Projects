"use client";

import { useEffect } from 'react';
import Navbar from "@/components/Navbar";
import Topbar from "@/components/Topbar";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Slideshow from "@/components/Slideshow";
import NewsHighlights from "@/components/NewsHighlights";
import MainContentSection from "@/components/MainContentSection";
import AboutAchievementsSection from "@/components/AboutAchievementsSection";
import ProfileCards from "@/components/ProfileCards";
import RecentActivitiesDownloadsSection from "@/components/RecentActivitiesDownloadsSection";
import LeftSidebar from "@/components/LeftSidebar";
import RightSidebar from "@/components/RightSidebar";
import SectionSeparator from "@/components/SectionSeparator";
import ScrollAnimation from "@/components/ScrollAnimation";
import Testimonials from "@/components/Testimonials";

export default function Home() {
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const { hash } = window.location;
    if (hash === '#quick-navigation') {
      // wait for layout paint
      requestAnimationFrame(() => {
        const el = document.getElementById('quick-navigation');
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    }
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      {/* Header Section */}
      <Topbar />
      <Header />   
      <Navbar />
      
      {/* Hero Section - Wide Layout with No Side Empty Space */}
      <ScrollAnimation direction="fadeUp" delay={0}>
        <section className="w-full pt-4 sm:pt-5 md:pt-6 lg:pt-8 pb-4 sm:pb-5 md:pb-6 lg:pb-8">
          <div className="w-full px-2 sm:px-3 md:px-4 lg:px-6">
            {/* Hero Section Container - Sidebars at edges, slideshow in center */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-4 md:gap-5 lg:gap-6">
              
              {/* Left Sidebar - 2/12 columns positioned at extreme left */}
              <ScrollAnimation direction="slideLeft" delay={150} duration={900} className="lg:col-span-2 order-2 lg:order-1">
                <LeftSidebar />
              </ScrollAnimation>

              {/* Center Slideshow - 8/12 columns (expanded to fill space between sidebars) */}
              <ScrollAnimation direction="zoom" delay={300} duration={1000} className="lg:col-span-8 order-1 lg:order-2">
                <Slideshow />
              </ScrollAnimation>

              {/* Right Sidebar - 2/12 columns positioned at extreme right */}
              <ScrollAnimation direction="slideRight" delay={150} duration={900} className="lg:col-span-2 order-3 lg:order-3">
                <RightSidebar />
              </ScrollAnimation>

            </div>
          </div>
        </section>
      </ScrollAnimation>

      {/* News Highlights Section - Horizontal Ticker Bar */}
      <ScrollAnimation direction="slideLeft" delay={100} duration={900}>
        <section className="pt-4 sm:pt-5 md:pt-6 lg:pt-8 pb-0 sm:pb-1 md:pb-2 lg:pb-3">
          <NewsHighlights />
        </section>
      </ScrollAnimation>
            
      {/* Main Content */}
      <main className="flex-grow bg-gradient-to-br from-[#E6F3FF] via-[#F0F7FF] to-[#E6F3FF] relative overflow-hidden">
        {/* Subtle overlay pattern */}
        <div className="absolute inset-0 opacity-30 pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-[#0097B2]/5 to-transparent"></div>
          <div className="absolute bottom-0 right-0 w-full h-full bg-gradient-to-l from-transparent via-[#FFAE50]/5 to-transparent"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 xl:px-10 2xl:px-12 pt-0 sm:pt-1 md:pt-2 lg:pt-3 pb-4 sm:pb-5 md:pb-6 lg:pb-8">
          
          {/* Main Content Area - Notices, Announcements & Upcoming Events */}
          <ScrollAnimation direction="slideUp" delay={100} duration={1000}>
            <section className="pb-4 sm:pb-5 md:pb-6 lg:pb-8">
              <MainContentSection />
            </section>
          </ScrollAnimation>
          
          
          {/* About & Achievements Section */}
          <ScrollAnimation direction="slideRight" delay={150} duration={1000}>
            <section className="pb-4 sm:pb-5 md:pb-6 lg:pb-8">
              <AboutAchievementsSection />
            </section>
          </ScrollAnimation>
          
        
          {/* Profile Cards - Responsive Grid with Enhanced Spacing */}
          <ScrollAnimation direction="slideDown" delay={200} duration={1000}>
            <section className="pt-4 sm:pt-5 md:pt-6 lg:pt-8">
              <ProfileCards />
            </section>
          </ScrollAnimation>
          
          <ScrollAnimation direction="fade" delay={250} duration={600}>
            <SectionSeparator />
          </ScrollAnimation>
          
          {/* Recent Activities & Downloads Section */}
          <section className="pt-4 sm:pt-5 md:pt-6 lg:pt-8">
            <RecentActivitiesDownloadsSection />
          </section>
          
        </div>
      </main>

      {/* Testimonials Section */}
      <Testimonials />

      {/* Minimal Separator */}
      <ScrollAnimation direction="fade" delay={100}>
        <SectionSeparator />
      </ScrollAnimation>
      
      <ScrollAnimation direction="fadeUp" delay={150}>
        <Footer />
      </ScrollAnimation>
    </div>
  );
}
