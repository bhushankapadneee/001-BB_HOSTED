import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import Reveal from "@/components/shared/Reveal";
import { site } from "@/data/site";

export default function CTAFooter() {
  return (
    <section className="contact-cta-section" id="contact-request">
      <div className="contact-cta-section__glow" aria-hidden />
      <div className="container-x">
        <Reveal>
          <div className="contact-cta">
            <div className="contact-cta__copy">
              <span className="contact-cta__kicker">Let&apos;s Build Something Real</span>
              <h2>Bring your next robotics idea into the real world.</h2>
              <p>
                Share your venue, audience and goal. We&apos;ll shape the right RoboArena experience, EduTech program, hardware solution or custom project.
              </p>
              <Link href={site.contactHref} className="contact-cta__button group">
                Start a conversation
                <FiArrowRight aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
            <div className="contact-cta__pathways" aria-label="Botbruz project pathways">
              <span>We can help with</span>
              <div>
                <strong>01</strong>
                <p><b>Schools & labs</b><small>Programs, equipment and teacher enablement</small></p>
              </div>
              <div>
                <strong>02</strong>
                <p><b>Malls & events</b><small>Live attractions and robotics activations</small></p>
              </div>
              <div>
                <strong>03</strong>
                <p><b>Products & builds</b><small>Kits, hardware and custom engineering</small></p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
