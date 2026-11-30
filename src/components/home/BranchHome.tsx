import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/common/Button";
import { ContactForm } from "@/components/common/ContactForm";
import { PageHero } from "@/components/shared/PageHero";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { getHomeCopy } from "@/config/content";
import type { SchoolSiteConfig } from "@/types/school";

const NOTICES = [
  "CBSE SSC 480 & Above",
  "Scholarship Examination",
  "Admissions Open 2025",
  "Annual Sports Meet",
];
const TOPPERS = [
  ["01b34.png", "Sandhya Sharma", "98.5%"],
  ["1b5a2.png", "Aarav Mehta", "95.0%"],
  ["6bb96.png", "Nisha Patel", "92.5%"],
  ["fdcf7.png", "Ravi Kumar", "89.0%"],
];

export function BranchHome({ site }: { site: SchoolSiteConfig }) {
  const copy = getHomeCopy(site);
  return (
    <main>
      <PageHero
        eyebrow="Welcome to the"
        title={copy.title}
        description={copy.summary}
        action={{ href: "/admission", label: "Admission Information" }}
      />
      <section className="notice-strip">
        <div className="container">
          <strong>Latest Notice &amp; Circulars</strong>
          <div>
            {NOTICES.map((notice, index) => (
              <Link href="/notices" key={notice}>
                <b>{String(index + 7).padStart(2, "0")}</b>
                <span>{notice}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="teal-band">
        <div className="container">
          <h2>About Our School</h2>
          <p>
            We inspire young minds to learn with devotion, act with discipline
            and serve with a sense of social responsibility, good manners and
            constructive leadership.
          </p>
        </div>
      </section>
      <section className="message-section">
        <div className="container message-grid">
          <Image
            src="/assets/57e36.png"
            width={600}
            height={370}
            alt="Founder of Central Public School"
          />
          <div>
            <SectionHeading
              eyebrow="A tradition of care"
              title="Founder’s Message"
            />
            <p>
              Central Public School grew from a belief that every child deserves
              access to a thoughtful, values-led education. Our campus remains a
              place where aspiration is encouraged and every learner is known.
            </p>
            <Button href="/founders-message">Read message</Button>
          </div>
        </div>
      </section>
      <section className="value-section">
        <div className="container">
          <SectionHeading title="Our Educational Promise" centered />
          <div className="value-grid">
            {[
              [
                "01",
                "Our Mission",
                "Holistic education that develops critical thinking, creativity and character.",
              ],
              [
                "02",
                "Our Vision",
                "Global citizens with strong cultural values and a love of learning.",
              ],
              [
                "03",
                "Our Values",
                "Integrity, excellence, compassion and respect for diversity.",
              ],
              [
                "04",
                "Our Promise",
                "Personalised attention and meaningful opportunities to excel.",
              ],
            ].map(([number, title, text]) => (
              <article key={title}>
                <span>{number}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="toppers">
        <div className="container">
          <SectionHeading title="Our Toppers" centered />
          <div className="topper-grid">
            {TOPPERS.map(([image, name, score]) => (
              <article key={name}>
                <Image
                  src={`/assets/${image}`}
                  width={240}
                  height={220}
                  alt={name}
                />
                <div>
                  <strong>{name}</strong>
                  <b>{score}</b>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="facilities">
        <div className="container">
          <SectionHeading
            title="Facilities & Infrastructure"
            centered
            description="A safe and stimulating campus supports learning inside and beyond the classroom."
          />
          <Image
            src="/assets/de3dc.png"
            width={1041}
            height={208}
            alt="School facilities"
          />
        </div>
      </section>
      <section className="contact-section">
        <div className="container contact-layout">
          <div>
            <SectionHeading
              eyebrow="Get in touch"
              title="Enquire with us"
              description="Our admissions team will be happy to help you take the next step."
            />
            <ContactForm />
          </div>
          <aside>
            <h2>Visit our school</h2>
            <p>{site.contact.address}</p>
            <h3>Call</h3>
            <a href={`tel:${site.contact.phone.replaceAll("-", "")}`}>
              {site.contact.phone}
            </a>
            <h3>Email</h3>
            <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
          </aside>
        </div>
      </section>
    </main>
  );
}
