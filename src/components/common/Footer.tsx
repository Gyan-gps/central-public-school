import Image from "next/image";
import Link from "next/link";
import type { SchoolSiteConfig } from "@/types/school";

export function Footer({ site }: { site: SchoolSiteConfig }) {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Image
            src="/assets/fbb6e.png"
            width={78}
            height={80}
            alt="Central Public School crest"
          />
          <div>
            <strong>{site.name}</strong>
            <span>Affiliated to CBSE (10+2), Delhi</span>
          </div>
        </div>
        <div>
          <h2>Quick Links</h2>
          {site.navigation.slice(0, 5).map((item) => (
            <Link href={item.href} key={item.href}>
              {item.label}
            </Link>
          ))}
        </div>
        <div>
          <h2>Contact Us</h2>
          <p>{site.contact.address}</p>
          <a href={`tel:${site.contact.phone.replaceAll("-", "")}`}>
            {site.contact.phone}
          </a>
          <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
        </div>
        <div>
          <h2>Admissions</h2>
          <p>
            Begin your child&apos;s learning journey with Central Public School.
          </p>
          <Link href="/admission">Admission information →</Link>
        </div>
      </div>
      <div className="container copyright">
        <span>
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </span>
        <span>Privacy Policy · Terms of Use</span>
      </div>
    </footer>
  );
}
