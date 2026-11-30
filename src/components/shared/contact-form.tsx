"use client";

import { assetPath } from "@/lib/constants/assets";
import { SCHOOL_CONTACT } from "@/lib/constants/navigation";

type ContactFormProps = {
  variant: "school" | "parent";
};

type ContactItemProps = {
  icon: string;
  title: string;
  text: string;
  link: string;
  href?: string;
};

function ContactItem({ icon, title, text, link, href = "#parent-contact" }: ContactItemProps) {
  return (
    <div>
      <span>
        <img src={assetPath(icon)} alt="" />
      </span>
      <div>
        <strong>{title}</strong>
        <p>{text}</p>
        <a href={href}>{link}</a>
      </div>
    </div>
  );
}

export function ContactForm({ variant }: ContactFormProps) {
  const phoneHref = `tel:${SCHOOL_CONTACT.phone.replace(/-/g, "")}`;
  const flagIcon = variant === "school" ? "03c1a.svg" : "7e5ae.svg";
  const phonePlaceholder =
    variant === "school" ? "+91  (555) 000-0000" : "+91 (555) 000-0000";

  return (
    <>
      <form onSubmit={(event) => event.preventDefault()}>
        <h2>Get in touch</h2>
        <p>We’d love to hear from you. Please fill out this form.</p>
        <div className="form-row">
          <label>
            First name
            <input placeholder="First name" />
          </label>
          <label>
            Last name
            <input placeholder="Last name" />
          </label>
        </div>
        <label>
          Email
          <input type="email" placeholder="you@company.com" />
        </label>
        <label>
          Phone number
          <div className="phone-input">
            <span>
              IN <img src={assetPath(flagIcon)} alt="" />
            </span>
            <input type="tel" placeholder={phonePlaceholder} />
          </div>
        </label>
        <label>
          Message
          <textarea placeholder="Leave us a message..." />
        </label>
        <label className="privacy">
          <input type="checkbox" /> You agree to our friendly privacy policy.
        </label>
        <button type="submit">Send Message</button>
      </form>
      {variant === "school" ? (
        <div className="contact-cards">
          <div>
            <span>
              <img src={assetPath("41f8a.svg")} alt="" />
            </span>
            <strong>Email</strong>
            <p>Our friendly team is here to help.</p>
            <a href={`mailto:${SCHOOL_CONTACT.email}`}>{SCHOOL_CONTACT.email}</a>
          </div>
          <div>
            <span>
              <img src={assetPath("d8b3b.svg")} alt="" />
            </span>
            <strong>Office Azamgarh</strong>
            <p>{SCHOOL_CONTACT.addressLines[0]}</p>
            <a href="#contact">Azamgarh, Uttar Pradesh</a>
          </div>
          <div>
            <span>
              <img src={assetPath("d8b3b.svg")} alt="" />
            </span>
            <strong>Office Bhiwandi</strong>
            <p>Come say hello at our office.</p>
            <a href="#contact">Central Public School</a>
          </div>
          <div>
            <span>
              <img src={assetPath("d8b3b.svg")} alt="" />
            </span>
            <strong>Office Mubarkpur</strong>
            <p>Come say hello at our office.</p>
            <a href="#contact">Central Public School</a>
          </div>
          <div>
            <span>
              <img src={assetPath("3a3f5.svg")} alt="" />
            </span>
            <strong>Phone</strong>
            <p>Mon–Fri from 8am to 5pm.</p>
            <a href={phoneHref}>{SCHOOL_CONTACT.phone}</a>
          </div>
        </div>
      ) : (
        <div className="parent-contact-list">
          <ContactItem
            icon="afed6.svg"
            title="Email"
            text="Our friendly team is here to help."
            link={SCHOOL_CONTACT.email}
            href={`mailto:${SCHOOL_CONTACT.email}`}
          />
          <ContactItem
            icon="d8b3b.svg"
            title="Office Azamgarh"
            text={SCHOOL_CONTACT.addressLines[0]}
            link="Azamgarh, Uttar Pradesh"
          />
          <ContactItem
            icon="d8b3b.svg"
            title="Office Bhiwandi"
            text="Come say hello at our office."
            link="Central Public School"
          />
          <ContactItem
            icon="d8b3b.svg"
            title="Office Mubarakpur"
            text="Come say hello at our office."
            link="Central Public School"
          />
          <ContactItem
            icon="3a3f5.svg"
            title="Phone"
            text="Mon–Fri from 8am to 5pm."
            link={SCHOOL_CONTACT.phone}
            href={phoneHref}
          />
        </div>
      )}
    </>
  );
}