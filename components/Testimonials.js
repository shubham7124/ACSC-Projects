"use client";

import React from 'react';
import ScrollAnimation from './ScrollAnimation';

// Testimonials data
const testimonials = [
    {
      id: 1,
      name: "Priya Sharma",
      role: "B.Sc. Computer Science, Class of 2023",
      image: "/testimonial1.jpg",
      rating: 5,
      quote: "ACSC has been a transformative journey for me. The faculty's dedication and the state-of-the-art facilities helped me excel in my studies. The college not only provided academic excellence but also nurtured my overall personality development.",
      highlight: "Excellent faculty and infrastructure"
    },
    {
      id: 2,
      name: "Rahul Patil",
      role: "B.Com, Class of 2022",
      image: "/testimonial2.jpg",
      rating: 5,
      quote: "My experience at Arts, Commerce and Science College was exceptional. The practical learning approach and industry connections prepared me well for my career. The placement cell provided excellent opportunities, and I'm now working with a leading firm.",
      highlight: "Great placement opportunities"
    },
    {
      id: 3,
      name: "Sneha Deshmukh",
      role: "B.A. English, Class of 2024",
      image: "/testimonial3.jpg",
      rating: 5,
      quote: "The college atmosphere is welcoming and inclusive. The faculty members are approachable and always ready to help. The various extracurricular activities and cultural events made my college life memorable and enriching.",
      highlight: "Inclusive and supportive environment"
    },
    {
      id: 4,
      name: "Amit Kumar",
      role: "B.Sc. Physics, Class of 2023",
      image: "/testimonial4.jpg",
      rating: 5,
      quote: "The research opportunities and lab facilities at ACSC are outstanding. The professors encouraged critical thinking and research, which helped me secure admission to a prestigious university for my Master's degree.",
      highlight: "Outstanding research facilities"
    },
    {
      id: 5,
      name: "Kavita More",
      role: "B.Com, Class of 2021",
      image: "/testimonial5.jpg",
      rating: 5,
      quote: "ACSC provided me with a perfect blend of academic rigor and practical skills. The NAAC A+ accreditation reflects the quality of education. I'm grateful for the mentorship and guidance that shaped my career path.",
      highlight: "Quality education with NAAC A+"
    },
    {
      id: 6,
      name: "Vikram Singh",
      role: "B.A. History, Class of 2022",
      image: "/testimonial6.jpg",
      rating: 5,
      quote: "The college's commitment to holistic development is remarkable. From academic excellence to sports and cultural activities, ACSC offers everything a student needs to grow. The alumni network is strong and supportive.",
      highlight: "Holistic development approach"
    }
  ];

