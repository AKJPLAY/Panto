import Image from "next/image";
import Hero from "./components/Hero/Hero";
import WhyChoosingUs from "./components/WhyChoosingUs/WhyChoosingUs";
import BestSellingSection from "./components/BestSellingSection/BestSellingSection";
import ExperienceSection from "./components/ExperienceSection/ExperienceSection";
import MaterialSection from "./components/MaterialSection/MaterialSection";
import TestimonialsSection from "./components/TestimonialsSection/TestimonialsSection";

export default function Home() {
  return (
    <>
      <Hero />
      <WhyChoosingUs />
      <BestSellingSection />
      <ExperienceSection />
      <MaterialSection />
      <TestimonialsSection />
    </>
  );
}
