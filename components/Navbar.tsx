"use client";

import { useState, useEffect } from "react";
import { Menu, X, ChevronDown } from "lucide-react";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const destinationsData = [
    { name: "Bali", tag: "TRENDING" },
    { name: "Maldives", tag: "HONEYMOON" },
    { name: "Thailand", tag: "BUDGET" },
    { name: "Dubai" },
    { name: "Switzerland" },
    { name: "Vietnam" },
    { name: "Abu Dhabi", tag: "POPULAR" },
    { name: "France" },
    { name: "Singapore" },
    { name: "Australia" },
  ];

  const packagesData = [
    "International Tour Packages",
    "Europe Packages",
    "Thailand Packages",
    "Australia Packages",
    "Dubai Packages",
    "Japan Packages",
    "Maldives Packages",
    "Vietnam Packages",
    "Singapore Packages",
  ];

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-black/80 backdrop-blur-xl shadow-lg"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-center h-20">
            
            {/* LOGO */}
            <a href="/" className="flex items-center gap-3 group">
              <div className="flex flex-col space-y-1 transition-all group-hover:scale-[1.05]">
                <div className="w-10 h-3 bg-red-500 rounded"></div>
                <div className="w-10 h-2 bg-teal-400 rounded"></div>
                <div className="w-10 h-3 bg-yellow-400 rounded"></div>
              </div>
              <span className="text-white text-xl font-semibold tracking-wide">
                pickyourtrail
              </span>
            </a>

            {/* DESKTOP NAV */}
            <div className="hidden md:flex items-center gap-10">

              {/* Explore Destinations */}
              <div
                className="relative"
                onMouseEnter={() => setActiveDropdown("destinations")}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <button className="flex items-center text-white hover:text-orange-400 transition font-medium gap-1">
                  Explore Destinations
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      activeDropdown === "destinations" ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {/* DROPDOWN */}
                {activeDropdown === "destinations" && (
                  <div className="absolute left-1/2 -translate-x-1/2 mt-4 w-[650px] bg-white rounded-2xl shadow-xl p-6 animate-[fadeIn_0.2s_ease-out]">
                    <div className="grid grid-cols-3 gap-6">
                      {destinationsData.map((dest) => (
                        <a
                          key={dest.name}
                          className="flex justify-between items-center text-gray-700 hover:text-orange-500 transition font-medium cursor-pointer"
                        >
                          {dest.name}
                          {dest.tag && (
                            <span className="text-[10px] bg-orange-100 text-orange-600 px-2 py-1 rounded">
                              {dest.tag}
                            </span>
                          )}
                        </a>
                      ))}

                      <a className="font-semibold text-gray-900 hover:text-orange-500 transition">
                        Explore 40+ Destinations →
                      </a>
                    </div>
                  </div>
                )}
              </div>

              {/* PACKAGES */}
              <div
                className="relative"
                onMouseEnter={() => setActiveDropdown("packages")}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <button className="flex items-center text-white hover:text-orange-400 transition font-medium gap-1">
                  Holiday Packages
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      activeDropdown === "packages" ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {activeDropdown === "packages" && (
                  <div className="absolute left-1/2 -translate-x-1/2 mt-4 w-[650px] bg-white rounded-2xl shadow-xl p-6 animate-[fadeIn_0.2s_ease-out]">
                    <div className="grid grid-cols-3 gap-6">
                      {packagesData.map((pkg) => (
                        <a
                          key={pkg}
                          className="text-gray-700 hover:text-orange-500 transition font-medium cursor-pointer"
                        >
                          {pkg}
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* RIGHT SIDE */}
            <div className="flex items-center gap-4">
              <button className="hidden md:block px-6 py-2 border-2 border-orange-500 text-white hover:bg-orange-500 hover:text-white transition rounded-lg">
                Login
              </button>

              {/* MOBILE ICON */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="p-2 text-white hover:bg-white/10 rounded-lg transition"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* MOBILE DRAWER */}
        {isMenuOpen && (
          <div className="md:hidden bg-white shadow-xl">
            <div className="px-6 py-4 space-y-3 max-h-[75vh] overflow-y-auto animate-[slideDown_0.25s_ease-out]">

              {/* MOBILE DESTINATIONS */}
              <details className="group">
                <summary className="flex justify-between items-center px-2 py-3 text-gray-800 font-medium cursor-pointer">
                  Explore Destinations
                  <ChevronDown className="group-open:rotate-180 transition" />
                </summary>

                <div className="pl-4 space-y-1 mt-2">
                  {destinationsData.map((item) => (
                    <a
                      key={item.name}
                      className="flex justify-between px-3 py-2 rounded-lg hover:bg-orange-50 text-gray-700 text-sm"
                    >
                      {item.name}
                      {item.tag && (
                        <span className="text-[9px] bg-orange-100 text-orange-600 px-2 py-0.5 rounded">
                          {item.tag}
                        </span>
                      )}
                    </a>
                  ))}
                </div>
              </details>

              {/* MOBILE PACKAGES */}
              <details className="group">
                <summary className="flex justify-between items-center px-2 py-3 text-gray-800 font-medium cursor-pointer">
                  Holiday Packages
                  <ChevronDown className="group-open:rotate-180 transition" />
                </summary>

                <div className="pl-4 space-y-1 mt-2">
                  {packagesData.map((pkg) => (
                    <a
                      key={pkg}
                      className="block px-3 py-2 rounded-lg hover:bg-orange-50 text-gray-700 text-sm"
                    >
                      {pkg}
                    </a>
                  ))}
                </div>
              </details>

              <button className="w-full mt-4 px-4 py-3 border-2 border-orange-500 rounded-lg text-orange-500 hover:bg-orange-500 hover:text-white transition font-medium">
                Login
              </button>
            </div>
          </div>
        )}
      </nav>

      <div className="h-20"></div>
    </>
  );
}
