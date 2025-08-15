import React from "react";
import {
  MapPinIcon,
  PhoneIcon,
  ClockIcon,
  MailIcon,
  InstagramIcon,
} from "lucide-react";
import { PiTiktokLogo } from "react-icons/pi";

export function Footer() {
  return (
    <footer className="bg-black text-gray-400">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <h3 className="text-2xl font-bold text-white mb-6">
              <span className="text-[#c09976]">YX</span>BLAZE
            </h3>
            <p className="mb-6">
              Permanent art, crafted with passion. We specialize in custom
              tattoos that tell your unique story through exceptional artistry.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://www.instagram.com/yx_blaze"
                className="text-gray-400 hover:text-[#c09976] transition-colors"
                target="_blank"
              >
                <InstagramIcon size={20} />
              </a>
              <a
                href="https://www.tiktok.com/@blieve101"
                className="text-gray-400 hover:text-[#c09976] transition-colors"
                target="_blank"
              >
                <PiTiktokLogo size={20} />
              </a>
            </div>
          </div>
          <div>
            <h3 className="text-lg font-bold text-white mb-6">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="#gallery"
                  className="hover:text-[#c09976] transition-colors"
                >
                  Gallery
                </a>
              </li>
              <li>
                <a
                  href="#artists"
                  className="hover:text-[#c09976] transition-colors"
                >
                  About
                </a>
              </li>
              <li>
                <a
                  href="#knowledge"
                  className="hover:text-[#c09976] transition-colors"
                >
                  Knowledge
                </a>
              </li>
              <li>
                <a
                  href="#faq"
                  className="hover:text-[#c09976] transition-colors"
                >
                  FAQ
                </a>
              </li>
              <li>
                <a
                  href="#booking"
                  className="hover:text-[#c09976] transition-colors"
                >
                  Book Appointment
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-bold text-white mb-6">Studio Hours</h3>
            <ul className="space-y-3">
              <li className="flex items-center">
                <ClockIcon size={16} className="mr-2" />
                Monday - Friday: 10AM - 8PM
              </li>
              <li className="flex items-center">
                <ClockIcon size={16} className="mr-2" />
                Saturday: 11AM - 7PM
              </li>
              <li className="flex items-center">
                <ClockIcon size={16} className="mr-2" />
                Sunday: 12PM - 6PM
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-bold text-white mb-6">Contact Us</h3>
            <ul className="space-y-3">
              {/* <li className="flex items-start">
                <MapPinIcon size={16} className="mr-2 mt-1 flex-shrink-0" />
                <span>123 Ink Street, Artsville, CA 90210</span>
              </li> */}
              <li className="flex items-center">
                <PhoneIcon size={16} className="mr-2 flex-shrink-0" />
                <span>+234 705 122 7904</span>
              </li>
              <li className="flex items-center">
                <MailIcon size={16} className="mr-2 flex-shrink-0" />
                <span>yxblaze3@gmail.com</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-12 pt-8 text-center">
          <p>
            &copy; {new Date().getFullYear()} YXBLAZE Studio. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
