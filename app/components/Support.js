import Image from "next/image";
export default function SupportUs() {
  return (
    <div className="bg-gray-100 py-10">
      <div className="max-w-6xl mx-auto px-4">
        
        {/* Heading */}
        <h2 className="text-center text-red-600 text-2xl font-bold mb-6">
          Support Us
        </h2>

        {/* Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          
          {/* LEFT SIDE */}
          <div className="bg-white p-4 rounded-lg shadow">
            
            <div className="relative w-full h-[220px]">
              <Image
                src="/Sk.jpg" // replace with your image
                alt="Hospital"
                fill
                className="rounded-md object-cover"
              />
            </div>

            {/* Donate Section */}
            <div className="mt-4">
              <h3 className="text-red-600 font-semibold">
                Ways To Donate
              </h3>
              <p className="text-sm text-gray-500">
                Explore ways to donate for your desired program:
              </p>

              <select className="w-full mt-2 p-2 border rounded-md">
                <option>Online</option>
                <option>Bank Transfer</option>
                <option>Cash</option>
              </select>

              <button className="w-full mt-3 bg-red-600 text-white py-2 rounded-md font-semibold">
                Donate Now
              </button>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="bg-gray-200 p-6 rounded-lg text-center relative">
            
            <div className="text-sm font-medium mb-2">
              Shaukat Khanum Memorial Cancer Hospital
            </div>

            <p className="text-gray-700">
              Bari Eid... Bara Itmenan with
            </p>

            <h1 className="text-2xl font-bold mt-2">
              SHAUKAT KHANUM QURBANI
            </h1>

            <p className="mt-2 text-sm text-gray-600">
              Booking Open Now
            </p>

            <button className="mt-4 bg-red-600 text-white px-6 py-2 rounded-full font-semibold shadow">
              CLICK HERE
            </button>

            {/* Bottom indicator */}
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
              <span className="w-2 h-2 bg-red-500 rounded-full"></span>
              <span className="w-2 h-2 bg-gray-400 rounded-full"></span>
              <span className="w-2 h-2 bg-gray-400 rounded-full"></span>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}