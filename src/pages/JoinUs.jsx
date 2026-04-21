import React from "react";
import heroImg from "../assets/hero.webp"; 
import JoinUsProcess from "../components/JoinUsProcess";
import Career from "../components/Career";
import OurPartner from "../components/OurPartner";
import FadeInSection from "../components/FadeInSection";
import WordReveal from "../components/WordReveal";
import ScrollToTop from "../components/ScrollToTop";

const JoinUs = () => {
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
            Careers
          </p>

          <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
            <WordReveal text="Where People Drive Innovation" />
          </h1>

          <p className="text-gray-200 text-lg mb-8">
            <WordReveal text="We’re more than a workplace we’re a people-first community that grows stronger together."/>
          </p>

          <button
            className="inline-flex items-center justify-center px-8 py-4
                       bg-[#84e3f8] text-black font-semibold rounded-full
                       hover:bg-white hover:text-black transition-all duration-300"
          >
            Apply at SharkMind AI
          </button>
        </div>
      </div>
    </section>
    </FadeInSection>

    <FadeInSection>
    <JoinUsProcess/>
    </FadeInSection>

    <FadeInSection>
    <Career/>
    </FadeInSection>

    <FadeInSection>
    <OurPartner/>
    </FadeInSection>
    </div>
  );
};

export default JoinUs;
