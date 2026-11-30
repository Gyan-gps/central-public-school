import { AnnouncementBar } from "@/components/layout/announcement-bar";
import { assetPath } from "@/lib/constants/assets";
import { SCHOOL_CONTACT } from "@/lib/constants/navigation";
import Link from "next/link";

export function ParentHeader() {
  const phoneHref = `tel:${SCHOOL_CONTACT.phone.replace(/-/g, "")}`;

  return (
    <>
      <AnnouncementBar />
      <header className="site-header parent-header">
        <div className="container brand-row">
          <div className="brand">
            <img src={assetPath("fbb6e.png")} alt="" />
            <span>
              <strong>Central Public School</strong>
              <small>Affiliated to CBSE (10+2), Delhi</small>
            </span>
          </div>
          <div className="header-actions">
            <div className="header-contact">
              <a href={`mailto:${SCHOOL_CONTACT.infoEmail}`}>
                Email: {SCHOOL_CONTACT.infoEmail}
              </a>
              <a href={phoneHref}>Call: {SCHOOL_CONTACT.phone}</a>
            </div>
            <div className="header-buttons">
              <Link className="verify" href="/home">
                TC Verification
              </Link>
              <Link className="admit" href="/admission">
                Admission Info
              </Link>
              <a className="contact" href="#parent-contact">
                Contact Us
              </a>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}