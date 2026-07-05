import Navbar from "../components/Navbar/Navbar";
import Hero from "../components/Hero/Hero";
import Stats from "../components/Stats/Stats";
import Categories from "../components/Categories/Categories";
import FeaturedFreelancers from "../components/FeaturedFreelancers/FeaturedFreelancers";
import HowItWorks from "../components/HowItWorks/HowItWorks";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Stats />
      <Categories />
      <FeaturedFreelancers />
      <HowItWorks />
    </>
  );
}