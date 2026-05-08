import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import logo from "../assets/images/about/logo-pdf.png";

const NAV_ITEMS = [
  { label: "Home",    id: "home",     route: "/" },
  { label: "About",   id: "about",    route: "/" },
  { label: "Service", id: "services", route: "/" },
  { label: "Quote",   id: "quote",    route: "/" },
  { label: "Blogs",                   route: "/blogs" },
  { label: "Contact", id: "contact",  route: "/" },
];

export default function Navbar({ isSticky }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate  = useNavigate();
  const location  = useLocation();

  // Lock body scroll when drawer is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    window.scrollTo({
      top: el.getBoundingClientRect().top + window.scrollY - 75,
      behavior: "smooth",
    });
  };

  const handleNavClick = (e, item) => {
    e.preventDefault();
    if (item.route !== "/") {
      navigate(item.route);
    } else if (location.pathname === "/") {
      scrollToSection(item.id);
    } else {
      navigate("/");
      setTimeout(() => scrollToSection(item.id), 200);
    }
    setMenuOpen(false);
  };

  return (
    <>
      <header
        className={`sticky top-0 z-50 bg-white transition-shadow duration-300 ${
          isSticky ? "shadow-md" : ""
        }`}
      >
        <div className="mx-auto flex h-[75px] max-w-7xl items-center justify-between px-6">

          {/* Logo */}
          <button
            onClick={(e) => handleNavClick(e, { id: "home", route: "/" })}
            className="flex items-center focus:outline-none"
          >
            <img src={logo} alt="Solartec Logo" className="h-18 w-auto object-contain" />
          </button>

          {/* Desktop Nav — gap-10 gives more breathing room between items */}
          <nav className="hidden lg:flex items-center gap-10">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.label}
                onClick={(e) => handleNavClick(e, item)}
                className="relative text-[15px] font-semibold tracking-wide text-gray-700
                           hover:text-green-600 transition-colors duration-200 py-1
                           after:absolute after:bottom-0 after:left-0 after:h-[2px]
                           after:w-0 after:bg-green-500 after:transition-all after:duration-250
                           hover:after:w-full"
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Hamburger button — 3 visible bars */}
          <button
            className={`lg:hidden flex flex-col justify-center items-center
                        w-11 h-11 rounded-xl border border-gray-200 gap-[5px]
                        hover:border-green-500 hover:bg-green-50 transition-all duration-200
                        focus:outline-none group`}
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            <span className={`block w-[22px] h-[2px] bg-gray-600 rounded-full origin-center
                              transition-transform duration-300 group-hover:bg-green-600
                              ${menuOpen ? "translate-y-[7px] rotate-45" : ""}`} />
            <span className={`block w-[22px] h-[2px] bg-gray-600 rounded-full
                              transition-all duration-300 group-hover:bg-green-600
                              ${menuOpen ? "opacity-0 scale-x-0" : ""}`} />
            <span className={`block w-[22px] h-[2px] bg-gray-600 rounded-full origin-center
                              transition-transform duration-300 group-hover:bg-green-600
                              ${menuOpen ? "-translate-y-[7px] -rotate-45" : ""}`} />
          </button>

        </div>
      </header>

      {/* Dark overlay */}
      <div
        className={`fixed inset-0 z-40 bg-black/35 transition-opacity duration-300 lg:hidden
                    ${menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
        onClick={() => setMenuOpen(false)}
      />

      {/* Right-side slide-in drawer */}
      <div
        className={`fixed top-0 right-0 z-50 h-full w-72 bg-white shadow-2xl
                    flex flex-col transition-transform duration-300 ease-in-out lg:hidden
                    ${menuOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        {/* Drawer header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
          <img src={logo} alt="Solartec Logo" className="h-10 w-auto object-contain" />
          <button
            onClick={() => setMenuOpen(false)}
            className="w-9 h-9 flex items-center justify-center rounded-lg
                       border border-gray-200 text-gray-500 hover:bg-red-50
                       hover:text-red-500 hover:border-red-200 transition-all duration-200"
          >
            ✕
          </button>
        </div>

        {/* Drawer nav links */}
        <nav className="flex flex-col gap-1 px-4 py-6 flex-1">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.label}
              onClick={(e) => handleNavClick(e, item)}
              className="flex items-center gap-3 px-4 py-[14px] rounded-xl
                         text-[15px] font-semibold text-gray-700 text-left
                         hover:bg-green-50 hover:text-green-600
                         transition-all duration-200 group"
            >
              <span className="w-[6px] h-[6px] rounded-full bg-gray-300
                               group-hover:bg-green-500 transition-colors duration-200 flex-shrink-0" />
              {item.label}
            </button>
          ))}
        </nav>

        {/* Drawer footer */}
        <div className="px-6 py-5 border-t border-gray-100 text-xs text-gray-400">
          © 2025 Solartec. All rights reserved.
        </div>
      </div>
    </>
  );
}