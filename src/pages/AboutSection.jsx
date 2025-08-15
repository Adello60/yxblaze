import React, { useEffect, useState } from "react";
import { InstagramIcon, FacebookIcon, TwitterIcon } from "lucide-react";
import owner from "../images/owner.jpg";

export function ArtistSection() {
  return (
    <section id="about" className="py-20 bg-gray-950">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">About Us</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Meet our skilled tattoo master who transform each visit into a
            ritual of tradition and sophistication, crafting timeless looks with
            precision and care.
          </p>
        </div>
        <div className="lg:flex gap-[2rem] items-center ">
          <div>
            <img
              src={owner}
              alt=""
              className="rounded-[1rem] shadow-lg shadow-[#c09976] "
            />
          </div>
          <div className="lg:w-[50%]">
            <p className="md:text-[1.5rem] pt-[2rem] md:pt-0 ">
              Founder and CEO of YxBlaze, a popular tattoo studio chain in
              Lagos. Babatunde's experience in litigation and asset management
              helped her build a profitable and experiential brick-and-mortar
              concept.
            </p>
            <p className="md:text-[1.5rem]">
              YxBlaze Tattoo Studio offer training courses in learning tattooing
              and piercing skills, chat with us OR book now for more enquires!
            </p>
            <p className="pt-[2rem] font-[600] md:text-[2rem] ">
              “ Our mission is to produce the highest quality work for every
              clients, on every project with full of energy we have ”
            </p>
            <h1 className=" pt-[1rem] text-[1.2rem] ">Babatunde Mabayoje</h1>
            <h1 className="text-[1.2rem]">CEO YX BLAZE</h1>
          </div>
        </div>
      </div>
    </section>
  );
}