export default function Testimonials() {
  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <svg
        key={index}
        className={`w-4 h-4 ${
          index < rating ? 'text-[#FFAE50]' : 'text-gray-300'
        }`}
        fill="currentColor"
        viewBox="0 0 20 20"
      >
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ));
  };

  // Duplicate testimonials for seamless loop
  const duplicatedTestimonials = [...testimonials, ...testimonials];

  return (
    <section className="relative w-full py-12 sm:py-16 md:py-20 lg:py-24 bg-white">
      {/* Subtle Static Background Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#F8FCDB]/10 via-[#FFFBC4]/5 to-[#E6F3FF]/10"></div>
      <div className="absolute inset-0">
        {/* Very Subtle Decorative Lines */}
        <div className="absolute top-20 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#0097B2]/3 to-transparent"></div>
        <div className="absolute bottom-20 right-0 w-full h-px bg-gradient-to-l from-transparent via-[#FFAE50]/3 to-transparent"></div>
      </div>

      {/* Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
        {/* Section Header */}
        <ScrollAnimation direction="fadeUp" delay={100} duration={800}>
          <div className="text-center mb-10 sm:mb-12 md:mb-16">
            <div className="inline-flex items-center space-x-3 mb-4">
              <div className="h-1 w-12 sm:w-16 bg-gradient-to-r from-[#0097B2] to-[#FFAE50] rounded-full"></div>
              <div className="bg-gradient-to-r from-[#0097B2] to-[#234E70] p-2 rounded-lg">
                <svg className="w-6 h-6 sm:w-8 sm:h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
                </svg>
              </div>
              <div className="h-1 w-12 sm:w-16 bg-gradient-to-l from-[#0097B2] to-[#FFAE50] rounded-full"></div>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#234E70] mb-4">
              What Our Students Say
            </h2>
            <p className="text-gray-700 text-sm sm:text-base md:text-lg max-w-2xl mx-auto">
              Hear from our alumni and students about their transformative journey at ACSC
            </p>
          </div>
        </ScrollAnimation>

        {/* Horizontal Scrolling Testimonials */}
        <div className="relative overflow-hidden py-4">
          {/* Gradient Fade Effects on Sides */}
          <div className="absolute left-0 top-0 bottom-0 w-20 sm:w-32 md:w-40 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"></div>
          <div className="absolute right-0 top-0 bottom-0 w-20 sm:w-32 md:w-40 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"></div>

          {/* Scrolling Container */}
          <div className="flex gap-6 sm:gap-8 lg:gap-10 animate-scroll-testimonials w-fit">
            {duplicatedTestimonials.map((testimonial, index) => (
              <div
                key={`${testimonial.id}-${index}`}
                className="flex-shrink-0 w-[85vw] sm:w-[45vw] md:w-[400px] lg:w-[450px]"
              >
                <div className="relative group bg-white rounded-xl shadow-lg border border-gray-200 p-6 sm:p-8 h-full flex flex-col transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 hover:border-[#0097B2]/50">
                  {/* Quote Icon */}
                  <div className="absolute top-4 right-4 opacity-10 group-hover:opacity-20 transition-opacity">
                    <svg className="w-16 h-16 text-[#0097B2]" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.996 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.984zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                    </svg>
                  </div>

                  {/* Rating Stars */}
                  <div className="flex items-center space-x-1 mb-4">
                    {renderStars(testimonial.rating)}
                  </div>

                  {/* Testimonial Quote */}
                  <div className="flex-1 mb-6">
                    <p className="text-gray-700 text-sm sm:text-base leading-relaxed italic mb-4">
                      "{testimonial.quote}"
                    </p>
                    <div className="inline-block bg-gradient-to-r from-[#0097B2]/10 to-[#FFAE50]/10 px-3 py-1 rounded-full">
                      <span className="text-xs sm:text-sm font-semibold text-[#234E70]">
                        {testimonial.highlight}
                      </span>
                    </div>
                  </div>

                  {/* Author Info */}
                  <div className="flex items-center space-x-4 pt-4 border-t border-gray-200">
                    {/* Profile Image */}
                    <div className="relative">
                      <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-gradient-to-br from-[#0097B2] to-[#234E70] flex items-center justify-center text-white font-bold text-lg shadow-md ring-2 ring-white ring-offset-2 ring-offset-gray-50">
                        {testimonial.name.charAt(0)}
                      </div>
                      <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-[#FFAE50] rounded-full border-2 border-white flex items-center justify-center">
                        <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                    </div>

                    {/* Name and Role */}
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm sm:text-base font-bold text-[#234E70] truncate">
                        {testimonial.name}
                      </h4>
                      <p className="text-xs sm:text-sm text-[#0097B2] font-medium truncate">
                        {testimonial.role}
                      </p>
                    </div>
                  </div>

                  {/* Decorative Corner Accent */}
                  <div className="absolute top-0 left-0 w-0 h-0 border-t-[40px] border-l-[40px] border-t-[#0097B2]/10 border-l-transparent rounded-tl-xl"></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Decorative Element */}
        <ScrollAnimation direction="fade" delay={700} duration={800}>
          <div className="mt-12 sm:mt-16 flex justify-center items-center space-x-3">
            <div className="w-2 h-2 bg-[#0097B2] rounded-full"></div>
            <div className="w-24 sm:w-32 h-0.5 bg-gradient-to-r from-[#0097B2] via-[#FFAE50] to-[#0097B2]"></div>
            <div className="w-2 h-2 bg-[#FFAE50] rounded-full"></div>
            <div className="w-24 sm:w-32 h-0.5 bg-gradient-to-l from-[#0097B2] via-[#FFAE50] to-[#0097B2]"></div>
            <div className="w-2 h-2 bg-[#0097B2] rounded-full"></div>
          </div>
        </ScrollAnimation>

        {/* Call to Action */}
        <ScrollAnimation direction="fadeUp" delay={800} duration={800}>
          <div className="mt-10 sm:mt-12 text-center">
            <p className="text-gray-700 text-sm sm:text-base mb-4">
              Join our community of successful graduates
            </p>
            <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-[#0097B2] to-[#234E70] text-white px-6 py-3 rounded-lg font-semibold text-sm sm:text-base shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
              <span>Share Your Story</span>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </div>
          </div>
        </ScrollAnimation>
      </div>
    </section>
  );
}