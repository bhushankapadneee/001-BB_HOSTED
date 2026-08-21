import Image from "next/image";

const partners = [
  { name: "Nexus Bhubaneswar", file: "nexus-bhubaneswar.svg" },
  { name: "Nexus Esplanade Delhi", file: "nexus-esplanade-delhi.svg" },
  { name: "Elpro City Square", file: "elpro-city-square.svg" },
  { name: "Forum", file: "forum.svg" },
  { name: "Inorbit Mall", file: "inorbit.svg" },
  { name: "Nexus City Centre", file: "nexus-city-centre.svg" },
  { name: "Flying Panda", file: "flying-panda.svg" },
  { name: "Phoenix Marketcity", file: "phoenix-marketcity.svg" },
  { name: "Parul University", file: "parul-university.svg" },
  { name: "Tapadia City Centre", file: "tapadia.svg" },
  { name: "Nexus Westend", file: "nexus-westend.svg" },
  { name: "Aero Mall", file: "aero-mall.svg" },
  { name: "CP67", file: "cp67.svg" },
  { name: "Kopa Mall", file: "kopa.svg" },
];

function PartnerSequence({ duplicate = false }: { duplicate?: boolean }) {
  return (
    <div className="partner-capsules__sequence" aria-hidden={duplicate || undefined}>
      {partners.map((partner) => (
        <div className="partner-capsule" key={`${duplicate ? "copy-" : ""}${partner.file}`}>
          <div className="partner-capsule__logo">
            <Image
              src={`/partners/${partner.file}`}
              alt={duplicate ? "" : partner.name}
              fill
              className="object-contain"
              sizes="(max-width: 640px) 146px, 184px"
            />
          </div>
        </div>
      ))}
    </div>
  );
}

export default function Partners() {
  return (
    <section className="partner-capsules" id="partners" aria-labelledby="partners-title">
      <div className="partner-capsules__intro">
        <h2 className="partner-capsules__intro-heading">Built to move. Engineered to inspire.</h2>
        <p className="partner-capsules__intro-copy">
          From high-energy robotic experiences to hands-on learning, Botbruz brings engineering into the real world.
        </p>
      </div>

      <div className="partner-capsules__header">
        <h2 id="partners-title">Built with leading destinations</h2>
      </div>

      <div
        className="partner-capsules__viewport"
        tabIndex={0}
        aria-label="Botbruz venue partners. Animation pauses while focused."
      >
        <div className="partner-capsules__track">
          <PartnerSequence />
          <PartnerSequence duplicate />
        </div>
      </div>
    </section>
  );
}
