import { FaFacebookF, FaLinkedinIn } from "react-icons/fa";
import { IoLogoWhatsapp } from "react-icons/io";
import {
  FaInstagram,
  FaLocationDot,
  FaPhone,
} from "react-icons/fa6";
import { MdEmail } from "react-icons/md";
import { IoMdArrowDropright } from "react-icons/io";

const NAV_ITEMS = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Services", id: "services" },
  { label: "Quote", id: "quote" },
  { label: "Blogs", route: "/blogs" },
  { label: "Contact", id: "contact" },
];

const SERVICES = [
  "Solar Panel Installation",
  "Residential Solar",
  "Commercial Solar",
  "Maintenance & Support",
  "Energy Consultation",
];

export default function Footer() {
  const scrollToSection = (id) => {
    const el = document.getElementById(id);

    if (!el) return;

    const y = el.getBoundingClientRect().top + window.scrollY - 75;

    window.scrollTo({
      top: y,
      behavior: "smooth",
    });
  };

  const handleNavClick = (e, item) => {
    e.preventDefault();

    if (item.route) {
      window.location.href = item.route;
      return;
    }

    scrollToSection(item.id);
  };

  return (
    <footer className="bg-[#111827] text-gray-300">
      {/* Main Footer */}
      <div className="mx-auto max-w-7xl px-6 py-14">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          
          {/* Company Info */}
          <div>
            <h2 className="mb-5 text-2xl font-bold text-white">
              RJ Solar Solution Pvt Ltd
            </h2>
 
            <p className="leading-7 text-gray-400">
              We provide modern solar solutions for homes and
              businesses with trusted service and innovative
              technology.
            </p>

            <div className="mt-6 flex gap-3">
              {[
                FaFacebookF,
                FaLinkedinIn,
                FaInstagram,
                IoLogoWhatsapp,
              ].map((Icon, i) => (
                <div
                  key={i}
                  className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/5 text-lg text-white transition-all duration-300 hover:bg-green-500 hover:text-white"
                >
                  <Icon />
                </div>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-5 text-xl font-semibold text-white">
              Quick Links
            </h4>

            <div className="space-y-3">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.label}
                  onClick={(e) => handleNavClick(e, item)}
                  className="flex items-center gap-2 text-gray-400 transition-all duration-300 hover:translate-x-1 hover:text-green-400"
                >
                  <IoMdArrowDropright className="text-lg" />
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="mb-5 text-xl font-semibold text-white">
              Our Services
            </h4>

            <div className="space-y-3">
              {SERVICES.map((service, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 text-gray-400 hover:text-green-400"
                >
                  <IoMdArrowDropright className="text-lg" />
                  {service}
                </div>
              ))}
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="mb-5 text-xl font-semibold text-white">
              Contact Us
            </h4>

            <div className="space-y-5">
              <div className="flex items-start gap-3">
                <div className="mt-1 text-green-400">
                  <FaLocationDot />
                </div>

                <p className="text-gray-400 leading-6">
                  Flat No.143, New Gouri Nagar,
                  <br />
                  Sukhliya Indore, India - 452010
                </p>
              </div>

              <div className="flex items-center gap-3">
                <FaPhone className="text-green-400" />

                <a
                  href="tel:+917724803244"
                  className="hover:text-green-400"
                >
                  +91 7724803244
                </a>
              </div>

              <div className="flex items-center gap-3">
                <MdEmail className="text-green-400 text-xl" />

                <a
                  href="mailto:info@example.com"
                  className="hover:text-green-400"
                >
                  info@example.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
    <div className="border-t border-white/10">
  <div className="mx-auto flex max-w-7xl items-center justify-center px-6 py-5 text-center">
    
    <p className="text-sm text-gray-400">
      © 2026 Bheema Infotech Pvt Ltd. All Rights Reserved.
    </p>

          <div className="flex gap-5 text-sm text-gray-400">
            <a
              href="#"
              className="hover:text-green-400"
            >
              Privacy Policy
            </a>

            <a
              href="#"
              className="hover:text-green-400"
            >
              Terms & Conditions
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}