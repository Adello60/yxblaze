import React from "react";
import { ChevronDownIcon } from "lucide-react";
import bgImg from "../images/bgImg.jpg";

export function HeroSection() {
  return (
    <section className="relative h-screen flex items-center justify-center bg-black">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-40"
        style={{ backgroundImage: `url(${bgImg})` }}
      ></div>
      <div className="container mx-auto px-4 z-10 text-center">
        <h1 className="text-5xl md:text-7xl font-bold mb-6">
          <span className="text-[#c09976]">YX</span>BLAZE STUDIO
        </h1>
        <p className="text-xl md:text-2xl mb-10 italic max-w-2xl mx-auto">
          "Permanent art, crafted with passion"
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#booking"
            className="bg-[#c09976] text-white px-8 py-3 rounded-sm font-medium transition-colors text-lg"
          >
            Book an Appointment
          </a>
          <a
            href="#gallery"
            className="bg-transparent hover:bg-white/10 border border-white text-white px-8 py-3 rounded-sm font-medium transition-colors text-lg"
          >
            View Our Gallery
          </a>
        </div>
      </div>
      <a
        href="#gallery"
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce"
      >
        <ChevronDownIcon size={32} className="text-white" />
      </a>
    </section>
  );
}
