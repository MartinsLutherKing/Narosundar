import Customer1 from "../images/images/gallery/Customer1.png";
import Customer2 from "../images/images/gallery/customer2.png";
import Customer3 from "../images/images/gallery/customer3.png";

function Testimonials() {
  const testimonials = [
    {
      quote:
        "Consectetur adipiscing elit, sed do eiusmod tempor dunt ulter labore et dolore magna.",
      name: "Wilma Mumduya",
      image: Customer1,
    },
    {
      quote:
        "Consectetur adipiscing elit, sed do eiusmod tempor dunt ulter labore et dolore magna.",
      name: "Jimmy Changa",
      image: Customer2,
    },
    {
      quote:
        "Consectetur adipiscing elit, sed do eiusmod tempor dunt ulter labore et dolore magna.",
      name: "Wilma Mumduya",
      image: Customer3,
    },
  ];

  return (
    <section className="px-4 py-20 bg-white max-w-7xl mx-auto">
      <div className="relative mb-12">
        <span className="absolute top-0 left-1/2 transform -translate-x-1/2 w-16 h-1 bg-red-600"></span>
        <h2 className="text-4xl font-extrabold uppercase text-center text-black pt-6">
          CUSTOMERS SAY ABOUT US
        </h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {testimonials.map(({ quote, name, image }, idx) => (
          <div key={idx} className="border-t border-gray-300 pt-6 px-6">
            <div className="flex justify-center mb-4">
              {[...Array(5)].map((_, i) => (
                <svg
                  key={i}
                  className="w-6 h-6 text-red-600"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.974a1 1 0 00.95.69h4.18c.969 0 1.371 1.24.588 1.81l-3.388 2.462a1 1 0 00-.364 1.118l1.287 3.974c.3.922-.755 1.688-1.54 1.118l-3.388-2.462a1 1 0 00-1.175 0l-3.388 2.462c-.784.57-1.838-.196-1.539-1.118l1.287-3.974a1 1 0 00-.364-1.118L2.045 9.4c-.783-.57-.38-1.81.588-1.81h4.18a1 1 0 00.95-.69l1.286-3.974z" />
                </svg>
              ))}
            </div>
            <p className="text-lg text-black mb-6">"{quote}"</p>
            <div className="flex items-center space-x-4">
              <img
                src={image}
                alt={name}
                className="w-12 h-12 rounded-full object-cover"
              />
              <span className="text-gray-900 font-medium">{name}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;
