import Hero from "@/components/sections/Hero";
import Marquee from "@/components/Marquee";
import FeaturedProjects from "@/components/sections/FeaturedProjects";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import Testimonials from "@/components/sections/Testimonials";
import Process from "@/components/sections/Process";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee
        items={["Branding", "UI/UX Design", "Social Media", "Creative Direction"]}
        className="bg-surface/40"
      />
      <FeaturedProjects />
      <About />
      <Services />
      <Testimonials />
      <Process />
      <Contact />
    </>
  );
}
