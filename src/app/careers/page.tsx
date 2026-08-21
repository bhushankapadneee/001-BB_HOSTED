import SubpageHero from "@/components/shared/SubpageHero";
import CareersContent from "@/app/careers/_components/CareersContent";

export default function CareersPage() {
  return (
    <>
      <SubpageHero
        badge="Careers at Botbruz"
        title="Build real robotics with us."
        description="Work across hardware, education and field delivery."
        primary={{ label: "View Open Roles", href: "#roles" }}
      />
      <CareersContent />
    </>
  );
}
