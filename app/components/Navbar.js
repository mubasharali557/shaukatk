export default function Navbar() {
  return (
    <div className="w-full shadow-md">

      {/* 🔥 Top Bar */}
      <div className="bg-gray-100 text-sm flex justify-between items-center px-6 py-2">
        <p className="text-gray-600 font-medium">
          Shaukat Khanum Memorial Trust
        </p>

        <button className="bg-red-600 text-white px-4 py-1.5 rounded-md text-xs font-semibold hover:bg-red-700 transition shadow">
          Donate Now
        </button>
      </div>

      {/* 🔥 Main Navbar */}
      <div className="bg-white text-gray-800 flex justify-between items-center px-6 py-4">

        {/* Logo */}
        <h1 className="text-2xl font-bold text-red-600 tracking-wide">
          SKMCH
        </h1>

        {/* Menu */}
        <ul className="flex gap-8 font-medium">
          <li className="hover:text-red-600 cursor-pointer transition">
            About Us
          </li>
          <li className="hover:text-red-600 cursor-pointer transition">
            Patients
          </li>
          <li className="hover:text-red-600 cursor-pointer transition">
            Services
          </li>
          <li className="hover:text-red-600 cursor-pointer transition">
            Donate
          </li>
        </ul>

      </div>

      {/* 🔴 Bottom Border Accent */}
      <div className="h-[3px] bg-red-600 w-full"></div>
    </div>
  );
}