"use client";

import Link from "next/link";
import { useState } from "react";
import { AnnouncementBar } from "@/components/layout/announcement-bar";
import { BrandName } from "@/components/layout/brand-name";
import { assetPath } from "@/lib/constants/assets";
import { SCHOOL_CONTACT, SCHOOL_NAVIGATION } from "@/lib/constants/navigation";
import type { SchoolRoute } from "@/lib/types/school";

type SiteHeaderProps = {
  activeRoute: SchoolRoute;
  branchName?: string;
};

export function SiteHeader({ activeRoute, branchName }: SiteHeaderProps) {
  const [open, setOpen] = useState(false);
  const phoneHref = `tel:${SCHOOL_CONTACT.phone.replace(/-/g, "")}`;
  const brandLabel = branchName
    ? `Central Public School ${branchName}`
    : "Central Public School";

  return (
    <>
      <AnnouncementBar />
      <header className="site-header">
        <div className="container brand-row">
          <Link className="brand" href="/" aria-label={`${brandLabel} home`}>
            <img src={assetPath("fbb6e.png")} alt="" />
            <BrandName
              subtitle={
                branchName
                  ? `${branchName} · Affiliated to CBSE (10+2), Delhi`
                  : "Affiliated to CBSE (10+2), Delhi"
              }
            />
          </Link>
          <div className="header-actions">
            <div className="header-contact">
              <a href={`mailto:${SCHOOL_CONTACT.infoEmail}`}>
                Email: {SCHOOL_CONTACT.infoEmail}
              </a>
              <a href={phoneHref}>Call: {SCHOOL_CONTACT.phone}</a>
            </div>
            <div className="header-buttons">
              <Link className="verify" href="/">
                TC Verification
              </Link>
              <Link className="admit" href="/admission">
                Admission Info
              </Link>
              <a className="contact" href="#contact">
                Contact Us
              </a>
            </div>
          </div>
          <button
            className="menu-toggle"
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-label="Toggle menu"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
        <nav
          className={open ? "nav open" : "nav"}
          aria-label="Main navigation"
        >
          <div className="container nav-inner">
            {SCHOOL_NAVIGATION.map((item) => (
              <Link
                key={item.route}
                href={item.href}
                className={activeRoute === item.route ? "active" : ""}
                onClick={() => setOpen(false)}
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
