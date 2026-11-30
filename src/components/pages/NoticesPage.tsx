import { PageHero } from "@/components/shared/PageHero";
import Link from "next/link";

const NOTICES = [
  "CBSE SSC 480 & Above",
  "ICSE 450 & Above",
  "State Board 400 & Above",
  "Scholarship Examination",
  "Admissions Open 2025",
  "Annual Sports Meet",
];
export function NoticesPage() {
  return (
    <main>
      <PageHero
        eyebrow="School updates"
        title="Notice & Circulars"
        description="Find the latest academic notices, circulars and school updates."
      />
      <section className="records">
        <div className="container">
          <div className="records-card">
            <div className="records-heading">
              <span>Latest updates</span>
              <h2>Notice Board</h2>
            </div>
            {NOTICES.map((notice, index) => (
              <article key={notice}>
                <time
                  dateTime={`2025-04-${String(index + 7).padStart(2, "0")}`}
                >
                  {String(index + 7).padStart(2, "0")}
                  <small>APR 2025</small>
                </time>
                <div>
                  <h3>{notice}</h3>
                  <p>Academics · Central Public School</p>
                </div>
                <Link href="/contact-us">Enquire →</Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
