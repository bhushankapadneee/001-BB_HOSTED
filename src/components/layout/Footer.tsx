import Image from "next/image";
import Link from "next/link";
import { FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { FiGlobe, FiMail, FiMapPin, FiPhone } from "react-icons/fi";
import { footerLinks, site } from "@/data/site";

export default function Footer() {
  const quickLinks = footerLinks.pages
    .filter(
      (link, index, links) =>
        links.findIndex((item) => item.href === link.href) === index,
    )
    .slice(0, 8);

  const linkedinUrl = footerLinks.social[0]?.href ?? "#";
  const instagramUrl = footerLinks.social[1]?.href ?? "#";

  return (
    <>
      <section
        className="footer-intro"
        aria-labelledby="footer-intro-heading"
      >
        <div className="container-x footer-intro__inner">
          <span className="footer-intro__eyebrow">
            Built for the real world
          </span>

          <h2
            id="footer-intro-heading"
            className="footer-intro__heading"
          >
            Engineering robotics experiences for{" "}
            <span>play, learning and building.</span>
          </h2>

          <div className="footer-intro__line" aria-hidden="true">
            <span />
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="site-footer__decoration" aria-hidden="true">
          <span className="site-footer__orb site-footer__orb--one" />
          <span className="site-footer__orb site-footer__orb--two" />
          <span className="site-footer__light-line" />
        </div>

        <div className="container-x site-footer__grid">
          <div className="site-footer__brand">
            <Link
              href="/"
              className="site-footer__logo-link"
              aria-label={`${site.name} homepage`}
            >
              <Image
               
                src="/botbruz-logo.svg"
                alt="Botbruz"
                width={520}
                height={168}
                className="site-footer__logo"
              />
            </Link>

            <p className="site-footer__description">
              Robotics experiences, future-ready learning and build-ready
              hardware—engineered as one connected ecosystem.
            </p>

            <div
              className="site-footer__socials"
              aria-label="Botbruz social media"
            >
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Botbruz on LinkedIn"
              >
                <FaLinkedinIn aria-hidden="true" />
              </a>

              <a
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Botbruz on Instagram"
              >
                <FaInstagram aria-hidden="true" />
              </a>
            </div>
          </div>

          <nav
            className="site-footer__quick-links"
            aria-label="Footer quick links"
          >
            <h2>Quick Links</h2>

            <div className="site-footer__quick-links-list">
              {quickLinks.map((link) => (
                <Link key={link.href} href={link.href}>
                  {link.label}
                </Link>
              ))}
            </div>
          </nav>

          <div className="site-footer__contact">
            <h2>Get in touch</h2>

            <address className="site-footer__contact-list">
              <div className="site-footer__contact-item">
                <FiMapPin aria-hidden="true" />
                <span>
                  Botbruz Labs, Adarsh Nagar, Vinayak Nagar, Pimple Nilakh,
                  Pimpri-Chinchwad, Maharashtra 411027
                </span>
              </div>

              <div className="site-footer__contact-item">
                <FiPhone aria-hidden="true" />
                <a href="tel:+918055333779">+91 80553 33779</a>
              </div>

              <div className="site-footer__contact-item">
                <FiMail aria-hidden="true" />
                <a href="mailto:botbruzrobotics@gmail.com">
                  botbruzrobotics@gmail.com
                </a>
              </div>

              <div className="site-footer__contact-item">
                <FiGlobe aria-hidden="true" />
                <a
                  href="https://botbruz.com"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  botbruz.com
                </a>
              </div>
            </address>
          </div>
        </div>

        <div className="site-footer__bottom">
          <div className="container-x site-footer__bottom-inner">
            <span className="site-footer__copyright">
              © {new Date().getFullYear()} Botbruz. All rights reserved.
            </span>

            <nav
              className="site-footer__legal"
              aria-label="Footer legal links"
            >
              <Link href="/privacy-policy">Privacy Policy</Link>
              <Link href="/contact">Contact</Link>
            </nav>
          </div>
        </div>
      </footer>
    </>
  );
}
