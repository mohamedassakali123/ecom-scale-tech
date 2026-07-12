import { Hero } from "../components/sections/Hero";
import { About } from "../components/sections/About";
import { Services } from "../components/sections/Services";
import { TechStack } from "../components/sections/TechStack";
import { WhyChooseUs } from "../components/sections/WhyChooseUs";
import { Process } from "../components/sections/Process";
import { CTA } from "../components/sections/CTA";

export const Home = () => {
  return (
    <>
      <Hero />
      <About />
      <Services />
      <TechStack />
      <WhyChooseUs />
      <Process />
      <CTA />
    </>
  );
};
