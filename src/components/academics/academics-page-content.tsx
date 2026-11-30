import { SectionHeading } from "@/components/shared/section-heading";
import { SubjectPanel } from "@/components/shared/subject-panel";
import {
  academicStreams,
  juniorSubjects,
  primarySubjects,
  secondarySubjects,
} from "@/data/academics";

export function AcademicsPageContent() {
  return (
    <section className="section">
      <div className="container">
        <div className="prose wide academic-intro">
          <SectionHeading
            eyebrow="CBSE curriculum"
            title="Academic programme"
          />
          <p>
            The academic curriculum is based on syllabi laid down by the Central
            Board of Secondary Education (CBSE), New Delhi. The School has
            established a sound reputation as a provider of quality education
            and is recognized among the prestigious schools of the district.
          </p>
          <p>
            The academic session runs from April to March. Summer vacation is
            usually from the third week of May to the second week of June, while
            winter vacation is held in the last week of December. Dates may
            change according to weather or local administration advisories.
          </p>
        </div>
        <SectionHeading eyebrow="Senior Secondary" title="Choose your stream">
          Central Public School offers all three major streams at Senior
          Secondary level.
        </SectionHeading>
        <div className="stream-grid">
          {academicStreams.map((stream) => (
            <SubjectPanel key={stream.title} {...stream} />
          ))}
        </div>
        <div className="vocational-banner">
          <span>Vocational courses</span>
          <strong>Mass Media Studies</strong>
          <strong>Geo-Spatial Technology</strong>
        </div>
        <div className="level-grid">
          <SubjectPanel title="Secondary level" subjects={secondarySubjects} />
          <SubjectPanel title="Junior level" subjects={juniorSubjects} />
          <SubjectPanel title="Primary level" subjects={primarySubjects} />
        </div>
        <div className="note">
          <strong>Holistic learning</strong> The School has separate Music, Yoga
          and Dance classes. Art, Physical Education and Work Experience are
          included in the weekly timetable for all-round development.
        </div>
      </div>
    </section>
  );
}