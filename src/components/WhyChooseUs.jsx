import React from 'react';
import WordReveal from './WordReveal';

const WhyChooseUs = () => {
  return (
    <div className="w-full py-16 px-6 bg-white">
      
      {/* Heading */}
      <h1 className="text-center text-4xl font-bold mb-8">
        Why <span className="text-[#84e3f8]">SharkMinds AI</span>
      </h1>

      {/* Content Box */}
      <div className="max-w-4xl mx-auto p-8 ">
        <p className=" text-black bg-white/70 text-lg leading-relaxed
  border border-gray-300 rounded-2xl
  p-6
  shadow-lg
  transition-all duration-300
  hover:border-[#84e3f8]
  hover:shadow-[0_0_20px_rgba(132,227,248,0.8)]">
         <WordReveal text= "SharkMinds stands out by delivering end-to-end digital solutions that combine next-generation Agentic AI, intelligent Computer Vision, high-performance web and app development, intuitive UI/UX design, scalable custom software, and reliable DevOps & cloud engineering. We build systems that think, learn, and act automating workflows, enhancing decision-making, and transforming complex data into real-time intelligence. Our design and development approach ensures every product is visually compelling, secure, and built to scale, while our cloud-powered infrastructure delivers unmatched performance, reliability, and speed. With SharkMinds, you gain a technology partner focused on innovation, efficiency, and measurable business impact helping you grow faster, smarter, and stronger." />
        </p>
      </div>

    </div>
  );
};

export default WhyChooseUs;
