"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { Autoplay } from "swiper/modules";

const awards = [
  "/person1.jpg",
  "/person1.jpg",
  "/person1.jpg",
  "/person1.jpg",
  "/person1.jpg",
  "/person1.jpg",
];

const events = [
  {
    title: "Brussels Networking Event | Belgium",
    date: "May 8, 2026",
    location: "Brussels, Belgium",
    image: "/person5.jpg",
  },
  {
    title: "Barcelona Networking Event | Spain",
    date: "May 9, 2026",
    location: "Barcelona, Spain",
    image: "/person5.jpg",
  },
  {
    title: "Valencia Networking Event | Spain",
    date: "May 10, 2026",
    location: "Valencia, Spain",
    image: "/person6.jpg",
  },
];

const news = [
  "Shaukat Khanum Pathology Laboratory in Peshawar is Now CAP-Accredited",
  "Generous Donors Set A New Fundraising Record At Shaukat Khanum’s First 2026 Iftar Dinner In Lahore",
  "Shaukat Khanum Memorial Hospital Launches Zakat Campaign 2026",
];

export default function Home() {
  return (
    <main className="bg-gradient-to-b from-gray-100 to-white py-12 px-6">
      
      {/* 🔥 Awards Slider Section */}
      <section className="text-center mb-16">
        <h2 className="text-red-600 text-3xl font-bold mb-8 tracking-wide">
          Awards & Recognitions
        </h2>

        <Swiper
          modules={[Autoplay]}
          className="!ease-linear"
          spaceBetween={30}
          slidesPerView={5}
          loop={true}
          speed={4000} // smooth continuous motion
          autoplay={{
            delay: 0, // no stop
            disableOnInteraction: false,
            pauseOnMouseEnter: true, // hover pause
          }}
          breakpoints={{
            320: { slidesPerView: 2 },
            640: { slidesPerView: 3 },
            1024: { slidesPerView: 5 },
          }}
        >
          {awards.map((logo, i) => (
            <SwiperSlide key={i}>
              <div className="bg-white p-4 rounded-xl shadow hover:shadow-lg transition duration-300 flex justify-center items-center">
                <Image
                  src={logo}
                  alt="award"
                  width={80}
                  height={80}
                  className="object-contain grayscale hover:grayscale-0 transition duration-300"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>

      {/* News & Events */}
      <section>
        <h2 className="text-center text-red-600 text-3xl font-bold mb-10 tracking-wide">
          News and Events
        </h2>

        <div className="grid md:grid-cols-4 gap-8">
          
          {/* Events Cards */}
          <div className="md:col-span-3 grid md:grid-cols-3 gap-8">
            {events.map((event, i) => (
              <div
                key={i}
                className="bg-white border border-red-500/30 rounded-xl overflow-hidden shadow-md hover:shadow-xl transition duration-300 group"
              >
                <div className="relative h-44 overflow-hidden">
                  <Image
                    src={event.image}
                    alt={event.title}
                    fill
                    className="object-cover group-hover:scale-105 transition duration-500"
                  />
                </div>

                <div className="p-5">
                  <h3 className="text-red-600 font-semibold text-sm mb-3 leading-snug">
                    {event.title}
                  </h3>

                  <p className="text-gray-600 text-sm mb-1">
                    📅 {event.date}
                  </p>
                  <p className="text-gray-600 text-sm mb-4">
                    📍 {event.location}
                  </p>

                  <button className="bg-red-600 hover:bg-red-700 transition text-white text-sm px-4 py-2 rounded-md w-full font-medium">
                    View Event Details
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* News Sidebar */}
          <div className="space-y-5">
            {news.map((item, i) => (
              <div
                key={i}
                className="bg-white p-5 rounded-xl shadow hover:shadow-md transition border border-gray-200"
              >
                <p className="text-gray-700 text-sm mb-3 leading-relaxed">
                  {item}
                </p>
                <button className="text-red-600 text-xs font-semibold hover:underline">
                  READ MORE →
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* View All */}
        <div className="text-center mt-12">
          <button className="border border-red-500 text-red-600 px-8 py-3 rounded-md hover:bg-red-600 hover:text-white transition font-medium">
            View All Events
          </button>
        </div>
      </section>
    </main>
  );
}