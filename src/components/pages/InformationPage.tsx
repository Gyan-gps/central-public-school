import Image from "next/image";
import { PageHero } from "@/components/shared/PageHero";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { INFORMATION_PAGES } from "@/config/content";

const PAGE_IMAGES: Record<string, string> = {
  "about-us": "/assets/09f23.png",
  "founders-message": "/assets/57e36.png",
  "principals-message": "/assets/034af.png",
  vision: "/assets/7d375.png",
  academics: "/assets/de3dc.png",
  admission: "/assets/81ce6.png",
};

export function InformationPage({ page }: { page: string }) {
  const content = INFORMATION_PAGES[page];
  if (!content) return null;
  return (
    <main>
      <PageHero
        eyebrow={content.eyebrow}
        title={content.title}
        description={content.summary}
      />
      <section className="information-section">
        <div className="container information-grid">
          <Image
            src={PAGE_IMAGES[page]}
            width={722}
            height={480}
            alt="Central Public School"
            className="content-image"
          />
          <div>
            {content.sections.map((section, index) => (
              <div className="prose" key={section.heading ?? index}>
                {section.heading && <SectionHeading title={section.heading} />}
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>
      {page === "academics" && (
        <section className="academic-panel">
          <div className="container">
            <SectionHeading title="Senior Secondary Streams" centered />
            <div className="stream-grid">
              {[
                ["Science", "Physics, Chemistry, Mathematics / Biology"],
                ["Commerce", "Business Studies, Accountancy, Economics"],
                ["Humanities", "History, Political Science, Geography"],
              ].map(([title, subjects]) => (
                <article key={title}>
                  <h3>{title}</h3>
                  <p>{subjects}</p>
                  <small>English · Hindi · Physical Education</small>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
