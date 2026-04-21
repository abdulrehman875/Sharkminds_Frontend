import React from "react";
import heroImg from "../assets/cloud.png";
import OurPartner from "../components/OurPartner";
import { Link } from "react-router-dom";
import web from "../assets/cloud2.png";
import multi from "../assets/multi.png";
import fin from "../assets/fin.png";
import green from "../assets/green.png";
import FadeInSection from "../components/FadeInSection";
import WordReveal2 from "../components/WordReveal2";
import ScrollToTop from "../components/ScrollToTop";

const Cloud = () => {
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
            <WordReveal2 delay={0} text="Cloud Computing"/>
          </p>

          <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
            <WordReveal2 delay={1} text= "Where People Drive Innovation"/>
          </h1>

          <p className="text-gray-200 text-lg mb-8">
            <WordReveal2 delay={2} text="“We’re more than a cloud computing development service we’re a people-first digital partner that grows your business together.”"/>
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
           <WordReveal2 delay={0} text="SharkMind AI delivers advanced cloud computing solutions designed to accelerate intelligent digital transformation. Leveraging state-of-the-art cloud platforms, scalable architectures, and automation tools, we build secure, flexible, and custom cloud systems that empower organizations to innovate, scale, and operate with speed, reliability, and efficiency."/>
          </p>
    
          <p className="mt-3 text-black">
           <WordReveal2 delay={6.5} text= "Our solutions are engineered to transform complex data into meaningful intelligence, enabling businesses to unlock new possibilities across products, services, and customer experiences. give this as well "/>
          </p>
    
          <h2 className="mt-6 text-xl font-semibold"><WordReveal2 delay={10} text="What We Are Good At"/></h2>
    
          <h3 className="mt-4 text-lg font-semibold"><WordReveal2 delay={11} text="Cloud Infrastructure & Development"/></h3>
          <p className="text-black">
           <WordReveal2 delay={12} text= "Designing and deploying custom cloud solutions capable of handling complex workloads, ensuring scalability, security, and high performance tailored to your business needs."/>
          </p>
    
          <h3 className="mt-4 text-lg font-semibold"><WordReveal2 delay={15} text="Cloud Tools & Frameworks"/></h3>
          <p className="text-black"><WordReveal2 delay={16} text= "Deep expertise in industry-leading cloud platforms, containerization, and orchestration tools—including AWS, Azure, Google Cloud, Kubernetes, and Docker to build robust, future-ready cloud systems."/>
          </p>
    
          <h3 className="mt-4 text-lg font-semibold"><WordReveal2 delay={20} text="Data-Driven Cloud Innovation"/></h3>
          <p className="text-black">
            <WordReveal2 delay={21} text="Harnessing structured and unstructured data in the cloud to optimize operations, automate workflows, and drive measurable business outcomes through intelligent, scalable solutions."/>"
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
    backgroundImage: `url(${multi})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
  }}
>
  <div className="absolute inset-0 bg-black/50 group-hover:bg-black/60 transition"></div>

  <h3 className="absolute inset-0 flex items-center justify-center text-white text-2xl font-bold">
    Multi-Cloud Orchestration
  </h3>
</div>

      {/* Card 2 */}
      <div
  className="relative h-65 rounded-2xl overflow-hidden group 
             shadow-xl shadow-[#84e3f8] hover:shadow-md 
             transform hover:scale-105 
             transition-all duration-300"
  style={{
    backgroundImage: `url(${fin})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
  }}
>
  <div className="absolute inset-0 bg-black/50 group-hover:bg-black/60 transition"></div>

  <h3 className="absolute inset-0 flex items-center justify-center text-white text-2xl font-bold">
    FinOps
  </h3>
</div>

      {/* Card 3 */}
     <div
  className="relative h-65 rounded-2xl overflow-hidden group 
             shadow-xl shadow-[#84e3f8] hover:shadow-md 
             transform hover:scale-105 
             transition-all duration-300"
  style={{
    backgroundImage: `url(${green})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
  }}
>
  <div className="absolute inset-0 bg-black/50 group-hover:bg-black/60 transition"></div>

  <h3 className="absolute inset-0 flex items-center justify-center text-white text-2xl font-bold">
    Green Cloud Computing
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

export default Cloud;
