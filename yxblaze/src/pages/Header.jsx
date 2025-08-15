import React, { useState } from "react";
import { MenuIcon, XIcon } from "lucide-react";
import logo from "../images/logo.png";
import { FaWhatsapp } from "react-icons/fa";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="bg-black/50 bg-opacity-90 sticky top-0 z-50 rounded-br-[4rem] border-b border-[#c09976]  ">
      <a
        href="https://wa.me/+2347051227904"
        target="_blank"
        className="md:flex md:items-center md:gap-[5px] fixed bottom-[20px] animate-pulse duration-500 bg-[#25d366] md:px-[20px] md:py-[10px] py-[10px] px-[10px] rounded-[50%] md:rounded-[10px] md:text-[16px] right-[20px] "
      >
        <FaWhatsapp className="text-[2rem]" />
        <span className="hidden md:block ">Chat on WhatsApp</span>
      </a>
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <div className="flex items-center">
          <img src={logo} alt="" className="w-[8rem]" />
        </div>
        <nav className="hidden md:block">
          <ul className="flex space-x-8">
            <li>
              <a
                href="#about"
                className="hover:bg-[#c09976] rounded-[50%] hover:py-[10px] hover:px-[1rem] transition duration-500 ease-out "
              >
                About
              </a>
            </li>
            <li>
              <a
                href="#gallery"
                className="hover:bg-[#c09976] rounded-[50%] hover:py-[10px] hover:px-[1rem] transition duration-500 ease-out"
              >
                Gallery
              </a>
            </li>
            <li>
              <a
                href="#knowledge"
                className="hover:bg-[#c09976] rounded-[50%] hover:py-[10px] hover:px-[1rem] transition duration-500 ease-out "
              >
                Knowledge
              </a>
            </li>
            <li>
              <a
                href="#faq"
                className="hover:bg-[#c09976] rounded-[50%] hover:py-[10px] hover:px-[1rem] transition duration-500 ease-out "
              >
                FAQ
              </a>
            </li>
          </ul>
        </nav>
        <div className="hidden md:block">
          <a
            href="#booking"
            className="bg-[#c09976] rounded-[10px] text-white px-6 py-2 font-medium transition-colors"
          >
            Book Now
          </a>
        </div>
        <button className="md:hidden text-white" onClick={toggleMenu}>
          {isMenuOpen ? <XIcon size={24} /> : <MenuIcon size={24} />}
        </button>
      </div>
      {isMenuOpen && (
        <nav className="md:hidden bg-gray-900 border-t border-gray-800">
          <ul className="flex flex-col">
            <li>
              <a
                href="#about"
                className="block px-4 py-3 hover:bg-gray-800"
                onClick={toggleMenu}
              >
                About
              </a>
            </li>
            <li>
              <a
                href="#gallery"
                className="block px-4 py-3 hover:bg-gray-800"
                onClick={toggleMenu}
              >
                Gallery
              </a>
            </li>
            <li>
              <a
                href="#knowledge"
                className="block px-4 py-3 hover:bg-gray-800"
                onClick={toggleMenu}
              >
                Knowledge
              </a>
            </li>
            <li>
              <a
                href="#faq"
                className="block px-4 py-3 hover:bg-gray-800"
                onClick={toggleMenu}
              >
                FAQ
              </a>
            </li>
            <a
              href="#booking"
              className="bg-[#c09976] rounded-[5px] text-center text-white px-6 py-2 font-medium transition-colors"
            >
              Book Now
            </a>
          </ul>
        </nav>
      )}
    </header>
  );
}
