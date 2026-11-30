import { AnnouncementBar } from "@/components/layout/announcement-bar";
import { assetPath } from "@/lib/constants/assets";
import { getBranchSiteUrl } from "@/lib/constants/branches";
import { SCHOOL_CONTACT } from "@/lib/constants/navigation";

export function ParentHeader() {
  const phoneHref = `tel:${SCHOOL_CONTACT.phone.replace(/-/g, "")}`;
  const azamgarhHome = getBranchSiteUrl("azamgarh");
  const azamgarhAdmission = getBranchSiteUrl("azamgarh", "/admission");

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
              <a className="verify" href={azamgarhHome}>
                TC Verification
              </a>
              <a className="admit" href={azamgarhAdmission}>
                Admission Info
              </a>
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
