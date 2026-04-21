import React from "react";
import Process1 from '../assets/process1.png'
import Process2 from '../assets/process2.png'
import Process3 from '../assets/process3.png'
import Process4 from '../assets/process4.png'
import WordReveal from "./WordReveal";
const steps = [
  {
    id: 1,
    title: "Submit Application",
    img: Process1,
  },
  {
    id: 2,
    title: "Expert Evaluation",
    img: Process2,
  },
  {
    id: 3,
    title: "Personal Interview",
    img: Process3,
  },
  {
    id: 4,
    title: "Seamless Onboarding",
    img: Process4,
  },
];

const JoinUsProcess = () => {
  return (
    <section className="w-full py-24 px-6">
      {/* Heading */}
      <h2 className="text-center text-black text-4xl md:text-5xl font-bold mb-20">
        Your Path to <span className="text-[#84e3f8]">Joining SharkMindsAI</span>
      </h2>

      {/* Steps */}
      <div className="relative max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-16">
        {/* Dotted Line (Desktop only) */}
        <div className="hidden md:block absolute top-[75px] left-0 right-0 border-t border-dashed border-black"></div>

        {steps.map((step) => (
          <div
            key={step.id}
            className="group relative z-10 flex flex-col items-center text-center max-w-xs"
          >
            {/* Image */}
            <div className="w-40 h-40 rounded-full border-4 border-[#84e3f8] overflow-hidden mb-6 bg-black">
              <img
                src={step.img}
                alt={step.title}
                className="
                  w-full h-full object-cover
                  scale-110 group-hover:scale-100
                  transition-transform duration-700 ease-out
                "
              />
            </div>

            {/* Text */}
            <h3 className="text-black text-2xl font-bold">
  <WordReveal text={`${step.id}. ${step.title}`} />
</h3>
          </div>
        ))}
      </div>
    </section>
  );
};

export default JoinUsProcess;
