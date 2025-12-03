import React from "react";
import ServiceImage from "../images/images/gallery/instra2.jpg";

function OurServices() {
  return (
    <section className="flex  flex-col md:flex-row h-[400px] md:h-[500px]">
      <div className="md:w-1/2 bg-black flex  items-center justify-center p-8">
        <h2 className="text-white text-4xl font-bold uppercase">Services</h2>
      </div>

      <div className="md:w-1/2">
        <img
          src={ServiceImage}
          alt="About Us"
          className="w-full h-full object-cover"
        />
      </div>
    </section>
  );
}

export default OurServices;
