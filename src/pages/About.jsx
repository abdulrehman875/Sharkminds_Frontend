import React from "react";
import shahzain from "../assets/shahzain.jpeg";
import ali from "../assets/ali.jpeg";
import cto from "../assets/cto.jpeg";
import legal from "../assets/legal.jpeg";
import FadeInSection from "../components/FadeInSection";
import WordReveal from "../components/WordReveal";
import OurPartner from "../components/OurPartner";
import ScrollToTop from "../components/ScrollToTop";

const About = () => {
  const directors = [
    {
      img: shahzain,
      name: "Shah Zain",
      role: "Co-Founder &CEO",
      bio: "Co-founder and CEO at SharkMind AI, driving innovation and strategic growth with over 4 years of experience in artificial intelligence and enterprise systems."
    },
    {
      img: cto,
      name: "Abdul Rehman",
      role: "Co-Founder & CTO",
      bio: "Chief Technology Officer at SharkMind AI, spearheading technology strategy, innovation, and scalable enterprise solutions with deep expertise in artificial intelligence and system architecture."
    },
    {
      img: ali,
      name: "Ali Usama",
      role: "Co-Founder & Managing Director",
      bio: "Expert in machine learning operations and responsible for team leadership, technology growth, and AI research advancements."
    },
     {
      img: legal,
      name: "Khurram Noor",
      role: "Legal Director",
      bio: "Legal Director at SharkMind AI, leading corporate governance, compliance, and strategic legal initiatives with extensive experience in technology and enterprise law."
    }
  ];

  return (
     
    <div className="w-full py-16 px-6 bg-gray-50">
      <ScrollToTop />
      <FadeInSection>
      {/* Heading */}
      <h1 className="text-center text-4xl font-bold mb-8">
        About <span className="text-[#84e3f8]">Us</span>
      </h1>
      </FadeInSection>

<FadeInSection>
      <p className="max-w-3xl mx-auto text-center text-gray-600 text-lg leading-relaxed mb-14">
        <WordReveal text="SharkMind AI builds intelligent, scalable digital solutions by combining AI, automation, and modern technology. We help businesses innovate, streamline operations, and grow through secure, future-ready systems." />
      </p>
</FadeInSection>
<FadeInSection>
      {/* Director Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto ">
        {directors.map((director, index) => (
          <div 
            key={index}
            className="bg-white shadow-md  text-black text-lg leading-relaxed
  border border-gray-300 rounded-2xl
  p-6
  transition-all duration-300
  hover:border-[#84e3f8]
  cursor-pointer
  hover:shadow-[0_0_20px_rgba(132,227,248,0.8)]"
          >
            <img
              src={director.img}
              alt={director.name}
              className="w-full h-64 object-cover rounded-xl"
            />

            <div className=" text-center">
              <h2 className="text-2xl font-bold text-gray-800">{director.name}</h2>
              <p className="text-[#84e3f8] font-semibold text-sm mt-1">{director.role}</p>
              <p className="text-gray-600 text-sm leading-relaxed mt-3">{director.bio}</p>
            </div>
          </div>
        ))}
      </div>
</FadeInSection>
 
 <FadeInSection>
      {/* Mission Section */}
      <div className="max-w-5xl mx-auto mt-20 text-center">
        <h2 className="text-3xl font-bold mb-4">
          Our <span className="text-[#84e3f8]">Mission</span>
        </h2>
       <p className="
  text-black bg-white/70 text-lg leading-relaxed
  border border-gray-300 rounded-2xl
  p-6
  transition-all duration-300
  hover:border-[#84e3f8]
  hover:shadow-[0_0_20px_rgba(132,227,248,0.8)]
">
  <WordReveal text="Our mission is to build intelligent, autonomous systems that enhance modern businesses, streamline operations, and empower organizations to make faster, smarter, and safer decisions." />
</p>
      </div>
</FadeInSection>

<FadeInSection>
      {/* Vision Section */}
      <div className="max-w-5xl mx-auto mt-16 text-center">
        <h2 className="text-3xl font-bold mb-4">
          Our <span className="text-[#84e3f8]">Vision</span>
        </h2>
        <p className=" text-black bg-white/70 text-lg leading-relaxed
  border border-gray-300 rounded-2xl
  p-6
  transition-all duration-300
  hover:border-[#84e3f8]
  hover:shadow-[0_0_20px_rgba(132,227,248,0.8)]">
    <WordReveal text="We envision a world where AI becomes a seamless partner improving industries, elevating human potential, and shaping an innovative, data-driven future for everyone." />
        </p>
      </div>
</FadeInSection>

<FadeInSection>
      {/* Values Section */}
      <div className="max-w-5xl mx-auto mt-16">
        <h2 className="text-3xl font-bold text-center mb-6">
          Our <span className="text-[#84e3f8]">Values</span>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          
          <div className=" text-black bg-white/70 text-lg leading-relaxed
  border border-gray-300 rounded-2xl
  p-6
  transition-all duration-300
  hover:border-[#84e3f8]
  hover:shadow-[0_0_20px_rgba(132,227,248,0.8)]">
            <h3 className="font-bold text-xl mb-2 text-gray-800"><WordReveal text="Innovation"/></h3>
            <p className="text-gray-600 text-sm"><WordReveal text="We push boundaries to develop cutting-edge AI solutions."/></p>
          </div>

          <div className=" text-black bg-white/70 text-lg leading-relaxed
  border border-gray-300 rounded-2xl
  p-6
  transition-all duration-300
  hover:border-[#84e3f8]
  hover:shadow-[0_0_20px_rgba(132,227,248,0.8)]">
            <h3 className="font-bold text-xl mb-2 text-gray-800"><WordReveal text="Integrity"/></h3>
            <p className="text-gray-600 text-sm"><WordReveal text="We build trustworthy, transparent and ethical AI systems."/></p>
          </div>

          <div className=" text-black bg-white/70 text-lg leading-relaxed
  border border-gray-300 rounded-2xl
  p-6
  transition-all duration-300
  hover:border-[#84e3f8]
  hover:shadow-[0_0_20px_rgba(132,227,248,0.8)]">
            <h3 className="font-bold text-xl mb-2 text-gray-800"> <WordReveal text="Excellence" /></h3>
            <p className="text-gray-600 text-sm"> <WordReveal text="We deliver high-performance solutions that exceed expectations." /></p>
          </div>

        </div>
      </div>
</FadeInSection>

<FadeInSection>
      {/* Company Story */}
      <div className="max-w-5xl mx-auto mt-20 text-center">
        <h2 className="text-3xl font-bold mb-4">
          Our <span className="text-[#84e3f8]">Story</span>
        </h2>
        <p className=" text-black bg-white/70 text-lg leading-relaxed
  border border-gray-300 rounded-2xl
  p-6
  transition-all duration-300
  hover:border-[#84e3f8]
  hover:shadow-[0_0_20px_rgba(132,227,248,0.8)]">
    <WordReveal text="SharkMind AI was founded with a vision to make artificial intelligence accessible and impactful. Starting as a small team of passionate engineers, we have evolved into a global AI solutions provider specializing in Agentic AI, Computer Vision, NLP, AI Security, and industry-specific AI applications. Our journey continues as we innovate, collaborate, and shape the future of AI." />
        </p>
      </div>
</FadeInSection>
    </div>
  );
};

export default About;
