import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Ai from "../assets/Ai.webp";
import Web from "../assets/Web.jpg";
import App from "../assets/App.avif";
import Dev from "../assets/Dev.jpg";
import legal from "../assets/legal.jpeg";
import custom from "../assets/custom.png";
import Ui from "../assets/Ui.png";
import Data from "../assets/Data.png";
import Cyber from "../assets/Cyber.png";
import cloud from "../assets/cloud.png";
import ecommerce from "../assets/ecommerce.png";
import design from "../assets/design.png";
import WordReveal from "./WordReveal";

const OurServices = () => {
  const navigate = useNavigate();
  const [showAll, setShowAll] = useState(false);

  const services = [
    {
      img: Ai,
      name: "AI",
      role: "Artificial Intelligence Solutions",
      path: "/Ai",
    },
    {
      img: Web,
      name: "Web",
      role: "Web Development",
      path: "/Web",
    },
    {
      img: App,
      name: "App",
      role: "Mobile App Development",
      path: "/App",
    },
    {
      img: Dev,
      name: "DevOps",
      role: "DevOps & CI/CD",
      path: "/DevOps",
    },
    {
      img: custom,
      name: "Custom Software Development",
      role: "Customized Software Solutions",
      path: "/CustomSoftware",
    },
    {
      img: Ui,
      name: "UI/UX",
      role: "UI/UX Design",
      path: "/UiUx",
    },
    {
      img: Data,
      name: "Data",
      role: "Data Analytics",
      path: "/Data",
    },
    {
      img: Cyber,
      name: "Security",
      role: "Cyber Security",
      path: "/Security",
    },
     {
      img: cloud,
      name: "Cloud Computing",
      role: "Cloud Solutions",
      path: "/Cloud",
    },
     {
      img: ecommerce,
      name: "E-commerce",
      role: "E-commerce Solutions",
      path: "/Ecommerce",
    },
     {
      img: design,
      name: "Design & Development",
      role: "Design & Development Services",
      path: "/Design",
    },
  ];

  const visibleServices = showAll ? services : services.slice(0, 4);

  return (
    <div className="w-full py-16 px-6 bg-gray-50">
      <h1 className="text-center text-4xl font-bold mb-8">
        Our <span className="text-[#84e3f8]">Services</span>
      </h1>

      <p className="max-w-3xl mx-auto justify-center text-center text-gray-600 text-lg mb-14">
       <WordReveal text="At SharkMind AI, we bring together decades of combined experience in artificial intelligence, automation, and digital transformation."/>
      </p>

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
        {visibleServices.map((service, index) => (
          <div
            key={index}
            onClick={() => navigate(service.path)}
            className="relative h-80 rounded-2xl overflow-hidden shadow-lg cursor-pointer
                       hover:scale-105 transition-all duration-300"
            style={{
              backgroundImage: `url(${service.img})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            <div className="absolute inset-0 bg-black/40"></div>

            <div className="absolute top-0 left-0 right-0 p-4 text-center z-10">
              <h2 className="text-xl font-bold text-white"><WordReveal text={service.name}/></h2>
              <p className="text-[#84e3f8] text-sm font-semibold mt-1">
               <WordReveal text= {service.role}/>
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* See More / Less Button */}
      {services.length > 4 && (
        <div className="flex justify-center mt-12">
          <button
            onClick={() => setShowAll(!showAll)}
            className="px-8 py-3 h-10 w-35 rounded-full bg-[#84e3f8] text-black text-sm 
                       hover:bg-black hover:text-white transition-all duration-300"
          >
            {showAll ? "See Less" : "See More"}
          </button>
        </div>
      )}
    </div>
  );
};

export default OurServices;
