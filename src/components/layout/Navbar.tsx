"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { FiChevronDown } from "react-icons/fi";
import { nav, site } from "@/data/site";

function isActiveRoute(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const servicesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      setOpen(false);
      setServicesOpen(false);
      setMobileServicesOpen(false);
    });
    return () => window.cancelAnimationFrame(frame);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  useEffect(() => {
    if (!servicesOpen) return;

    const handlePointerDown = (event: MouseEvent) => {
      if (
        servicesRef.current &&
        !servicesRef.current.contains(event.target as Node)
      ) {
        setServicesOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setServicesOpen(false);
    };

    document.addEventListener("mousedown", handlePointerDown);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [servicesOpen]);

  return (
    <header
      className="navbar navbar-solid fixed inset-x-0 top-0 z-50"
    >
      <div className="container-x navbar-inner">
        <Link
          href="/"
          className="navbar-logo relative block shrink-0"
          aria-label={`${site.name} home`}
        >
          <Image
            src="/botbruz-logo.svg"
            alt="Botbruz"
            fill
            sizes="250px"
            priority
          />
        </Link>

        <nav
          className="navbar-desktop-nav hidden items-center xl:flex"
          aria-label="Primary navigation"
        >
          {nav.map((item) => {
            if (item.children) {
              const active = item.children.some((child) =>
                isActiveRoute(pathname, child.href),
              );
              return (
                <div
                  key={item.label}
                  ref={servicesRef}
                  className="navbar-dropdown"
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
                >
                  <button
                    type="button"
                    className={`navbar-link navbar-dropdown__trigger ${active ? "is-active" : ""}`}
                    aria-haspopup="true"
                    aria-expanded={servicesOpen}
                    onClick={() => setServicesOpen((current) => !current)}
                  >
                    <span>{item.label}</span>
                    <FiChevronDown
                      className={`navbar-dropdown__chevron ${servicesOpen ? "is-open" : ""}`}
                      aria-hidden="true"
                    />
                  </button>

                  <div
                    className={`navbar-dropdown__panel ${servicesOpen ? "is-open" : ""}`}
                    role="menu"
                    aria-label={`${item.label} submenu`}
                  >
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        role="menuitem"
                        className={`navbar-dropdown__item ${
                          isActiveRoute(pathname, child.href) ? "is-active" : ""
                        }`}
                        onClick={() => setServicesOpen(false)}
                      >
                        <span className="navbar-dropdown__item-label">
                          {child.label}
                        </span>
                        {child.description && (
                          <span className="navbar-dropdown__item-desc">
                            {child.description}
                          </span>
                        )}
                      </Link>
                    ))}
                  </div>
                </div>
              );
            }

            const active = isActiveRoute(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`navbar-link ${active ? "is-active" : ""}`}
                aria-current={active ? "page" : undefined}
              >
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center xl:flex">
          <Link
            href={site.contactHref}
            className={`btn btn-primary navbar-contact-button ${
              isActiveRoute(pathname, site.contactHref) ? "is-active" : ""
            }`}
            aria-current={
              isActiveRoute(pathname, site.contactHref) ? "page" : undefined
            }
          >
            Contact
          </Link>
        </div>

        <button
          type="button"
          className="navbar-mobile-services-shortcut xl:hidden"
          onClick={() => {
            setOpen(true);
            setMobileServicesOpen(true);
          }}
          aria-label="Open Services menu"
        >
          Services
          <FiChevronDown aria-hidden="true" />
        </button>

        <button
          type="button"
          className="navbar-menu-button flex h-11 w-11 flex-col items-center justify-center gap-[5px] xl:hidden"
          onClick={() => setOpen((current) => !current)}
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
        >
          <span className={open ? "is-open-first" : ""} />
          <span className={open ? "is-open-middle" : ""} />
          <span className={open ? "is-open-last" : ""} />
        </button>
      </div>

      <div
        className={`navbar-mobile-backdrop xl:hidden ${open ? "is-open" : ""}`}
        onClick={() => setOpen(false)}
        aria-hidden="true"
      />

      <div
        id="mobile-navigation"
        className={`navbar-mobile xl:hidden ${open ? "is-open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
      >
        <div className="navbar-mobile__panel">
<nav className="navbar-mobile__links" aria-label="Mobile navigation links">
            {nav.map((item) => {
              if (item.children) {
                const active = item.children.some((child) =>
                  isActiveRoute(pathname, child.href),
                );
                return (
                  <div key={item.label} className="navbar-mobile-group">
                    <button
                      type="button"
                      className={`navbar-mobile-link navbar-mobile-link--trigger ${
                        active ? "is-active" : ""
                      }`}
                      aria-expanded={mobileServicesOpen}
                      onClick={() =>
                        setMobileServicesOpen((current) => !current)
                      }
                    >
                      <span className="navbar-mobile-link__label">
                        {item.label}
                      </span>
                      <FiChevronDown
                        className={`navbar-mobile-link__chevron ${
                          mobileServicesOpen ? "is-open" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    <div
                      className={`navbar-mobile-submenu ${
                        mobileServicesOpen ? "is-open" : ""
                      }`}
                    >
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className={`navbar-mobile-sublink ${
                            isActiveRoute(pathname, child.href) ? "is-active" : ""
                          }`}
                          aria-current={
                            isActiveRoute(pathname, child.href)
                              ? "page"
                              : undefined
                          }
                          onClick={() => setOpen(false)}
                        >
                          <span>{child.label}</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                );
              }

              const active = isActiveRoute(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`navbar-mobile-link ${active ? "is-active" : ""}`}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setOpen(false)}
                >
                  <span className="navbar-mobile-link__label">{item.label}</span>
                  <span className="navbar-mobile-link__arrow" aria-hidden="true">↗</span>
                </Link>
              );
            })}
          </nav>

          <Link
            href="/contact"
            className={`btn btn-primary navbar-mobile__contact ${
              pathname === "/contact" ? "is-active" : ""
            }`}
            onClick={() => setOpen(false)}
          >
            Start a conversation
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
