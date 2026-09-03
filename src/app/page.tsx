import Hero from "@/app/_components/home/Hero";
import Partners from "@/components/shared/Partners";
import WhyChooseUs from "@/app/_components/home/WhyChooseUs";
import Services from "@/app/_components/home/Services";
import Projects from "@/app/_components/home/Projects";
import LearnerStories from "@/app/_components/home/LearnerStories";
import CTAFooter from "@/app/_components/home/CTAFooter";

export default function Home() {
  return (
    <>
      <Hero />
      <Partners />
      <Services />
      <WhyChooseUs />
      <Projects />
      <LearnerStories />
      <CTAFooter />
    </>
  );
}
