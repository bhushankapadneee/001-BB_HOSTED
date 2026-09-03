import Image from "next/image";
import Reveal from "@/components/shared/Reveal";
import { whyChooseUs } from "@/data/home";

export default function WhyChooseUs() {
  return (
    <section className="value-section relative" id="why-us">
      <div className="container-x">
        <div className="value-layout">
          <Reveal>
            <div className="value-visual">
              <Image
               
                src="/homepage/00.jpg"
                alt="A young builder working hands-on with a Botbruz robotics kit"
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 45vw, 100vw"
              />
              <div className="value-image-shade" />
              <div className="value-image-caption">
                <p>Build it. Test it. Understand it.</p>
              </div>
            </div>
          </Reveal>

          <div className="value-copy">
            <Reveal>
              <span className="value-kicker">Why Botbruz</span>
            </Reveal>
            <Reveal delay={0.08}>
              <h2>Built for real-world impact.</h2>
            </Reveal>
            <Reveal delay={0.14}>
              <p className="value-intro">
                We turn robotics into clear, hands-on experiences people can use, enjoy and remember.
              </p>
            </Reveal>

            <div className="value-list">
              {whyChooseUs.map((item, i) => (
                <Reveal key={item.index} delay={0.18 + i * 0.08}>
                  <div className="value-item">
                    <span>{item.index}</span>
                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
