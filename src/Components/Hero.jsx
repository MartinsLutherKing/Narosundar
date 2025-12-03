import heroImg from "../images/images/hero/h1_hero1.jpg";
import scissor from "../images/images/icons/scissors.svg";

function Hero() {
  return (
    <section className="md:flex md:h-[500px]">
      <div className="md:flex md:items-center md:justify-end w-full md:w-1/2 lg:2/5 md:pl-24 pl-8 pr-0 bg-primary text-white py-8 md:py-0 ">
        <div className="flex flex-col justify-center item-start pr-65 ">
          <img src={scissor} alt="scissor" className="w-[50px]" />
          <h1 className="text-3xl md:text-4xl lg:text-7xl font-[900] font-chivo uppercase pr-12 my-4 ">
            We're the <br /> last of <br /> breed
          </h1>
          <p className="text-base sm:text-2xl mb-4 ">
            Achieve Your Dream Style
          </p>
          <button className="text-white bg-secondary w-[200px] h-[70px] uppercase font-bold text-base cursor-pointer hover:bg-white hover:text-red-500">
            Book Now
          </button>
        </div>
      </div>

      <div className="hidden md:block md:w-1/2 lg:3/5 md:h-[500px]">
        <img
          src={heroImg}
          alt="hero image"
          className="object-cover w-full h-full"
        />
      </div>
    </section>
  );
}

export default Hero;
