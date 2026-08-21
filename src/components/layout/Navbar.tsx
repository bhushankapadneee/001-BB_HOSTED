"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav, site } from "@/data/site";

function isActiveRoute(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => setOpen(false));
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
