import { NavLink, useLocation } from "react-router-dom";
import { useEffect, useRef, useState } from "react";

const WhatWeDeliverDropdown = () => {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);
  const location = useLocation();

  /* CLOSE ON OUTSIDE CLICK */
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  /* CLOSE ON ROUTE CHANGE */
  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Nav Item */}
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1 text-white hover:text-[#84e3f8]"
      >
        what we provide
        <svg
          className={`w-4 h-4 transition-transform duration-300 ${
            open ? "rotate-180" : ""
          }`}
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {/* FULL WIDTH MEGA MENU */}
      {open && (
        <div
          className="
            fixed left-0 top-[64px] w-full
            h-[calc(100vh-64px)]
            bg-white text-black
            z-50 overflow-y-auto
          "
        >
          <div className="max-w-7xl mx-auto px-10 py-16">
            <h2 className="text-5xl font-bold mb-12">Capabilities</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-32 gap-y-14">
              {/* LEFT */}
              <div className="space-y-12">
                <div>
                  <h3 className="text-xl font-semibold mb-4">
                    Digital Transformation
                  </h3>
                  <ul className="space-y-2 text-black">
                    <li><NavLink to={'/web'}>Web Development</NavLink></li>
                    <li><NavLink to={'/App'}>App Development</NavLink></li>
                    <li><NavLink to={'/CustomSoftware'} >Custom Software Development</NavLink></li>
                    <li><NavLink to={'/UiUx'}>UX/UI Design</NavLink></li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-semibold mb-4">
                    Emerging Technologies
                  </h3>
                  <ul className="space-y-2 text-black">
                    <li><NavLink to={'/Cloud'}>Cloud Computing</NavLink></li>
                    <li><NavLink to={'/Ai'}>Ai & Mechine Learning</NavLink></li>
                  </ul>
                </div>
              </div>

              {/* RIGHT */}
              <div className="space-y-10">
                <NavLink to={'/DevOps'}><h3 className="text-xl font-semibold mb-10">Quality Assurance</h3></NavLink>
                <NavLink to={'/DevOps'}><h3 className="text-xl font-semibold mb-10">DevOps</h3></NavLink>
                <NavLink to={'/Security'}><h3 className="text-xl font-semibold mb-10">Cybersecurity</h3></NavLink>
                

                <div>
                  <h3 className="text-xl font-semibold mb-3">E-commerce</h3>
                  <ul className="space-y-2 text-black">
                    <NavLink to={'/Ecommerce'}><li>Design & Development</li></NavLink>
                    <NavLink to={'/Ecommerce'}><li>Maintenance & Support</li></NavLink>
                    <NavLink to={'/Ecommerce'}><li>Automation & Apps</li></NavLink>
                  </ul>
                </div>

              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default WhatWeDeliverDropdown;
