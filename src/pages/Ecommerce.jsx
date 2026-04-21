import React from "react";
import heroImg from "../assets/ecommerce.png"; 
import OurPartner from "../components/OurPartner";
import { Link } from "react-router-dom";
import web from "../assets/ecommerce2.png";
import hc from "../assets/hc.png";
import voice from "../assets/voice.png";
import hyper from "../assets/hyper.png";
import FadeInSection from "../components/FadeInSection";
import WordReveal2 from "../components/WordReveal2";
import ScrollToTop from "../components/ScrollToTop";

const Ecommerce = () => {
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
          <p className="tracking-widest text-sm font-semibold mb-4">
           <WordReveal2 delay={0} text= "E-commerce"/>
          </p>

          <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
           <WordReveal2 delay={1} text= "Where People Drive Innovation"/>
          </h1>

          <p className="text-gray-200 text-lg mb-8">
            <WordReveal2 delay={2} text="“We’re more than a e-commerce development service we’re a people-first digital partner that grows your business together.”"/>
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
           <WordReveal2 delay={0} text= "SharkMind AI delivers advanced e-commerce development solutions designed to accelerate digital growth. Leveraging modern web technologies, scalable platforms, and secure architectures, we build custom e-commerce systems that empower businesses to engage customers, streamline operations, and innovate with speed, reliability, and creativity."/>
          </p>
    
          <p className="mt-3 text-black">
            <WordReveal2 delay={6.5} text="Our e-commerce solutions are engineered to transform complex customer and business data into actionable insights enabling businesses to optimize sales, enhance shopping experiences, and unlock new opportunities across products, services, and customer engagement."/>
          </p>
    
          <h2 className="mt-6 text-xl font-semibold"><WordReveal2 delay={10.5} text="What We Are Good At"/></h2>
    
          <h3 className="mt-4 text-lg font-semibold"><WordReveal2 delay={11.5} text="Custom E-commerce Development"/></h3>
          <p className="text-black">
            <WordReveal2 delay={12.5} text="Designing and deploying tailored e-commerce platforms capable of delivering seamless, high-performance shopping experiences optimized for web, mobile, and omnichannel environments."/>
          </p>
    
          <h3 className="mt-4 text-lg font-semibold"><WordReveal2 delay={16.5} text="Development Tools & Frameworks"/></h3>
          <p className="text-black">
            <WordReveal2 delay={17.5} text="Deep expertise in industry-leading technologies and frameworks—including React, Node.js, Magento, Shopify, and cloud-based architectures—to build robust, scalable, and future-ready e-commerce solutions."/>
          </p>
    
          <h3 className="mt-4 text-lg font-semibold"><WordReveal2 delay={21.5} text="Data-Driven E-commerce Innovation"/></h3>
          <p className="text-black">
            <WordReveal2 delay={22.5} text="Harnessing structured and unstructured customer and business data to optimize product recommendations, streamline workflows, enhance user experiences, and drive measurable sales and engagement outcomes."/>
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
    backgroundImage: `url(${hc})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
  }}
>
  <div className="absolute inset-0 bg-black/50 group-hover:bg-black/60 transition"></div>

  <h3 className="absolute inset-0 flex items-center justify-center text-white text-2xl font-bold">
    Headless Commerce
  </h3>
</div>

      {/* Card 2 */}
      <div
  className="relative h-65 rounded-2xl overflow-hidden group 
             shadow-xl shadow-[#84e3f8] hover:shadow-md 
             transform hover:scale-105 
             transition-all duration-300"
  style={{
    backgroundImage: `url(${voice})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
  }}
>
  <div className="absolute inset-0 bg-black/50 group-hover:bg-black/60 transition"></div>

  <h3 className="absolute inset-0 flex items-center justify-center text-white text-2xl font-bold">
    Voice & Visual Search
  </h3>
</div>

      {/* Card 3 */}
     <div
  className="relative h-65 rounded-2xl overflow-hidden group 
             shadow-xl shadow-[#84e3f8] hover:shadow-md 
             transform hover:scale-105 
             transition-all duration-300"
  style={{
    backgroundImage: `url(${hyper})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
  }}
>
  <div className="absolute inset-0 bg-black/50 group-hover:bg-black/60 transition"></div>

  <h3 className="absolute inset-0 flex items-center justify-center text-white text-2xl font-bold">
    Hyper-Personalization Engines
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

export default Ecommerce;
