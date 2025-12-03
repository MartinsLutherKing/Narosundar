import React from "react";
import GalleryImage from "../images/images/gallery/instra4.jpg";

function OurGallery() {
  return (
    <section className="flex  flex-col md:flex-row h-[400px] md:h-[500px]">
      <div className="md:w-1/2 bg-black flex  items-center justify-center p-8">
        <h2 className="text-white text-4xl font-bold uppercase">Gallery</h2>
      </div>

      <div className="md:w-1/2">
        <img
          src={GalleryImage}
          alt="About Us"
          className="w-full h-full object-cover"
        />
      </div>
    </section>
  );
}

export default OurGallery;
