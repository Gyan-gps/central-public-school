import { ContactForm } from "@/components/common/ContactForm";
import { PageHero } from "@/components/shared/PageHero";
import type { SchoolSiteConfig } from "@/types/school";

export function ContactPage({ site }: { site: SchoolSiteConfig }) {
  return (
    <main>
      <PageHero
        eyebrow="We are here to help"
        title="Contact Us"
        description="Speak with our school office or send an enquiry online."
      />
      <section className="contact-section">
        <div className="container contact-layout">
          <div>
            <h2>Send us a message</h2>
            <p>We will respond as soon as possible.</p>
            <ContactForm />
          </div>
          <aside>
            <h2>School Office</h2>
            <p>{site.contact.address}</p>
            <h3>Phone</h3>
            <a href={`tel:${site.contact.phone.replaceAll("-", "")}`}>
              {site.contact.phone}
            </a>
            <h3>Email</h3>
            <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
            <h3>Office hours</h3>
            <p>Monday to Saturday · 9:00 AM to 3:00 PM</p>
          </aside>
        </div>
      </section>
    </main>
  );
}
