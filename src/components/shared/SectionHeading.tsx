import Reveal from "@/components/shared/Reveal";

type SectionHeadingProps = {
  index: string;
  eyebrow?: string;
  title: React.ReactNode;
  description?: string;
  align?: "left" | "center";
};

export default function SectionHeading({ index, eyebrow, title, description, align = "left" }: SectionHeadingProps) {
  return (
    <div className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <Reveal>
        <div className={`mb-3 flex items-center gap-3 ${align === "center" ? "justify-center" : ""}`}>
          <span className="section-index">{index}</span>
          {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
        </div>
      </Reveal>
      <Reveal delay={0.08}>
        <h2 className="section-heading__title">{title}</h2>
      </Reveal>
      {description && (
        <Reveal delay={0.14}>
          <p className="section-heading__description">{description}</p>
        </Reveal>
      )}
    </div>
  );
}
