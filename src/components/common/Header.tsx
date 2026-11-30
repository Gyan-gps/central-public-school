"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import type { SchoolSiteConfig } from "@/types/school";

export function Header({ site }: { site: SchoolSiteConfig }) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const schoolName = site.branchName
    ? `${site.name} ${site.branchName}`
    : site.name;

  return (
    <>
      <div className="announcement">
        <div className="container">{site.announcement}</div>
      </div>
      <header className="site-header">
        <div className="container brand-row">
          <Link className="brand" href="/" onClick={() => setIsOpen(false)}>
            <Image
              src="/assets/fbb6e.png"
              width={68}
              height={69}
              alt="Central Public School crest"
              priority
            />
            <span>
              <strong>{schoolName}</strong>
              <small>Affiliated to CBSE (10+2), Delhi</small>
            </span>
          </Link>
          <div className="header-actions">
            <div className="header-contact">
              <a href={`mailto:${site.contact.email}`}>
                Email: {site.contact.email}
              </a>
              <a href={`tel:${site.contact.phone.replaceAll("-", "")}`}>
                Call: {site.contact.phone}
              </a>
            </div>
            <div className="header-buttons">
              <Link className="utility utility--green" href="/tc-verification">
                TC Verification
              </Link>
              <Link className="utility utility--coral" href="/admission">
                Admission Info
              </Link>
              <Link className="utility utility--purple" href="/contact-us">
                Contact Us
              </Link>
            </div>
          </div>
          <button
            className="menu-toggle"
            aria-expanded={isOpen}
            aria-controls="primary-navigation"
            onClick={() => setIsOpen((open) => !open)}
          >
            <span className="sr-only">Toggle navigation</span>
            <i />
            <i />
            <i />
          </button>
        </div>
        <nav
          id="primary-navigation"
          className={`nav ${isOpen ? "nav--open" : ""}`}
          aria-label="Main navigation"
        >
          <div className="container nav-inner">
            {site.navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={pathname === item.href ? "active" : ""}
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      </header>
    </>
  );
}
