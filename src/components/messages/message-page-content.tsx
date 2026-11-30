import { SectionHeading } from "@/components/shared/section-heading";
import { assetPath } from "@/lib/constants/assets";

type MessagePageContentProps = {
  type: "principal" | "founder";
};

export function MessagePageContent({ type }: MessagePageContentProps) {
  const principal = type === "principal";

  return (
    <section className="section">
      <div className="container message-layout">
        <div className="portrait-frame">
          <img
            src={assetPath(principal ? "034af.png" : "57e36.png")}
            alt={
              principal
                ? "Miss Rekha Singh, Principal"
                : "Founder of Central Public School"
            }
          />
        </div>
        <article className="prose">
          <SectionHeading
            eyebrow={principal ? "Principal's desk" : "From the founder"}
            title={
              principal
                ? "A responsibility beyond learning"
                : "Three key responsibilities"
            }
          />
          {!principal && (
            <div className="responsibility-row">
              <span>Towards students</span>
              <span>Towards knowledge</span>
              <span>Towards society</span>
            </div>
          )}
          <p>
            Central Public School, as an institution of learning, has three key
            responsibilities: towards its students, towards the cause of
            knowledge and towards society.
          </p>
          <p>
            C.P.S. takes its responsibility towards students seriously. It is
            not just an institution of learning, but a crucible where character
            and values are shaped. As a premier academic institution, the role
            of C.P.S. goes beyond merely disseminating knowledge to expanding
            its very boundaries.
          </p>
          <p>
            Finally, every little step and every action that C.P.S. takes
            further strengthens the larger goals of society. It has been an
            exciting journey through all the passing years. Every new day brings
            with it the promise and anticipation of discovery, opportunity and
            fulfilment.
          </p>
          <p className="signature">
            {principal ? "Miss Rekha Singh" : "Founder, Central Public School"}
            <small>
              {principal ? "Principal" : "Central Public School, Azamgarh"}
            </small>
          </p>
        </article>
      </div>
    </section>
  );
}