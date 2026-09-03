import SubpageHero from "@/components/shared/SubpageHero";
import SubpageEnquiry from "@/components/shared/SubpageEnquiry";
import Process from "@/app/about/_components/Process";
import Leadership from "@/app/about/_components/Leadership";

export default function AboutPage() {
  return (
    <>
      <SubpageHero badge="About Botbruz" title="From the competition floor to a national ecosystem." description="A passion-led team building one connected robotics ecosystem for India." primary={{ label: "Our Story", href: "#about" }} secondary={{ label: "Start a Project", href: "#apply" }} />
      <Process />
      <Leadership />
      <SubpageEnquiry eyebrow="Build with Botbruz" description="Share your goal. We’ll connect the right experience, program or hardware around it." />
    </>
  );
}
