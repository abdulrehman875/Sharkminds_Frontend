import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
import logo from "../assets/logo.png";
import WhatWeDeliverDropdown from "./WhatWeDeliverDropdown";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="bg-linear-to-r from-[#08466a] to-[#b7c9c8] shadow-md fixed w-full top-0 left-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
        {/* Logo on left */}
        <div className="text-gray-800">
  <Link to="/" className="flex items-center">
    <img
      src={logo}
      alt="logo"
      className="h-15  w-auto object-contain transform scale-125"
    />
    <span className="text-white text-lg font-extrabold">
      Sharkmind <span className="text-[#84e3f8]">AI</span>
    </span>
  </Link>
</div>
        {/* Center links */}
        <div className="hidden md:flex flex-1 justify-center gap-10 text-lg">
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive
                ? "text-[#84e3f8] font-semibold"
                : "text-white hover:text-[#84e3f8]"
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/about"
            className={({ isActive }) =>
              isActive
                 ? "text-[#84e3f8] font-semibold"
                : "text-white hover:text-[#84e3f8]"
            }
          >
            About Us
          </NavLink>

          

          <WhatWeDeliverDropdown/>

          <NavLink
            to="/contact"
            className={({ isActive }) =>
              isActive
                 ? "text-[#84e3f8] font-semibold"
                : "text-white hover:text-[#84e3f8]"
            }
          >
            Contact Us
          </NavLink>
          
          <NavLink
            to="/JoinUs"
            className={({ isActive }) =>
              isActive
                 ? "text-[#84e3f8] font-semibold"
                : "text-white hover:text-[#84e3f8]"
            }
          >
            Join Us
          </NavLink>
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden text-gray-700"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div className="md:hidden bg-gradient shadow-lg border-t">
          <div className="flex flex-col items-center py-4 space-y-3 text-lg">
            <NavLink
              to="/"
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                isActive
                  ? "text-[#84e3f8] font-semibold"
                  : "text-white hover:text-[#84e3f8]"
              }
            >
              Home
            </NavLink>

            <NavLink
              to="/about"
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                isActive
                  ? "text-[#84e3f8] font-semibold"
                  : "text-white hover:text-[#84e3f8]"
              }
            >
              About Us
            </NavLink>

             <WhatWeDeliverDropdown/>

            <NavLink
              to="/contact"
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                isActive
                  ? "text-[#84e3f8] font-semibold"
                  : "text-white hover:text-[#84e3f8]"
              }
            >
              Contact Us
            </NavLink>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
