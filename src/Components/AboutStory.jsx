import AboutImg from "../images/images/gallery/about1.jpg";

const AboutStory = () => {
  return (
    <section className="about-story md:flex  md:items-center  md:justify-center md:py-20 md:px-10 px-4 bg-white ">
      <div className="md:w-1/3 flex flex-col  space-y-6 ">
        {[
          "Be the majority have suffered alteration in some form, by injected humour.",
          "Psum available be the majority have suffered alteration in some form, by injected humour.",
          "Available be the majority have suffered alteration in some form, by injected humour.",
          "Humour available be the majority have suffered alteration in some form, by injected.",
        ].map((text, index) => (
          <div key={index} className="flex items-center space-x-4">
            <div className="bg-red-100 rounded-full p-3">
              <svg
                className="w-6 h-6 text-red-600"
                fill="currentcolor"
                viewBox="0 0 20 20"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fillRule="evenodd"
                  d="M16.707 5.293a1 1 0 010 1.414L9 14.414l-3.707-3.707a1 1 0 00-1.414 1.414l4.414 4.414a1 1 0 001.414 0l8.414-8.414a1 1 0 00-1.414-1.414z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            <p className="text-gray-700 text-base">{text}</p>
          </div>
        ))}
      </div>

      <div className="md:w-1/3 flex justify-content px-6 py-4">
        <img
          src={AboutImg}
          alt="About Our Story"
          className="object-cover rounded-md max-h-[400px]"
        />
      </div>

      <div className=" relative md:w-1/3 flex flex-col justify-center px-6 ">
        <span className="absolute top-0 left-1/6 transform -translate-x-1/2 w-18 h-1 bg-red-600 "></span>
        <div className="border-1-4 border-red-600 pl-6 mb-6">
          <h2 className="text-5xl font-extrabold uppercase text-black pt-11">
            about our story
          </h2>
        </div>
        <p className="text-gray-700 mb-6  font-open-sans-serif">
          There are many variations of passages of Lorem Ipsum available be the
          majority have suffered alteration in some form, by injected humour or
          randomisd words.
        </p>
        <button className="border-2 border-red-600 text-red-600 uppercase font-bold w-[150px] h-[50px] hover:bg-red-600 hover:text-white transition duration-300 cursor-pointer">
          book now
        </button>
      </div>
    </section>
  );
};

export default AboutStory;
