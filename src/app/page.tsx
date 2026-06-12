import Link from "next/link";
import ServicesSection from "@/components/ServicesSection";
import Testimonials from "@/components/Testimonials";
export default function Home() {


  return (
    <main className="min-h-screen bg-white w-full ">
        <nav className="bg-black text-white px-4 md:px-16 py-4">
        <div className="flex flex-col md:flex-row md:justify-between md:items-center">

          {/* ── MOBILE LAYOUT ── */}
          <div className="flex md:hidden flex-col w-full">

            <div className="flex justify-end w-full">
              <div className="text-sm text-gray-300 text-right leading-6">
                <p>📞 +91 98 95 04 11 11</p>
                <p>🟢 +91 98 95 26 51 11</p>
              </div>
            </div>

            <div className="flex justify-between items-end w-full mt-3">
              <div className="flex flex-col gap-2">
                <img
                  src="/imgi_5_company_logo (1).jpg"
                  alt="Logo"
                  className="w-32 h-auto"
                />
                <img
                  src="/imgi_6_govt.png"
                  alt="Govt Approved"
                  className="w-40 h-auto"
                />
              </div>
              <button className="text-3xl text-white self-end">☰</button>
            </div>

          </div>

          {/* ── DESKTOP LAYOUT ── */}
          <div className="hidden md:flex flex-row items-center gap-6">
            <img
              src="/imgi_5_company_logo (1).jpg"
              alt="Logo"
              className="w-48 h-10"
            />
            <img
              src="/imgi_6_govt.png"
              alt="Govt Approved"
              className="w-60 h-10"
            />
          </div>

          <div className="hidden md:flex flex-col items-end">
            <div className="mb-4 text-xl text-gray-400 text-right">
              <p>📞 +91 98 95 04 11 11</p>
              <p>🟢 +91 98 95 26 51 11</p>
            </div>
            <ul className="flex items-center gap-12 text-xl">
              <li><a href="#">Home</a></li>
              <li><a href="#">About</a></li>
              <li><a href="#">Cars</a></li>
              <li><a href="#">Contact</a></li>
              <li><a href="#">Signin</a></li>
            </ul>
          </div>

        </div>
      </nav>
      {/* Left Message Button */}
      <div className="fixed left-5 bottom-6 z-50">
        <a
          href="#"
          className="w-14 h-14 flex flex-col md:flex-row  items-center justify-center"
        >
          <img
            src="/images.jpg"
            alt="message"
            className="w-14 h-14 object-contain"
          />
        </a>
      </div>
      {/* Right Phone & WhatsApp Buttons */}
      <div className="fixed right-5 bottom-6 flex flex-col gap-4 z-50">
        <a
          href="tel:+919999999999"
          className="w-14 h-14 flex items-center justify-center"
        >
          <img
            src="/phon.jpg"
            alt="phone"
            className="w-14 h-14 object-contain"
          />
        </a>

        <a
          href="https://wa.me/919999999999"
          className="w-14 h-14 flex items-center justify-center"
        >
          <img
            src="\pngtree-whatsapp-icon-png-image_3584844.jpg"
            alt="whatsapp"
            className="w-14 h-14 object-contain"
          />
        </a>
      </div>


        <section className="relative bg-black flex flex-col md:flex-row md:items-center h-screen md:min-h-screen">
        
        {/* Background image — desktop only, full section cover */}
        <div className="absolute inset-0 hidden md:block">
          <img
            src="/imgi_7_123.jpg"
            className="w-full h-full object-cover md:px-10 md:pb-20 md:rounded-t-3xl"
          />
          <div className="absolute inset-0" />
        </div>

        {/* Hero image — mobile only */}
        <div className="relative md:hidden h-[220px] w-full overflow-hidden">
          <img
            src="/imgi_7_123.jpg"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50" />
        </div>

           <div className="relative z-10 w-full max-w-7xl mx-auto px-4 md:px-20 md:flex md:justify-end md:items-center md:min-h-screen flex flex-col flex-1 md:flex-row">
          {/* Booking Card */}
        <div className="
            bg-white
            -mt-6 rounded-t-3xl flex-1
            md:flex-none md:mt-0 md:rounded-2xl md:shadow-xl
            w-full md:max-w-[420px]
            px-5 pt-6
            md:my-16 md:pb-10
          ">
            <h3 className="text-2xl font-medium text-center mb-5 leading-snug">
              Let's find your <br />
              <span className="text-orange-500">perfect car</span>
            </h3>
 
            <form className="space-y-0">
              {/* Pickup Location */}
              <div className="border-b border-gray-200 py-3">
                <p className="text-[10px] text-gray-400 mb-0.5">Pickup Location</p>
                <p className="text-sm font-semibold text-gray-900">Select Pickup City</p>
              </div>

              {/* Drop-off Location */}
              <div className="border-b border-gray-200 py-3">
                <p className="text-[10px]  text-gray-400 mb-0.5">Drop-off Location</p>
                <p className="text-sm font-semibold text-gray-900">Select DropOff City</p>
              </div>

              {/* Pickup Date */}
              <div className="border-b border-gray-200 py-3">
                <p className="text-[10px] text-gray-400 mb-0.5">Pickup Date & Time</p>
                <input
                  type="date"
                  className="w-full text-sm font-semibold text-gray-900 outline-none bg-transparent"
                />
              </div>

              {/* Drop-off Date */}
              <div className="py-3">
                <p className="text-[10px] text-gray-400 mb-0.5">Drop-off Date & Time</p>
                <input
                  type="date"
                  className="w-full text-sm font-semibold text-gray-900 outline-none bg-transparent"
                />
              </div>

              {/* Arrow Button */}
              <div className="flex justify-end pt-4">
                <button
                  type="submit"
                  className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center"
                >
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                </button>
              </div>
            </form>
          </div>

        </div>
      </section>
      <section>

        <div className="bg-cover bg-center bg-no-repeat bg-white text-black text-center py-2 md:py-20 px-6 mt-10">
          <div className="absolute">
            <img src="\imgi_31_abstract_lines.png" />
          </div>
          <h2 className="text-2xl md:text-3xl font-light">
            Rent a Car in Kochi with TranzCars{" "}
            <span className="text-orange-500"> - Top Rated Car Rental in Kerala</span>
          </h2>

          <p className="text-gray-300 max-w-4xl mx-auto py-3">
            Looking to rent a car in Kochi? TranzCars is your trusted partner for a
            smooth, affordable, and flexible self-drive experience. As a top-rated
            rent-a-car company in Kerala, we provide a wide range of clean, reliable
            vehicles that meet the needs of all types of travelers.
          </p>
          <ServicesSection />

        </div>
      </section>

      <section>
        <div className="text-center text-2xl md:text-3xl  font-light bg-white ">
          <h2>Available<span className="text-orange-500">car rentels</span> </h2>

          <p className="text-gray-300 max-w-5xl mx-auto py-3 text-xl ">
            TranzCars provides an exceptional fleet and top-notch customer service for reliable
            and convenient car rentals across Kerala.
          </p>
          <ul className="hidden md:flex items-center gap-8 text-black font-medium text-lg text-center justify-center  ">
            <li>
              <a href="#" className="hover:text-orange-500 hover:underline underline-offset-4 transition">
                Hatchback
              </a>
            </li>

            <li>
              <a href="#" className="hover:text-orange-500 hover:underline underline-offset-4 transition">
                sedan
              </a>
            </li>

            <li>
              <a href="#" className="hover:text-orange-500 hover:underline underline-offset-4 transition">
                Muv
              </a>
            </li>

            <li>
              <a href="#" className="hover:text-orange-500 hover:underline underline-offset-4 transition">
                Compact Suv
              </a>
            </li>


          </ul>

        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 pt-10 ">
          <img src="\imgi_12_car1.jpg" alt="" className="hover:scale-110 transition-all duration-200" />
          <img src="\imgi_13_car2.jpg" alt="" className="hover:scale-110 transition-all duration-200" />
          <img src="\imgi_14_car3.jpg" alt="" className="hover:scale-110 transition-all duration-200" />
          <img src="\imgi_15_car4.jpg" alt="" className="hover:scale-110 transition-all duration-200" />
          <img src="\imgi_16_car5.jpg" alt="" className="hover:scale-110 transition-all duration-200" />
          <img src="\imgi_17_car6.jpg" alt="" className="hover:scale-110 transition-all duration-200" />
        </div>
      </section>





      <section>
        <div className="text-center text-2xl md:text-3xl font-light bg-white mt-10">
          <h2>Available Car Rentals in <span className="text-orange-500"> Kochi & Across Kerala</span></h2>
          <p className="text-gray-300 max-w-5xl mx-auto py-3 text-lg">

            Choose from a wide selection of vehicles at TranzCars — from compact and fuel-efficient models to spacious cars ideal for group and family travel.
            Whatever your requirement, we’ve got the right vehicle for your journey
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 ">
          </div>




          <section className="py-20 bg-white relative overflow-hidden select-none">
            <div className="max-w-7xl mx-auto px-16 lg:px-10">

              {/* Process Timeline Container */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-y-16 lg:gap-y-0 lg:gap-x-4 relative">

                {/* STEP 1: Top Image, Bottom Text */}
                <div className="flex flex-col items-center justify-start text-center group">
                  <div className="min-h-[180px] flex items-center justify-center relative w-full">
                    <img
                      src="/imgi_35_how_it_works1.d102957a5ad6b953.png"
                      alt="Destination"
                      className="mx-auto object-contain max-h-[300px]"
                    />
                    {/* Optional Dotted Connector between Step 1 and 2 */}
                    <div className="hidden lg:block absolute right-[-15%] top-1/2 -translate-y-1/2 w-[30%] border-t-2 border-dotted border-orange-300 pointer-events-none" />
                  </div>

                  <div className="mt-6 max-w-[180px]">
                    <h3 className="text-xl font-bold text-gray-900 tracking-tight">
                      1. Pick Your Destination & Schedule
                    </h3>
                    <p className="text-gray-500 mt-3 text-[15px] leading-relaxed">
                      Select your pick-up/drop-off location, date, and time. If your preferred location isn’t listed, choose Home
                    </p>
                  </div>
                </div>

                {/* STEP 2: Top Text, Bottom Image */}
                <div className="flex flex-col-reverse lg:flex-col items-center justify-end text-center">
                  <div className="mb-6 lg:mb-12 max-w-[280px] lg:min-h-[120px] flex flex-col justify-end">
                    <h3 className="text-xl font-bold text-gray-900 tracking-tight">
                      2. Select Rental Terms
                    </h3>
                    <p className="text-gray-500 mt-3 text-[15px] leading-relaxed">
                      Get clear, transparent rental terms with no hidden charges. All pricing and conditions are fully documented.
                    </p>
                  </div>

                  <div className="min-h-[180px] flex items-center justify-center relative w-full">
                    <img
                      src="/imgi_36_how_it_works2.cf714d6d5a1e8411.png"
                      alt="Rental Terms"
                      className="mx-auto object-contain max-h-[300px]"
                    />
                    {/* Optional Dotted Connector between Step 2 and 3 */}
                    <div className="hidden lg:block absolute right-[-15%] top-1/2 -translate-y-1/2 w-[30%] border-t-2 border-dotted border-orange-300 pointer-events-none" />
                  </div>
                </div>

                {/* STEP 3: Top Image, Bottom Text */}
                <div className="flex flex-col items-center justify-start text-center">
                  <div className="min-h-[180px] flex items-center justify-center relative w-full">
                    <img
                      src="/imgi_37_how_it_works3.7e6ea3f4963c6d64.png"
                      alt="Choose Car"
                      className="mx-auto object-contain max-h-[300px]"
                    />
                    {/* Optional Dotted Connector between Step 3 and 4 */}
                    <div className="hidden lg:block absolute right-[-15%] top-1/2 -translate-y-1/2 w-[30%] border-t-2 border-dotted border-orange-300 pointer-events-none" />
                  </div>

                  <div className="mt-6 max-w-[280px]">
                    <h3 className="text-xl font-bold text-gray-900 tracking-tight">
                      3. Choose Your Car
                    </h3>
                    <p className="text-gray-500 mt-3 text-[15px] leading-relaxed">
                      Explore reliable, spacious cars for any trip — city, travel, or business. Fits every budget.
                    </p>
                  </div>
                </div>

                {/* STEP 4: Top Text, Bottom Image */}
                <div className="flex flex-col-reverse lg:flex-col items-center justify-end text-center">
                  <div className="mb-6 lg:mb-12 max-w-[280px] lg:min-h-[120px] flex flex-col justify-end">
                    <h3 className="text-xl font-bold text-gray-900 tracking-tight">
                      4. Enjoy the Ride
                    </h3>
                    <p className="text-gray-500 mt-3 text-[15px] leading-relaxed">
                      Confirm your booking and start your journey. You're always in safe hands with TranzCars.
                    </p>
                  </div>

                  <div className="min-h-[180px] flex items-center justify-center relative w-full">
                    <img
                      src="/imgi_38_how_it_works4.30f34d78b3a48eac.png"
                      alt="Enjoy Ride"
                      className="mx-auto object-contain max-h-[300px]"
                    />
                  </div>
                </div>

              </div>
            </div></section></div>
      </section>

      <section className="py-20 bg-white relative overflow-hidden select-none">
        {/* Container with global side padding */}
        <div className="max-w-7xl  ">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

            {/* LEFT COLUMN: Visual Graphics (5 Cols) */}
            <div className="lg:col-span-5 relative w-full flex justify-center lg:justify-start">

              {/* Background Car / Handshake Image with Curved Top-Right Border */}
             <div className="relative w-full md:max-w-[680px] md:h-[500px] md:aspect-[4/3] rounded-tr-[80px] overflow-hidden shadow-lg z-10 md:block hidden">
               <img
                  src="/imgi_18_desktop-ui1.png"
                  className="w-full h-full object-cover"
                  alt="Car rental handshake"
                  />
             </div>

              {/* Floating Mobile Phone Mockup Overlay */}
              <div className="absolute top-1/2 -translate-y-1/2 right-[-20px] md:right-[20px] lg:right-[-40px] w-[220px] md:w-[240px] z-20 drop-shadow-2xl transition-transform duration-300 hover:scale-105">
                <img
                  src="\imgi_19_mobile-ui1.png"
                  alt="TranzCars App Mockup"
                  className="hidden md:block w-full  object-contain"
                />
              </div>

            </div>

            {/* RIGHT COLUMN: Content & Feature List (7 Cols) */}
            <div className="lg:col-span-7 flex flex-col justify-center px-10">

              {/* Section Header */}
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight tracking-tight">
                Why Choose <span className="text-orange-500">TranzCars</span> – Top Car <span className="text-orange-500">Rental Service</span> in Kerala
              </h2>

              {/* Step-by-Step Feature List */}
              <ul className="mt-10 space-y-8">

                {/* Item 1 */}
                <li className="flex items-start gap-4">
                  <div className="flex-shrink-0 mt-1">
                    <svg className="w-6 h-6 text-orange-500" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-gray-700 text-lg">
                      <span className="font-semibold text-gray-900">Self-drive convenience</span> with complete control over your journey
                    </p>
                  </div>
                </li>

                {/* Item 2 */}
                <li className="flex items-start gap-4">
                  <div className="flex-shrink-0 mt-1">
                    <svg className="w-6 h-6 text-orange-500" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-gray-700 text-lg">
                      <span className="font-semibold text-gray-900">Wide range of vehicles</span> to suit every budget and travel requirement
                    </p>
                  </div>
                </li>

                {/* Item 3 */}
                <li className="flex items-start gap-4">
                  <div className="flex-shrink-0 mt-1">
                    <svg className="w-6 h-6 text-orange-500" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-gray-700 text-lg">
                      <span className="font-semibold text-gray-900">Automatic discounts</span> on all weekly and monthly bookings – no promo code needed
                    </p>
                  </div>
                </li>

                {/* Item 4 */}
                <li className="flex items-start gap-4">
                  <div className="flex-shrink-0 mt-1">
                    <svg className="w-6 h-6 text-orange-500" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-gray-700 text-lg">
                      <span className="font-semibold text-gray-900">Exclusive offers:</span> Special Discount for women and senior citizens — the only car rental service in Kerala offering this benefit!
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <div className="flex-shrink-0 mt-1">
                    <svg className="w-6 h-6 text-orange-500" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-gray-700 text-lg">
                      Contact us at +91 9895041111 to claim your promo code and enjoy additional savings TranzCars is committed to delivering reliable, customer-focused, and affordable car rental services in Kochi and throughout Kerala.
                    </p>
                  </div>
                </li>




              </ul>



            </div>
          </div>
        </div>
      </section>
      <section>
        <Testimonials />
      </section>
      <footer className="bg-white text-black  md:mt-20"> 
        <div className="max-w-7xl mx-auto  px-20 grid grid-cols-1 md:grid-cols-4 gap-8 py-20 text-center">

          <div>
            <h3 className="text-2xl font-bold text-orange-500 ">
              Start Your Journey with TranzCars
            </h3>
            <p className="text-gray-400 mt-3">
              Start your journey with TranzCars — trusted by thousands for reliable and hassle-free car rentals in Kochi.Discover dependable vehicles and excellent service with the top-rated car rental company in Kerala.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-orange-500">Menu</h4>
            <ul className="space-y-2 text-gray-400">
              <li>Home</li>
              <li>Cars</li>
              <li>About</li>
              <li>Contact</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-orange-500">USEFUL LINKS</h4>
            <ul className="space-y-2 text-gray-400">
              <li>Terms & Conditions</li>
              <li>privacy policy</li>
              <li>FAQ</li>
              <li>Cancellation Policy</li>
              <li>Refund policy</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-orange-500">Contact</h4>
            <p className="text-gray-400">Kochi, Kerala</p>
            <p className="text-gray-400">+91 98765 43210</p>
            <p className="text-gray-400">info@tranzcars.com</p>
          </div>

        </div>

        <div className="flex justify-between items-center mt-10 pt-6 text-gray-500 bg-gray-100 px-20 gap-10" >
          <p>Copyright 2026. All rights reserved</p>

          <p>
            Powered by DriveCloud360 | Developed by Saihasoftware Technologies Pvt. Ltd.
          </p>
        </div>
      </footer>

    </main>
  );
}