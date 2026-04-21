import React from "react";

const StatsSection = () => {
  return (
    <div className="w-full py-16 px-6 bg-white">
      <div className="text-center text-4xl font-bold mb-6">
  Our <span className="text-[#84e3f8]">Stats</span>
</div>

      <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">

        {/* Clients */}
        <div className="bg-gray-50 p-8 rounded-2xl shadow hover:shadow-xl transition-all duration-300">
          <h2 className="text-4xl font-bold text-[#84e3f8]">20+</h2>
          <p className="text-gray-700 font-semibold mt-2">Clients</p>
        </div>

        {/* Experience */}
        <div className="bg-gray-50 p-8 rounded-2xl shadow hover:shadow-xl transition-all duration-300">
          <h2 className="text-4xl font-bold text-[#84e3f8]">2+</h2>
          <p className="text-gray-700 font-semibold mt-2">Years Experience</p>
        </div>

        {/* Projects */}
        <div className="bg-gray-50 p-8 rounded-2xl shadow hover:shadow-xl transition-all duration-300">
          <h2 className="text-4xl font-bold text-[#84e3f8]">35+</h2>
          <p className="text-gray-700 font-semibold mt-2">Projects Delivered</p>
        </div>

      </div>

    </div>
  );
};

export default StatsSection;
