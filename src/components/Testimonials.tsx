"use client";


import { useState } from "react";

export default function Testimonials() {
  // 1. Define your reviews dataset inside the component
  const testimonialsData = [
    {
      id: 0,
      name: "Prabil MJ Campper",
      role: "Local Guide",
      avatar: "\imgi_20_t-1.png",
      initials: "P",
      title: "Quickly and Efficiently",
      stars: 5,
      text: "I rented a Toyota Urban Cruiser (self drive) for 3 days. The coordinator Mr. Ayyappa Das was extremely helpful from the time of booking till the vehicle was returned. Very professional. Clean and good condition vehicle.",
    },
    {
      id: 1,
      name: "Trupti Amte",
      role: "Local Guide",
      avatar: null, // Shows fallback initial avatar
      initials: "T",
      title: "Superb Self-Drive Experience",
      stars: 5,
      text: "The delivery and return processes were remarkably fast. Car was absolutely pristine inside and out. Will book again next month!",
    },
    {
      id: 2,
      name: "Sreekumar S",
      role: "Local Guide",
      avatar: "\imgi_22_t-3.png",
      initials: "S",
      title: "Very Dependable Agency",
      stars: 4,
      text: "Extremely clean car fleets and fair policies. Clear terms with zero dynamic hidden fees. Customer service responds in under 5 minutes!",
    },
    {
      id: 3,
      name: "B2K AMRU YT",
      role: "Local Guide",
      avatar: null,
      initials: "B",
      title: "Great Pricing & Execution",
      stars: 4,
      text: "Rented a hatchback for a short weekend trip. The car was fuel-efficient and fully serviced. Excellent experience over all.",
    }
  ];

  // 2. State management for current active testimonial index
  const [activeIndex, setActiveIndex] = useState(0);
  const activeReview = testimonialsData[activeIndex];

  return (
    <section className="w-full max-w-5xl  py-4 md:py-12 ">
       <div className="absolute">
            <img src="\imgi_40_testimonial_bg.4566ce7c7ca0611d (2).png" />
          </div>
      <h2 className="text-3xl font-semibolt text-center text-gray-800 mb-10">Testimonials</h2>

      {/* Main Grid Wrapper */}
      <div className="flex flex-col md:flex-row gap-8 bg-white/40 p-4 md:p-6 rounded-2xl ">
        
        {/* Left Side: Sidebar Selection List */}
        <div className="flex flex-col gap-3 w-full md:w-1/2 ">
          {testimonialsData.map((user) => (
            <div
              key={user.id}
              onClick={() => setActiveIndex(user.id)}
              className={`flex items-center gap-4 p-4 rounded-xl  cursor-pointer border transition-all duration-200 h-28
                ${activeIndex === user.id 
                  ? "bg-white border-gray-200 shadow-sm" 
                  : "border-transparent hover:bg-white hover:border-gray-200 hover:shadow-xs"
                }`}
            >
              {/* Profile Image fallback check */}
              {user.avatar ? (
                <img 
                  src={user.avatar} 
                  alt={user.name} 
                  className="w-20 h-20 rounded-full object-cover  " 
                />
              ) : (
                <div className="w-20 h-20 bg-zinc-600 rounded-full flex items-center justify-center text-white font-bold text-base">
                  {user.initials}
                </div>
              )}
              
              <div>
                <h4 className="font-semibold text-gray-800 text-sm">{user.name}</h4>
                <p className="text-xs text-gray-400 font-medium">{user.role}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Right Side: Active Content Card Display */}
        <div className="flex-1  bg-zinc-50/50 border border-zinc-100/80 rounded-2xl p-8 md:p-12 flex flex-col justify-center min-h-[320px] shadow-2xs">
          <h3 className="text-2xl font-bold text-zinc-800 tracking-tight mb-2">
            {activeReview.title}
          </h3>
          
          {/* Render Rating Stars Dynamically */}
          <div className="flex gap-0.5 text-amber-400 text-lg mb-6">
            {"★".repeat(activeReview.stars)}
            {"☆".repeat(5 - activeReview.stars)}
          </div>
          
          <p className="text-zinc-600 leading-relaxed text-base max-w-2xl">
            {activeReview.text}
          </p>
        </div>

      </div>
    </section>
  );
}