import Navbar from "../components/Navbar/Navbar";
import Hero from "../components/Hero/Hero";
import Trusted from "../components/home/Trusted/Trusted";
import Stats from "../components/Stats/Stats";
import Categories from "../components/Categories/Categories";
import FeaturedFreelancers from "../components/FeaturedFreelancers/FeaturedFreelancers";
import HowItWorks from "../components/HowItWorks/HowItWorks";
import Testimonials from "../components/home/Testimonials/Testimonials";
import CTA from "../components/home/CTA/CTA";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Trusted />
      <Stats />
      <Categories />
      <FeaturedFreelancers />
      <HowItWorks />
      <Testimonials />
      <CTA />
    </>
  );
}