import { useState } from "react";
import BarberImage from "../images/images/gallery/about2.jpg";

function ServicesAccordion() {
  const [openPanel, setOpenPanel] = useState(null);

  const togglePanel = (Panel) => {
    setOpenPanel(openPanel === Panel ? null : Panel);
  };

  const Services = {
    "For Hair": [
      { Service: "Trim Your Hair", Price: 40 },
      { Service: "Special Beard Treatment", Price: 40 },
      { Service: "Color Your Beard", Price: 40 },
      { Service: "Wax Your Beard", Price: 40 },
    ],

    "For Beard": [
      { Service: "Trim Your Hair", Price: 40 },
      { Service: "Special Beard Treatment", Price: 40 },
      { Service: "Color Your Beard", Price: 40 },
      { Service: "Wax Your Beard", Price: 40 },
    ],
  };

  return (
    <section className="md:flex md:items-center md:justify-center  md:py-20 md:px-10 px-4 bg-white">
      <div className="relative md:w-1/2 md:pr-12">
        <span className="absolute top-0 left-1/14 transform -translate-x-1/2 w-18 h-1 bg-red-600 "></span>
        <div className="border-1-4 border-red-600 pl-6  mb-4">
          <h2 className="text-5xl  font-extrabold uppercase text-black pt-11">
            ALL WE DO FOR YOU
          </h2>
        </div>
        {Object.keys(Services).map((Panel) => {
          const isOpen = openPanel === Panel;
          return (
            <div key={Panel} className="mb-4">
              <button
                onClick={() => togglePanel(Panel)}
                className={`w-full text-left  px-6 py-4 font-bold text-lg uppercase flex justify-between items-center ${
                  isOpen ? "bg-red-600  text-white" : "bg-black  text-white "
                }`}
              >
                {Panel}
                <svg
                  className={`w-6 h-6 transform transition-transform duration-300 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M19 9l-7 7-7-7"
                  ></path>
                </svg>
              </button>
              {isOpen && (
                <ul className="border border-t-0 border-gray-300">
                  {Services[Panel].map(({ Service, Price }, idx) => (
                    <li
                      key={idx}
                      className="flex justify-between items-center border-b border-gray-300 py-3 px-6"
                    >
                      <span className="text-base text-black"> {Service} </span>
                      <span className="text-gray-600">
                        From{" "}
                        <span className="text-red-600 font-bold">${Price}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          );
        })}
      </div>
      <div className="md:w-1/2 flex justify-center">
        <img
          src={BarberImage}
          alt="Barber working"
          className="object-cover max-h-[500px] w-auto"
        />
      </div>
    </section>
  );
}

export default ServicesAccordion;
