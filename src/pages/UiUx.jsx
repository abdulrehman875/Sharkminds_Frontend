import React from "react";
import heroImg from "../assets/Ui.png"; // replace with your image path
import OurPartner from "../components/OurPartner";
import { Link } from "react-router-dom";
import web from "../assets/Ui2.png";
import sp from "../assets/sp.png";
import em from "../assets/em.png";
import gd from "../assets/gd.png";
import FadeInSection from "../components/FadeInSection";
import WordReveal2 from "../components/WordReveal2";
import ScrollToTop from "../components/ScrollToTop";

const UiUx = () => {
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
           <WordReveal2 delay={0} text= "Ui/Ux"/>
          </p>

          <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
           <WordReveal2 delay={1} text= "Where People Drive Innovation"/>
          </h1>

          <p className="text-gray-200 text-lg mb-8">
           <WordReveal2 delay={2} text= "“We’re more than a Ui/Ux service we’re a people-first digital partner that grows your business together.”"/>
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
    
          <p className="mt-4 text-black">
           <WordReveal2 delay={0} text= "SharkMind AI delivers advanced UI/UX design solutions crafted to accelerate digital transformation. Leveraging user-centered design principles, data-driven insights, and modern design tools, we create intuitive, scalable, and visually compelling experiences that empower organizations to engage users with clarity, consistency, and creativity."/>
          </p>
    
          <p className="mt-3 text-black">
           <WordReveal2 delay={6.5} text= "Our UI/UX solutions are engineered to transform complex data and user needs into intuitive, meaningful experiences enabling businesses to unlock new possibilities across products, services, and customer interactions."/>
          </p>
    
          <h2 className="mt-6 text-xl font-semibold"><WordReveal2 delay={10.5} text="What We Are Good At"/></h2>
    
          <h3 className="mt-4 text-lg font-semibold"><WordReveal2 delay={11.5} text="UI/UX Design & Strategy"/></h3>
          <p className="text-black">
            <WordReveal2 delay={12.5} text="Designing intuitive, user-centric interfaces and experiences tailored to business goals, ensuring clarity, usability, and engaging digital interactions."/>
          </p>
    
          <h3 className="mt-4 text-lg font-semibold"><WordReveal2 delay={16.5} text="Design Tools & Frameworks"/></h3>
          <p className="text-black">
            <WordReveal2 delay={17.5} text="Deep expertise in industry-leading design tools and frameworks, including Figma, Adobe XD, and modern design systems, to create consistent, scalable, and future-ready user experiences."/>
          </p>
    
          <h3 className="mt-4 text-lg font-semibold"><WordReveal2 delay={21.5} text="Data-Driven Innovation"/></h3>
          <p className="text-black">
           <WordReveal2 delay={22.5} text= "Leveraging user research, analytics, and behavioral data to craft intelligent design solutions that enhance usability, improve engagement, and drive measurable business outcomes."/>
          </p>
        </div>
    
        {/* RIGHT IMAGE */}
        <div className="flex justify-center lg:justify-end">
          <img
            src={web}
            alt="web"
            className="w-full max-w-md lg:max-w-lg object-contain"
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
  <div className="max-w-7xl mx-auto px-6 py-16">
    <h2 className="text-3xl font-bold text-center mb-10">
      Our <span className="text-[#84e3f8]">Expertise</span>
    </h2>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

      {/* Card 1 */}
    <div
  className="relative h-65 rounded-2xl overflow-hidden group 
             shadow-xl shadow-[#84e3f8] hover:shadow-md 
             transform hover:scale-105 
             transition-all duration-300"
  style={{
    backgroundImage: `url(${sp})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
  }}
>
  <div className="absolute inset-0 bg-black/50 group-hover:bg-black/60 transition"></div>

  <h3 className="absolute inset-0 flex items-center justify-center text-white text-2xl font-bold">
    Spatial & Immersive UI
  </h3>
</div>

      {/* Card 2 */}
      <div
  className="relative h-65 rounded-2xl overflow-hidden group 
             shadow-xl shadow-[#84e3f8] hover:shadow-md 
             transform hover:scale-105 
             transition-all duration-300"
  style={{
    backgroundImage: `url(${em})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
  }}
>
  <div className="absolute inset-0 bg-black/50 group-hover:bg-black/60 transition"></div>

  <h3 className="absolute inset-0 flex items-center justify-center text-white text-2xl font-bold">
    Emotional & Inclusive Design
  </h3>
</div>

      {/* Card 3 */}
     <div
  className="relative h-65 rounded-2xl overflow-hidden group 
             shadow-xl shadow-[#84e3f8] hover:shadow-md 
             transform hover:scale-105 
             transition-all duration-300"
  style={{
    backgroundImage: `url(${gd})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
  }}
>
  <div className="absolute inset-0 bg-black/50 group-hover:bg-black/60 transition"></div>

  <h3 className="absolute inset-0 flex items-center justify-center text-white text-2xl font-bold">
   Generative Design Systems
  </h3>
</div>

    </div>
  </div>
</FadeInSection>
    <FadeInSection>
    <OurPartner/>
    </FadeInSection>
    </div>
  );
};

export default UiUx;
