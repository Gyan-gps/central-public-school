import { SectionHeading } from "@/components/shared/section-heading";

export function VisionPageContent() {
  return (
    <>
      <section className="section">
        <div className="container vision-statement">
          <span className="large-mark">&ldquo;</span>
          <p>
            Vision of C.P.S. is to inspire young minds to learn with devotion,
            act with discipline and later serve with a sense of social
            responsibility, tempered with good manners, aesthetic sense and
            pride, so that students have self-confidence and constructive
            leadership qualities.
          </p>
        </div>
      </section>
      <section className="section soft-section">
        <div className="container">
          <SectionHeading eyebrow="The C.P.S. way" title="Purpose in every step" />
          <div className="value-grid">
            {[
              [
                "Learn",
                "Build curiosity, knowledge and a lifelong devotion to learning.",
              ],
              [
                "Act",
                "Choose discipline, good manners and confidence in every action.",
              ],
              [
                "Serve",
                "Lead constructively with empathy and social responsibility.",
              ],
              [
                "Create",
                "Develop aesthetic sense, pride and the courage to imagine.",
              ],
            ].map(([title, text], index) => (
              <div className="value-card" key={title}>
                <span>0{index + 1}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}