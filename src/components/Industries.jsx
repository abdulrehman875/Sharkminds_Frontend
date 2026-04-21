import React from "react";
import { useNavigate } from "react-router-dom";
import WordReveal from "./WordReveal";

const industries = [
  { title: "Travel & Hospitality", icon: "✈️", path: "/travel" },
  { title: "Telecommunication", icon: "🌐", path: "/telecom" },
  { title: "Education", icon: "💼", path: "/education" },
  { title: "E-commerce", icon: "🛒", path: "/ecom" },
  { title: "Healthcare", icon: "❤️", path: "/healthcare" },
  { title: "Retail & CPG", icon: "🏪", path: "/retail" },
  { title: "Startups", icon: "📈", path: "/startups" },
  { title: "Technology", icon: "📡", path: "/technology" },
];

const Industries = () => {
  const navigate = useNavigate();

  return (
    <section className="px-6 md:px-15 py-10 text-black">
      <div className="flex items-center justify-center mb-8">
        <h1 className="text-4xl">
          Impact Across <span className="text-[#84e3f8]">Industries</span>
        </h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-20">
        {industries.map((item, index) => (
          <div
            key={index}
            className="flex items-center justify-between border-b border-black py-3 group"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center text-teal-400 text-xl">
                {item.icon}
              </div>

              <span className="text-lg font-semibold">
                <WordReveal text={item.title} />
              </span>
            </div>

            {/* Arrow Click */}
            <span
              onClick={() => navigate(item.path)}
              className="text-teal-400 text-xl cursor-pointer 
                         transform transition-transform duration-200 
                         group-hover:translate-x-1"
            >
              →
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Industries;