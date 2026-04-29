import { Link } from "react-router-dom";

// Background
import footerBg from "../assets/footer-bg.png";

// Company logos
import radisson from "../assets/compLogo/radisson.png";
import conrad from "../assets/compLogo/conrad.png";
import hyatt from "../assets/compLogo/Hyatt.png";
import ihcl from "../assets/compLogo/ihcl.png";
import hilton from "../assets/compLogo/hilton.png";
import westin from "../assets/compLogo/westin.png";

// Main logo
import homeLogo from "../assets/homeLogo.png";

const Footer = () => {
  return (
    <footer className="w-full ">
      <div
        style={{ backgroundImage: `url(${footerBg})` }}
        className="bg-cover bg-center bg-no-repeat min-h-75 md:h-108 flex flex-col items-center justify-center text-center px-4 md:px-6"
      >
        <h1 className="cormorant text-2xl sm:text-3xl md:text-5xl text-white mb-4 md:mb-6 leading-tight">
          Let’s Build Something Exceptional
        </h1>

        <p className="text-white/70 text-sm sm:text-base md:text-2xl mb-6 md:mb-8">
          Partner with Homeseva for reliable, scalable, and premium solutions.
        </p>

        <button className="bg-[#1f5f95] hover:bg-[#174c78] rounded-full text-white transition px-8 py-3 text-sm font-medium">
          Contact Us
        </button>
      </div>
      <div className="h-auto md:h-46 border-b-10 border-[#fff6e7] px-4 md:px-10 py-6 md:py-0">
        <div className="flex md:items-center md:justify-around gap-8 md:gap-12 overflow-x-auto no-scrollbar">
          <img
            src={radisson}
            alt="radisson"
            className="h-10 md:h-12 object-contain shrink-0"
          />
          <img
            src={conrad}
            alt="conrad"
            className="h-10 md:h-12 object-contain shrink-0"
          />
          <img
            src={hyatt}
            alt="hyatt"
            className="h-16 md:h-25 object-contain shrink-0"
          />
          <img
            src={ihcl}
            alt="ihcl"
            className="h-10 md:h-12 object-contain shrink-0"
          />
          <img
            src={hilton}
            alt="hilton"
            className="h-14 md:h-20 object-contain shrink-0"
          />
          <img
            src={westin}
            alt="westin"
            className="h-10 md:h-12 object-contain shrink-0"
          />
        </div>
      </div>
      <div className="bg-white border-t border-gray-200 text-sm text-gray-700 py-10">
        {/* Top Section */}
        <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {/* Col 1 — Logo + Description */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2">
              {/* Replace src with your actual logo */}
              <img src={homeLogo} alt="Home Seva Logo" width={80} height={80} />
            </div>
            <p className="text-xs text-gray-500 leading-relaxed mt-1">
              Homeseva is a multi-vertical solutions provider delivering
              excellence across prefabricated construction, hygiene systems, and
              hospitality services across India.
            </p>
          </div>

          {/* Col 2 — Our Businesses */}
          <div className="flex flex-col gap-3">
            <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-widest">
              Our Businesses
            </h4>
            <ul className="flex flex-col gap-2.5">
              {[
                "Prefab Construction Solutions",
                "Food Safety & Hygiene Solutions",
                "Premium Hospitality Setup",
                "Hospitality Supply Solutions",
                "Hospitality Rental Solutions",
              ].map((item) => (
                <li key={item}>
                  <Link
                    to="#"
                    className="text-gray-800 hover:text-[#1a3e8f] transition-colors text-[13.5px]"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 — Company */}
          <div className="flex flex-col gap-3">
            <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-widest">
              Company
            </h4>
            <ul className="flex flex-col gap-2.5">
              {["Home", "About Us", "Our Businesses", "Contact"].map((item) => (
                <li key={item}>
                  <Link
                    to="#"
                    className="text-gray-800 hover:text-[#1a3e8f] transition-colors text-[13.5px]"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4 — Contact Card */}
          <div>
            <div className="bg-gray-100 rounded-xl p-5 flex flex-col gap-3">
              <div className="flex items-start gap-2 text-[13.5px] text-gray-700">
                <span className="text-red-500 mt-0.5">📍</span>
                <span>Location (Your office address)</span>
              </div>
              <div className="flex items-center gap-2 text-[13.5px] text-gray-700">
                <span>📞</span>
                <span>Phone Number</span>
              </div>
              <div className="flex items-center gap-2 text-[13.5px] text-gray-700">
                <span>✉️</span>
                <span>Email</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-200">
          <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
            <div className="flex gap-5 text-xs text-gray-500">
              <Link to="#" className="hover:text-gray-800 transition-colors">
                Privacy Policy
              </Link>
              <Link to="#" className="hover:text-gray-800 transition-colors">
                Terms &amp; Conditions
              </Link>
            </div>
            <p className="text-xs text-gray-500">Copyright © 2026 HOMESEVA</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
