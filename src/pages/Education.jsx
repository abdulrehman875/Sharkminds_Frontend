import React from "react";
import heroImg from "../assets/Edu.png"; // replace with your image path
import OurPartner from "../components/OurPartner";
import { Link } from "react-router-dom";
import FadeInSection from "../components/FadeInSection";
import WordReveal2 from "../components/WordReveal2";
import ScrollToTop from "../components/ScrollToTop";

const Education = () => {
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
            <WordReveal2 delay={0} text="Education"/>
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
            <WordReveal2  delay={0} text="Sharkminds AI is elevating the academic experience by engineering intelligent learning ecosystems that act as proactive partners for both institutions and students. We develop autonomous agentic frameworks that personalize the educational journey, utilizing adaptive RAG to provide students with 24/7 intelligent tutoring and automated study assistance. These agents go beyond standard assistance by curating custom learning pathways, generating practice assessments, and offering real time feedback on complex assignments. Simultaneously, our systems empower educators by automating high volume administrative tasks such as curriculum mapping and attendance tracking, allowing faculty to focus on high impact mentorship and student engagement. This integration of autonomous agents ensures a responsive, data driven environment where every learner receives the specific support required to excel."/>
          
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

export default Education;
