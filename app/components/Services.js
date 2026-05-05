

"use client";

import {
  FaUserMd,
  FaProcedures,
  FaMicroscope,
  FaCapsules,
  FaFlask,
} from "react-icons/fa";

export default function ServicesSection() {
  const services = [
    {
      title: "Clinical Services",
      icon: <FaUserMd size={40} />,
      bg: "bg-red-600",
    },
    {
      title: "Non-Cancer Services",
      icon: <FaProcedures size={40} />,
      bg: "bg-gray-700",
    },
    {
      title: "Diagnostic Services",
      icon: <FaMicroscope size={40} />,
      bg: "bg-red-600",
    },
    {
      title: "Pharmacy",
      icon: <FaCapsules size={40} />,
      bg: "bg-gray-700",
    },
    {
      title: "Lab Collection Centers",
      icon: <FaFlask size={40} />,
      bg: "bg-red-600",
    },
  ];

  return (
    <div className="bg-gray-100 py-16 px-6 text-center">
      
      {/* 🔴 Title */}
      <h2 className="text-3xl font-bold text-red-600 mb-12">
        Our Services
      </h2>

      {/* 🔥 Cards */}
      <div className="grid md:grid-cols-5 gap-6 max-w-6xl mx-auto">
        {services.map((item, i) => (
          <div
            key={i}
            className={`${item.bg} text-white rounded-xl p-6 flex flex-col items-center justify-between min-h-[260px] transition duration-300 hover:scale-105`}
          >
            {/* Icon */}
            <div className="mb-4">{item.icon}</div>

            {/* Title */}
            <h3 className="font-semibold text-lg mb-3">
              {item.title}
            </h3>

            {/* Description */}
            <p className="text-sm mb-5">
              Shaukat Khanum Memorial Cancer Hospital and Research
              Centres in Lahore and Peshawar offer a wide range of
              health care services.
            </p>

            {/* Button */}
            <button className="border border-white px-4 py-1 text-sm rounded hover:bg-white hover:text-black transition">
              Learn More
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}