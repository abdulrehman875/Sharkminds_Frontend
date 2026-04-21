import React from "react";
import { useNavigate } from "react-router-dom";

const Footer = () => {
  const navigate = useNavigate();

  return (
    <footer className="w-full bg-linear-to-r from-[#08466a] to-[#b7c9c8] text-white pt-14 pb-6 px-6 mt-10">
      
      {/* Top Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">

        {/* Logo + About */}
        <div>
          <h2 className="text-2xl font-bold">
            Shark<span className="text-[#84e3f8]">Minds AI</span>
          </h2>
          <p className="text-gray-300 mt-3 text-sm leading-relaxed">
            Building next-generation AI solutions including Agentic AI, 
            Computer Vision, NLP, AI Security, and AI automation for modern businesses.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2 text-gray-300 text-sm">
            <li
              className="hover:text-[#84e3f8] cursor-pointer"
              onClick={() => navigate("/")}
            >
              Home
            </li>
            <li
              className="hover:text-[#84e3f8] cursor-pointer"
              onClick={() => navigate("/about")}
            >
              About Us
            </li>
            <li
              className="hover:text-[#84e3f8] cursor-pointer"
              onClick={() => navigate("/services")}
            >
              Services
            </li>
            <li
              className="hover:text-[#84e3f8] cursor-pointer"
              onClick={() => navigate("/contact")}
            >
              Contact
            </li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="text-lg font-semibold mb-3">AI Services</h3>
          <ul className="space-y-2 text-gray-300 text-sm">
            <li className="hover:text-[#84e3f8] cursor-pointer"  onClick={() => navigate("/Ai")}>Agentic AI</li>
            <li className="hover:text-[#84e3f8] cursor-pointer"  onClick={() => navigate("/Ai")}>Computer Vision</li>
            <li className="hover:text-[#84e3f8] cursor-pointer"  onClick={() => navigate("/Ai")}>NLP Solutions</li>
            <li className="hover:text-[#84e3f8] cursor-pointer"  onClick={() => navigate("/Ai")}>AI in Finance</li>
            <li className="hover:text-[#84e3f8] cursor-pointer"  onClick={() => navigate("/Ai")}>AI Security</li>
            <li className="hover:text-[#84e3f8] cursor-pointer"  onClick={() => navigate("/Ais")}>AI Marketing</li>
          </ul>
        </div>

        {/* Social & Contact */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Contact</h3>
          <p className="text-gray-300 text-sm">
            Email: info@sharkminds.ai
          </p>
          <p className="text-gray-300 text-sm mt-2">
            Location: Pakistan / Remote Worldwide
          </p>

          <div className="flex gap-4 mt-4">
            <a className="hover:text-[#84e3f8] cursor-pointer">🌐</a>
            <a className="hover:text-[#84e3f8] cursor-pointer">🐦</a>
            <a className="hover:text-[#84e3f8] cursor-pointer">💼</a>
            <a className="hover:text-[#84e3f8] cursor-pointer">📸</a>
          </div>
        </div>

      </div>

      {/* Bottom */}
      <div className="mt-12 border-t border-gray-700 pt-5 text-center text-gray-400 text-sm">
        © {new Date().getFullYear()} SharkMinds AI — All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
