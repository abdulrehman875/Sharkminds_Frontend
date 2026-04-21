import React from "react";
import heroImg from "../assets/Health.png"; // replace with your image path
import OurPartner from "../components/OurPartner";
import { Link } from "react-router-dom";
import FadeInSection from "../components/FadeInSection";
import WordReveal2 from "../components/WordReveal2";
import ScrollToTop from "../components/ScrollToTop";

const Healthcare = () => {
  return (
    <div>
      <ScrollToTop />
        <FadeInSection>
    <section
      className="relative w-full min-h-screen flex items-center bg-cover bg-center"
      style={{
        backgroundImage: `url(${heroImg})`,
      }}
    >
      {/* Dark + Blur Overlay */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm"></div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <div className="max-w-2xl bg-white/10 backdrop-blur-lg rounded-3xl p-10 text-white shadow-xl">
          <p className="uppercase tracking-widest text-sm font-semibold mb-4">
            <WordReveal2 delay={0} text="Healthcare"/>
          </p>

          <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
           <WordReveal2 delay={1} text= "Where People Drive Innovation"/>
          </h1>

          <p className="text-gray-200 text-lg mb-8">
            <WordReveal2 delay={2} text="“We’re more than a Artificial Intelligence service we’re a people-first digital partner that grows your business together.”"/>
          </p>

           <Link to={'/form'}>
              <button
            className="inline-flex items-center justify-center px-8 py-4
                       bg-[#84e3f8] text-black font-semibold rounded-full
                       hover:bg-white hover:text-black transition-all duration-300"
          >
            Request Service
          </button>
          </Link>
        </div>
      </div>
    </section>
    </FadeInSection>
    <FadeInSection>
    <div className="max-w-7xl mx-auto px-6 py-16">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
    
        {/* LEFT CONTENT */}
        <div>
          <h3 className="mt-5 text-[#84e3f8] font-semibold text-lg">Overview</h3>
    
          <p className="mt-1 text-black">
            <WordReveal2  delay={0} text="Sharkminds AI is transforming medical delivery through the deployment of sophisticated agentic RAG ecosystems designed to serve both clinicians and patients. For medical professionals, we have developed an advanced diagnostic agent that leverages Retrieval Augmented Generation to analyze complex clinical data and medical literature, providing doctors with high precision decision support. In tandem, our patient centered autonomous assistant streamlines the healthcare experience by providing immediate symptom triaging and personalized care management. This dual approach ensures that practitioners can focus on critical patient care while individuals receive consistent and intelligent support throughout their medical journey."/>
          
          </p>
        </div>
    
        {/* RIGHT IMAGE */}
        <div className="flex justify-center lg:justify-end">
          <img
            src={heroImg}
            alt="web"
            className="w-110  mr-25 max-w-md lg:max-w-lg object-contain"
          />
        </div>
         
      </div>
    </div>
    </FadeInSection>

    <FadeInSection>
    <Link to={'/form'}>
    <button
                className="ml-140 mb-3 inline-flex items-center justify-center px-8 py-4
                           bg-[#84e3f8] text-black font-semibold rounded-full
                           hover:bg-teal-300 hover:text-black transition-all duration-300"
              >
                Get in Touch
              </button>
    </Link>
    </FadeInSection>
    <FadeInSection>
    <OurPartner/>
    </FadeInSection>
    </div>
  );
};

export default Healthcare;
