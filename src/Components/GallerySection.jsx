import React from "react";
import Image1 from "../images//images/gallery/barber1.jpg";
import Image2 from "../images//images/gallery/barber2.jpg";
import Image3 from "../images//images/gallery/barber3.jpg";
import Image4 from "../images//images/gallery/barber4.jpg";
import Image5 from "../images//images/gallery/barber5.jpg";
import Image6 from "../images//images/gallery/barber6.jpg";

function GallerySection() {
  const Images = [Image1, Image2, Image3, Image4, Image5, Image6];

  return (
    <section className="py-12 px-4 max-w-7xl mx-auto">
      <h2 className="text-center text-4xl font-bold mb-8 uppercase">Gallery</h2>
      <div className="grid  grid-cols-1  sm:grid-cols-2 md:grid-cols-3 gap-6">
        {Images.map((src, index) => (
          <img
            key={index}
            src={src}
            alt={`Gallery image ${index + 1}`}
            className="w-full h-64  object-cover rounded"
          />
        ))}
        ;
      </div>
    </section>
  );
}

export default GallerySection;
