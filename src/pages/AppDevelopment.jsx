import React from "react";
import heroImg from "../assets/App.avif";
import OurPartner from "../components/OurPartner";
import { Link } from "react-router-dom";
import web from "../assets/App2.png";
import Ar from "../assets/Ar.png";
import od from "../assets/od.png";
import cp from "../assets/cp.png";
import FadeInSection from "../components/FadeInSection";
import WordReveal2 from "../components/WordReveal2";

const AppDevelopment = () => {
  return (
    <div>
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
           <WordReveal2 delay={0} text= "App Development"/>
          </p>

          <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
            <WordReveal2 delay={1} text="Where People Drive Innovation"/>
          </h1>

          <p className="text-gray-200 text-lg mb-8">
           <WordReveal2 delay={2} text="“We’re more than a app development service we’re a people-first digital partner that grows your business together.”"/>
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
           <WordReveal2 delay={0} text= "Shark Mind AI specializes in end-to-end app development, combining robust backend systems, intuitive front-end interfaces, and cloud-ready architectures. Using modern technologies and agile development practices, we create scalable, secure, and high-performing applications tailored to business goals."/>
          </p>
    
          <p className="mt-3 text-black">
            <WordReveal2 delay={5} text= "Our solutions are engineered to transform complex data into meaningful intelligence, enabling businesses to unlock new possibilities across products, services, and customer experiences."/>
          </p>
    
          <h2 className="mt-6 text-xl font-semibold"><WordReveal2 delay={8} text="What We Are Good At"/></h2>
    
          <h3 className="mt-4 text-lg font-semibold"><WordReveal2 delay={9} text="App Development"/></h3>
          <p className="text-black">
            <WordReveal2 delay={10.5} text="We deliver end-to-end mobile and web application development services, building high-performance, scalable, and secure applications tailored to your business needs and user expectations."/>
          </p>
    
          <h3 className="mt-4 text-lg font-semibold"><WordReveal2 delay={14} text="Modern Technology Stack"/></h3>
          <p className="text-black">
            <WordReveal2 delay={15} text="Our expertise spans modern front-end and back-end technologies, cloud platforms, and cross-platform frameworks, enabling us to create robust, future-ready applications with seamless performance across devices."/>
          </p>
    
          <h3 className="mt-4 text-lg font-semibold"><WordReveal2 delay={17} text="User-Centric Design & Agility"/></h3>
          <p className="text-black">
           <WordReveal2 delay={18} text= "We combine intuitive UI/UX design with agile development practices to ensure fast delivery, continuous improvement, and applications that provide exceptional user experiences while aligning with business goals."/>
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
                className="ml-140 mb-3 mt-5 inline-flex items-center justify-center px-8 py-4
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
    backgroundImage: `url(${cp})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
  }}
>
  <div className="absolute inset-0 bg-black/50 group-hover:bg-black/60 transition"></div>

  <h3 className="absolute inset-0 flex items-center justify-center text-white text-3xl font-bold">
   Cross-Platform Super Apps
  </h3>
</div>

      {/* Card 2 */}
      <div
  className="relative h-65 rounded-2xl overflow-hidden group 
             shadow-xl shadow-[#84e3f8] hover:shadow-md 
             transform hover:scale-105 
             transition-all duration-300"
  style={{
    backgroundImage: `url(${od})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
  }}
>
  <div className="absolute inset-0 bg-black/50 group-hover:bg-black/60 transition"></div>

  <h3 className="absolute inset-0 flex items-center justify-center text-white text-3xl font-bold">
    On-Device AI Integration
  </h3>
</div>

      {/* Card 3 */}
     <div
  className="relative h-65 rounded-2xl overflow-hidden group 
             shadow-xl shadow-[#84e3f8] hover:shadow-md 
             transform hover:scale-105 
             transition-all duration-300"
  style={{
    backgroundImage: `url(${Ar})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
  }}
>
  <div className="absolute inset-0 bg-black/50 group-hover:bg-black/60 transition"></div>

  <h3 className="absolute inset-0 flex items-center justify-center text-white text-3xl font-bold">
    AR/VR Integration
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

export default AppDevelopment;
