import React, { useState } from "react";
import { tattooImages } from "../jsFiles/tattooImages";

export function GallerySection() {
  const categories = [
    "All",
    "Realism",
    "Minimalism",
    "Abstract",
    "Traditional",
    "Watercolor",
  ];
  const [activeCategory, setActiveCategory] = useState("All");
  const [showAll, setShowAll] = useState(false);
  const filteredImages =
    activeCategory === "All"
      ? tattooImages
      : tattooImages.filter((img) => img.category === activeCategory);
  const imagesToShow = showAll ? filteredImages : filteredImages.slice(0, 8);

  return (
    <section id="gallery" className="py-20 bg-gray-900">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Our Gallery</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Explore our diverse collection of tattoo styles and designs. Each
            piece tells a unique story and showcases our artists' exceptional
            skills.
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              className={`px-6 py-2 rounded-full ${
                activeCategory === category
                  ? "bg-[#c09976] text-white"
                  : "bg-gray-800 text-gray-300 hover:bg-gray-700"
              } transition-colors`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {imagesToShow.map((image, index) => (
            <div
              key={index}
              className="group relative overflow-hidden bg-gray-800 rounded-md"
            >
              {image.url.endsWith(".mp4") || image.url.endsWith(".webm") ? (
                <video
                  src={image.url}
                  className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-110"
                  loop
                  muted
                  playsInline
                  autoPlay
                  controls
                />
              ) : (
                <img
                  src={image.url}
                  className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-110"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <p className="text-gray-300">{image.category}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-12">
          {filteredImages.length > 8 && (
            <button
              className="border border-[#c09976] hover:bg-[#c09976] hover:text-white px-8 py-3 rounded-sm transition-colors"
              onClick={() => setShowAll(!showAll)}
            >
              {showAll ? "View Less" : "View More"}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
