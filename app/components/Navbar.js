"use client";

import Image from "next/image";
import { Search } from "lucide-react";

export default function Navbar() {
  return (
    <div className="w-full">

      {/* 🔝 TOP BAR */}
      <div className="flex items-center justify-between px-6 py-3 bg-gray-100">

        {/* LOGO */}
        <div className="flex items-center gap-3">
          <Image
            src="/logo.png" // apna logo path yahan do
            alt="logo"
            width={50}
            height={50}
          />
          <div>
            <h1 className="text-lg font-semibold">
              Shaukat Khanum Memorial Trust
            </h1>
            <p className="text-sm text-gray-600">
              شوکت خانم میموریل ٹرسٹ
            </p>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="flex items-center gap-4">

          <a href="#" className="text-sm hover:text-red-600">
            Contact Us
          </a>
          <a href="#" className="text-sm hover:text-red-600">
            Lab Services
          </a>

          {/* DONATE BUTTON */}
          <button className="bg-red-600 text-white px-4 py-1 rounded-md hover:bg-red-700">
            Donate Now
          </button>

          {/* SOCIAL ICONS (simple placeholders) */}
          <div className="flex gap-2 text-gray-600">
            <span>f</span>
            <span>x</span>
            <span>▶</span>
            <span>📸</span>
          </div>

          {/* SEARCH */}
          <div className="flex items-center border rounded overflow-hidden">
            <input
              type="text"
              placeholder="Search..."
              className="px-2 py-1 outline-none"
            />
            <button className="bg-red-600 text-white px-3 py-2">
              <Search size={16} />
            </button>
          </div>

        </div>
      </div>

      {/* 🔴 MENU BAR */}
      <div className="bg-red-600 text-white flex justify-center">

        <div className="flex w-full max-w-6xl">

          {[
            "About Us",
            "Patient & Families",
            "Our Network",
            "Healthcare Professionals & Researchers",
            "Donors",
            "Join Us",
          ].map((item, i) => (
            <div
              key={i}
              className="flex-1 text-center py-3 border-r border-red-400 hover:bg-red-700 cursor-pointer"
            >
              {item} ▾
            </div>
          ))}

        </div>
      </div>

    </div>
  );
}