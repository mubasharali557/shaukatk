import Image from "next/image";
import { FaFacebookF, FaTwitter, FaInstagram, FaYoutube } from "react-icons/fa";

export default function Footer() {
  return (
    <div className="font-sans">
      
      {/* 🔴 NEWSLETTER */}
      <div className="bg-gradient-to-r from-red-600 to-red-500 text-white py-6 shadow-md">
        <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
          
          <div>
            <h3 className="font-bold text-xl">
              Subscribe To Our Newsletter
            </h3>
            <p className="text-sm opacity-90">
              Get our emails to stay in the know
            </p>
          </div>

          <div className="flex flex-col md:flex-row gap-2 w-full md:w-auto">
            <input className="px-3 py-2 rounded-md text-black focus:outline-none focus:ring-2 focus:ring-white" placeholder="Name" />
            <input className="px-3 py-2 rounded-md text-black focus:outline-none focus:ring-2 focus:ring-white" placeholder="Email" />
            <input className="px-3 py-2 rounded-md text-black focus:outline-none focus:ring-2 focus:ring-white" placeholder="Phone" />
            <button className="bg-white text-red-600 px-5 py-2 rounded-md font-semibold hover:bg-gray-100 transition">
              Subscribe
            </button>
          </div>
        </div>
      </div>

      {/* ⚪ MAIN FOOTER */}
      <div className="bg-gray-100 py-12">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-4 gap-8">
          
          {/* LOGO */}
          <div>
            <Image src="/person1.jpg" alt="logo" width={180} height={60} />

            <div className="mt-5 space-y-3">
              <Image src="/person1.jpg" alt="award" width={100} height={100} />
              <Image src="/person1.jpg" alt="award" width={120} height={100} />
            </div>
          </div>

          {/* LINKS */}
          <div>
            <h4 className="font-semibold text-gray-800 mb-4 border-b pb-2">
              Patients & Families
            </h4>
            <ul className="space-y-2 text-sm text-gray-600">
              {[
                "Schedule an Appointment",
                "View Your Lab Results",
                "Financial Assistance Programme",
                "Find a Doctor"
              ].map((item, i) => (
                <li key={i} className="hover:text-red-600 cursor-pointer transition">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-gray-800 mb-4 border-b pb-2">
              Donate
            </h4>
            <ul className="space-y-2 text-sm text-gray-600">
              {[
                "Volunteer",
                "Student Ambassador",
                "Institution Ambassador",
                "Shaukat Khanum Tigers",
                "Blood Donors Club"
              ].map((item, i) => (
                <li key={i} className="hover:text-red-600 cursor-pointer transition">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* CONTACT */}
          <div>
            <h4 className="font-semibold text-gray-800 mb-4 border-b pb-2">
              Contact Us
            </h4>

            <ul className="space-y-2 text-sm text-gray-600 mb-4">
              <li className="hover:text-red-600 cursor-pointer">Feedback</li>
              <li className="hover:text-red-600 cursor-pointer">Notices & Tenders</li>
            </ul>

            {/* MAP */}
            <div className="rounded-lg overflow-hidden shadow-md border">
              <iframe
                src="https://maps.google.com/maps?q=Shaukat%20Khanum%20Lahore&t=&z=13&ie=UTF8&iwloc=&output=embed"
                className="w-full h-[140px]"
              ></iframe>
            </div>
          </div>
        </div>
      </div>

      {/* ⚪ INFO BAR */}
      <div className="border-t bg-white py-4">
        <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center text-sm text-gray-600">
          
          <div className="flex flex-wrap gap-4">
            <span className="hover:text-red-600">📞 +92 42 3590 5000</span>
            <span className="hover:text-red-600">📞 0800 11555</span>
            <span className="hover:text-red-600">💰 +92 300 0666 363</span>
          </div>

          {/* SOCIAL */}
          <div className="flex gap-3 mt-3 md:mt-0">
            {[FaFacebookF, FaTwitter, FaInstagram, FaYoutube].map((Icon, i) => (
              <div key={i} className="bg-gray-200 p-2 rounded-full hover:bg-red-600 hover:text-white cursor-pointer transition">
                <Icon size={14} />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ⚫ COPYRIGHT */}
      <div className="bg-black text-white text-center text-sm py-3 tracking-wide">
        © All Rights Reserved By{" "}
        <span className="text-red-500 font-semibold">
          Shaukat Khanum Memorial Trust
        </span>
      </div>
    </div>
  );
}