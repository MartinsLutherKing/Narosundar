import Barber1 from "../images/images/gallery/barber1.jpg";
import Barber2 from "../images/images/gallery/barber2.jpg";
import Barber3 from "../images/images/gallery/barber3.jpg";
import Barber4 from "../images/images/gallery/barber4.jpg";
import Barber5 from "../images/images/gallery/barber5.jpg";
import Barber6 from "../images/images/gallery/barber6.jpg";

function TopPrices() {
  const prices = [
    { service: "Special Beard Treatment", price: 40 },
    { service: "Special Beard Treatment", price: 40 },
    { service: "Color Your Beard", price: 40 },
    { service: "Wax Your Beard", price: 40 },
    { service: "Wax Your Beard", price: 40 },
  ];

  return (
    <section className="md:flex md:items-center md:justify-center md:py-20 md:px-10 px-4 bg-white">
      {/* Left column: grid of images */}
      <div className="md:w-1/2 grid grid-cols-3 gap-2">
        {[Barber1, Barber2, Barber3, Barber4, Barber5, Barber6].map(
          (img, idx) => (
            <img
              key={idx}
              src={img}
              alt={`Barber ${idx + 1}`}
              className="object-cover w-full"
            />
          )
        )}
      </div>

      {/* Right column: prices list */}
      <div className="relative md:w-1/2 md:pl-12 mt-8 md:mt-0">
        <span className="absolute top-0 left-1/10  transform -translate-x-1/2 w-18 h-1 bg-red-600 "></span>
        <h2 className="text-5xl font-extrabold uppercase text-black mb-2  pt-11">
          OUR TOP PRICES
        </h2>
        <hr className="border-gray-800 mb-6 mt-7 " />
        <ul>
          {prices.map(({ service, price }, idx) => (
            <li
              key={idx}
              className="flex justify-between items-center border-b border-gray-300 py-3"
            >
              <span className="text-lg font-medium text-black">{service}</span>
              <span className="text-gray-600">
                From <span className="text-red-600 font-bold">${price}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default TopPrices;
