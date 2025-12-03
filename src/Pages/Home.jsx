import Hero from "../Components/Hero";
import AboutStory from "../Components/AboutStory";
import TopPrices from "../Components/TopPrices";
import ServicesAccordion from "../Components/ServicesAccordion";
import ServicesCards from "../Components/ServicesCards";
import Testimonials from "../Components/Testimonials";

function Home() {
  return (
    <>
      <Hero />
      <AboutStory />
      <TopPrices />
      <ServicesAccordion />
      <ServicesCards />
      <Testimonials />
    </>
  );
}

export default Home;
