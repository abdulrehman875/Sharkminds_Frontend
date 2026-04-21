import React from "react";
import Ui from '../assets/Ui.png'
import Ai from '../assets/Ai.webp'
import Career1 from '../assets/Career.png'
import Career2 from '../assets/Career2.png'
import WordReveal from "./WordReveal";
const roles = [
  {
    title: "Associate Software Engineer",
    img: Ui,
  },
  {
    title: "Software Engineer",
    img: Ai,
  },
  {
    title: "Senior Software Engineer",
    img: Career1,
  },
  {
    title: "Associate Team Lead",
    img: Career2,
  },
];

const Career = () => {
  return (
    <section className="w-full py-24 px-6">
      {/* Header */}
      <div className="max-w-7xl mx-auto mb-16">
        <h2 className="text-black text-4xl md:text-5xl font-bold mb-4">
          Your Growth, <span className="text-[#84e3f8]">Our Priority</span> 
        </h2>
        <p className="text-black text-lg max-w-3xl">
         <WordReveal text="At SharkMindsAI, we provide a clear and rewarding path to help you achieve your professional aspirations."/>
        </p>
      </div>

      {/* Cards */}
      <div className="max-w-7xl mx-auto overflow-x-auto">
        <div className="flex gap-8 min-w-max">
          {roles.map((role, index) => (
            <div
              key={index}
              className="relative w-70 h-96 rounded-2xl overflow-hidden
                         bg-gray-800 flex-shrink-0 group"
            >
              {/* Image */}
              <img
                src={role.img}
                alt={role.title}
                className="w-full h-full object-cover
                           scale-110 group-hover:scale-100
                           transition-transform duration-700 ease-out"
              />

              {/* Dark Overlay */}
              <div className="absolute inset-0 bg-black/40"></div>

              {/* Title */}
              <div className="absolute top-6 left-6 right-6 z-10">
                <h3 className="text-white text-2xl font-bold leading-snug">
                 <WordReveal text= {role.title}/>
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Career;
