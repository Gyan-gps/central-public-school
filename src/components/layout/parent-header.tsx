import { AnnouncementBar } from "@/components/layout/announcement-bar";
import { BrandName } from "@/components/layout/brand-name";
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
            <img src={assetPath("fbb6e.png")} alt="Central Public School logo" />
            <BrandName subtitle="Affiliated to CBSE (10+2), Delhi" />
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
                <span className="label-full">TC Verification</span>
                <span className="label-short">TC</span>
              </a>
              <a className="admit" href={azamgarhAdmission}>
                <span className="label-full">Admission Info</span>
                <span className="label-short">Info</span>
              </a>
              <a className="contact" href="#parent-contact">
                <span className="label-full">Contact Us</span>
                <span className="label-short">Contact</span>
              </a>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
