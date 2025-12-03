import Services1 from "../images/images/icons/services1.svg";
import Services2 from "../images/images/icons/services2.svg";
import Services3 from "../images/images/icons/services3.svg";
import SectionBg from "../images/images/gallery/section-bg.jpg";
import Barber1 from "../images/images/gallery/barber1.jpg";
import Barber2 from "../images/images/gallery/barber2.jpg";
import Barber3 from "../images/images/gallery/barber3.jpg";
import Barber4 from "../images/images/gallery/barber4.jpg";
import Barber5 from "../images/images/gallery/barber5.jpg";

function ServicesCards() {
  const cards = [
    {
      icon: Services1,
      title: "Stylish hair cut",
      description:
        "Available be the majority have suffered alteration in some form, by injected humour.",
      bgClass: "bg-black text-white",
      hoverClass: "hover:bg-red-600 hover:text-white",
    },
    {
      icon: Services2,
      title: "Cut & hair style",
      description:
        "Available be the majority have suffered alteration in some form, by injected humour.",
      bgClass: "bg-black text-white",
      hoverClass: "hover:bg-red-600 hover:text-white",
    },
    {
      icon: Services3,
      title: "Color & hair wash",
      description:
        "Available be the majority have suffered alteration in some form, by injected humour.",
      bgClass: "bg-black text-white",
      hoverClass: "hover:bg-red-600 hover:text-white",
    },
  ];

  const GalleryImages = [Barber1, Barber2, Barber3, Barber4, Barber5];

  return (
    <section
      className="md:flex md:flex-col md:items-center md:justify-center px-4 py-20 bg-black bg-cover bg-center"
      style={{ backgroundImage: `url(${SectionBg})` }}
    >
      <div className="md:flex md:justify-center md:space-x-6 mb-12">
        {cards.map(({ icon, title, description, bgClass, hoverClass }, idx) => (
          <div
            key={idx}
            className={`flex flex-col items-center rounded-2xl p-8 max-w-xs cursor-pointer relative overflow-hidden group transition-colors duration-500 ease-in-out ${bgClass} ${hoverClass} mb-6 md:mb-0`}
          >
            <img
              src={icon}
              alt={title}
              className="mb-6 w-12 h-12 relative z-10"
            />
            <h3 className="text-xl font-semibold mb-4 text-center relative z-10 group-hover:text-black">
              {title}
            </h3>
            <p className="text-center text-gray-400 relative z-10 group-hover:text-black">
              {description}
            </p>
            <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-in-out transform translate-y-full group-hover:translate-y-0 z-0"></div>
          </div>
        ))}
      </div>
      <div className="flex justify-center space-x-4 w-full max-w-6xl">
        {GalleryImages.map((img, idx) => (
          <img
            key={idx}
            src={img}
            alt={`Barber ${idx + 1}`}
            className="object-cover h-48 rounded-md flex-1"
          />
        ))}
      </div>
    </section>
  );
}

export default ServicesCards;
