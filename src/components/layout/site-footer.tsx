import Link from "next/link";
import { assetPath } from "@/lib/constants/assets";
import { SCHOOL_CONTACT } from "@/lib/constants/navigation";

const SOCIAL_ICONS = [
  "501b3.svg",
  "ce9e4.svg",
  "3cf9d.svg",
  "e07ae.svg",
  "f30c8.svg",
] as const;

type SiteFooterProps = {
  branchName?: string;
};

export function SiteFooter({ branchName }: SiteFooterProps) {
  const phoneHref = `tel:${SCHOOL_CONTACT.phone.replace(/-/g, "")}`;

  return (
    <footer>
      <div className="container footer-logo">
        <div className="footer-brand">
          <img src={assetPath("fbb6e.png")} alt="" />
          <div>
            <strong>Central Public School</strong>
            <span>
              {branchName
                ? `${branchName} · Affiliated to CBSE (10+2), Delhi`
                : "Affiliated to CBSE (10+2), Delhi"}
            </span>
          </div>
        </div>
      </div>
      <div className="container footer-grid">
        <div>
          <h3>School</h3>
          <Link href="/about">About Us</Link>
          <Link href="/">Faculty</Link>
          <Link href="/about">Affiliation</Link>
          <Link href="/">SMC</Link>
          <Link href="/">Working With Us</Link>
        </div>
        <div>
          <h3>Admissions</h3>
          <Link href="/admission">Admission</Link>
          <Link href="/">Student</Link>
          <Link href="/academics">Vocational Courses</Link>
          <Link href="/">TC</Link>
          <Link href="/admission">Fee Structure</Link>
          <Link href="/">Self Certification</Link>
        </div>
        <div>
          <h3>Our communities</h3>
          <Link href="/">Transport</Link>
          <Link href="/">Grievances</Link>
          <Link href="/">List of Candidates</Link>
          <Link href="/notices">Notice &amp; Circulars</Link>
          <Link href="/admission">School Rules &amp; Regulations</Link>
          <Link href="/">Mandatory Public Disclosure</Link>
        </div>
        <div>
          <h3>Contact</h3>
          <p>
            {SCHOOL_CONTACT.addressLines[0]}
            <br />
            {SCHOOL_CONTACT.addressLines[1]}
          </p>
          <a href={`mailto:${SCHOOL_CONTACT.email}`}>{SCHOOL_CONTACT.email}</a>
          <a href={phoneHref}>{SCHOOL_CONTACT.phoneDisplay}</a>
          <p>{SCHOOL_CONTACT.mobileNumbers}</p>
          <div className="social-links">
            {SOCIAL_ICONS.map((icon) => (
              <img src={assetPath(icon)} alt="" key={icon} />
            ))}
          </div>
        </div>
      </div>
      <img className="footer-line" src={assetPath("34795.svg")} alt="" />
      <div className="container copyright">
        <span>© 2025 Macat Megatrons. All rights reserved.</span>
        <span>
          Privacy Policy &nbsp;&nbsp; Terms of Use &nbsp;&nbsp; Legal
          &nbsp;&nbsp; Site Map
        </span>
      </div>
    </footer>
  );
}
