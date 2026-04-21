import React from "react";
import bg2 from "../assets/bg2.png"
import WordReveal from "./WordReveal";

const Hero = () => {
  return (
    <section
      className="relative h-[90vh] mt-14 flex items-center justify-center bg-cover bg-center opacity-100"
      style={{
        backgroundImage:`url(${bg2})`
          
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 "></div>

      {/* Text Content */}
      <div className="relative text-center text-white px-4 max-w-3xl">
        <h1 className="text-3xl md:text-5xl text-[#fbfcfd] font-extrabold mb-4 leading-tight">
  <WordReveal text="Empowering the Future with" />
  <span className="text-[#84e3f8]">
    <WordReveal text="AI Innovation" />
  </span>
</h1>
        <p className="text-lg md:text-lg text-gray-200 mb-6 text-center">
         <WordReveal text= "Unlock the power of artificial intelligence to revolutionize the way you work and innovate. From automating complex tasks to providing actionable insights, our AI solutions help you make smarter decisions, faster."/>
        </p>
        
      </div>
    </section>
  );
};

export default Hero;
