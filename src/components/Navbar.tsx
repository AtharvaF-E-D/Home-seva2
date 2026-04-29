import { Link } from "react-router-dom";
import { useState } from "react";
import homeLogo from "../assets/homeLogo.png";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white/90 border-b border-gray-200">
      
      {/* Container */}
      <div className="flex items-center justify-between px-4 md:px-10 h-16">
        
        {/* Logo */}
        <div className="flex items-center">
          <img
            src={homeLogo}
            alt="logo"
            className="h-12 md:h-16 w-auto object-contain"
          />
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-10 text-[12px] tracking-[2px] text-gray-700 font-medium">
          <Link to="/" className="hover:text-black">HOME</Link>
          <Link to="/about" className="hover:text-black">ABOUT</Link>
          <Link to="/business" className="flex items-center gap-1 hover:text-black">
            OUR BUSINESSES
            <span className="text-[10px]">{">"}</span>
          </Link>
        </div>

        {/* Right Side */}
        <div className="hidden md:flex items-center gap-6">
          <Link to="/contact" className="text-[12px] tracking-[2px] text-gray-700 hover:text-black">
            CONTACT
          </Link>

          <button className="bg-[#1f5f95] text-white text-[12px] tracking-[1px] px-5 py-2 hover:bg-[#174c78]">
            BOOK A CALL
          </button>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden flex flex-col gap-1"
          onClick={() => setIsOpen(!isOpen)}
        >
          <span className="w-6 h-0.5 bg-black"></span>
          <span className="w-6 h-0.5 bg-black"></span>
          <span className="w-6 h-0.5 bg-black"></span>
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 px-6 py-4 flex flex-col gap-4 text-sm tracking-wide">
          <Link to="/" onClick={() => setIsOpen(false)}>HOME</Link>
          <Link to="/about" onClick={() => setIsOpen(false)}>ABOUT</Link>
          <Link to="/business" onClick={() => setIsOpen(false)}>OUR BUSINESSES</Link>
          <Link to="/contact" onClick={() => setIsOpen(false)}>CONTACT</Link>

          <button className="mt-2 bg-[#1f5f95] text-white px-4 py-2">
            BOOK A CALL
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;