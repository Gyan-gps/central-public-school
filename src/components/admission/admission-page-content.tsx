import { NumberedList } from "@/components/shared/numbered-list";
import { SectionHeading } from "@/components/shared/section-heading";
import { admissionGuidelines, admissionRules } from "@/data/admission";
import { SCHOOL_CONTACT } from "@/lib/constants/navigation";

export function AdmissionPageContent() {
  return (
    <>
      <section className="section">
        <div className="container">
          <div className="notice">
            <strong>Admission window</strong>
            <span>
              The admission period begins in March and continues through July.
            </span>
          </div>
          <div className="download-grid">
            {[
              "Admission Form — Nursery to VIII",
              "Admission Form — IX & XI",
              "Download School Prospectus",
            ].map((label) => (
              <a
                className="download-card"
                key={label}
                href={`mailto:${SCHOOL_CONTACT.infoEmail}?subject=Admission%20document%20request`}
              >
                <span>Request document</span>
                <strong>{label}</strong>
                <small>Contact the school office →</small>
              </a>
            ))}
          </div>
        </div>
      </section>
      <section className="section soft-section">
        <div className="container two-columns">
          <article>
            <SectionHeading
              eyebrow="Before you apply"
              title="Admission guidelines"
            />
            <NumberedList items={admissionGuidelines} />
            <div className="note">
              <strong>Please note</strong> As per C.B.S.E. guidelines, admission
              to the Board&apos;s final-year Classes X and XII is not allowed.
            </div>
          </article>
          <article>
            <SectionHeading eyebrow="School policy" title="Rules" />
            <NumberedList items={admissionRules} />
          </article>
        </div>
      </section>
      <section className="section">
        <div className="container prose wide">
          <SectionHeading eyebrow="Presence matters" title="Attendance" />
          <p>
            All students must maintain 75 percent attendance in order to appear
            in examinations.
          </p>
          <p>
            A maximum relaxation of 15 percent, purely on medical grounds, may
            be given in accordance with School rules and regulations or those of
            the concerned authority. Requests must reach the Principal within
            one week and include medical certificates.
          </p>
        </div>
      </section>
    </>
  );
}