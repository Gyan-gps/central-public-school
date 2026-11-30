import { SectionHeading } from "@/components/shared/section-heading";

export function AboutPageContent() {
  return (
    <section className="section">
      <div className="container reading-layout">
        <aside className="fact-card">
          <span>At a glance</span>
          <strong>1994</strong>
          <small>Established</small>
          <strong>2+ acres</strong>
          <small>Sprawling campus</small>
          <strong>2,000+</strong>
          <small>Student strength</small>
          <strong>CBSE</strong>
          <small>Senior Secondary</small>
        </aside>
        <article className="prose">
          <SectionHeading
            eyebrow="Who we are"
            title="Welcome to Central Public School"
          />
          <p>
            Central Public School is a recognized, co-educational Senior
            Secondary English Medium School affiliated to the Central Board of
            Secondary Education (C.B.S.E.), Delhi. The vision of C.P.S. goes
            beyond academic excellence to develop the complete personality of
            every student and enable each learner to reach their full stature by
            using their full potential.
          </p>
          <p>
            Central Public School was established in 1994 in a rented building
            at Sarfuddinpur, near the P.W.D. Office, Azamgarh. Today, the School
            functions in a calm and quiet atmosphere in its sprawling campus of
            more than two acres, with its own building at Jafarpur, near
            Kanshiram Awas Colony, Azamgarh. Four kilometres from Azamgarh City
            and serving over two thousand students, C.P.S. has carved out a
            proud place among the district&apos;s premier schools.
          </p>
          <div className="quote-block">
            Education at C.P.S. is designed to nurture knowledge, character,
            confidence and constructive leadership.
          </div>
          <h3>Facilities and affiliation</h3>
          <p>
            The School has well-equipped Physics, Chemistry, Biology and
            Mathematics laboratories, along with Geography, Social Science and
            two Computer laboratories. The library holds a strong collection of
            subject books, magazines, newspapers and educational journals. The
            School also maintains its own electric and water supply systems and
            is a Founder Member of Azamgarh Sahodaya.
          </p>
          <p>
            The School received its NOC on 27 March 2002 from the Special
            Secretary, Government of Uttar Pradesh. It is managed by
            A.E.T.D.S.W.S., Azamgarh, Uttar Pradesh.
          </p>
        </article>
      </div>
    </section>
  );
}