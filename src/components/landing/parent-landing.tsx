import { ParentHeader } from "@/components/layout/parent-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { ContactForm } from "@/components/shared/contact-form";
import {
  activities,
  branches,
  parentNotices,
  toppers,
  values,
} from "@/data/landing";
import { assetPath } from "@/lib/constants/assets";
import { getBranchSiteUrl } from "@/lib/constants/branches";

function BranchContent({
  affiliation,
  location,
}: {
  affiliation: string;
  location: string;
}) {
  return (
    <>
      <strong>Central Public School</strong>
      <p>{affiliation}</p>
      <p>{location}</p>
    </>
  );
}

export function ParentLanding() {
  return (
    <div className="parent-site">
      <ParentHeader />
      <main>
        <section className="parent-hero">
          <img
            src={assetPath("7d375.png")}
            alt="Central Public School students and staff"
          />
          <aside className="parent-notices">
            <h2 className="parent-notice-title">Latest Notice &amp; Circulars</h2>
            <div className="parent-notice-list">
              {parentNotices.map(([day, title]) => (
                <a
                  href={getBranchSiteUrl("azamgarh", "/notices")}
                  key={`${day}-${title}`}
                >
                  <span>
                    <strong>{day}</strong>
                    <small>2024</small>
                  </span>
                  <div>
                    <strong>{title}</strong>
                    <small>Academics</small>
                  </div>
                </a>
              ))}
            </div>
          </aside>
        </section>

        <section className="branches-section">
          <div className="container">
            <h2>Our Branches</h2>
            <div className="branch-grid grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
              {branches.map((branch) => (
                <a
                  className="branch-card flex min-w-0 flex-col items-center justify-center gap-1 rounded-[14px] border border-[#d1d1d1] px-[18px] py-[22px] text-center text-[#1a1a4b] no-underline transition hover:-translate-y-0.5 hover:border-[color:var(--branch-primary)] hover:shadow-[0_8px_20px_rgba(0,0,0,0.12)]"
                  href={getBranchSiteUrl(branch.slug)}
                  key={branch.name}
                  style={{
                    backgroundColor: branch.theme.card,
                    ["--branch-primary" as string]: branch.theme.primary,
                  }}
                  target="_blank"
                >
                  <BranchContent
                    affiliation={branch.affiliation}
                    location={branch.location}
                  />
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="school-about">
          <div className="container">
            <h2>About Our School</h2>
            <p>
              Vision of C.P.S. is to inspire young minds to learn with devotion,
              act with discipline and later serve with a sense of social
              responsibility, tempered with good manners, aesthetic sense and
              pride so that students have self confidence and constructive
              leadership qualities.
            </p>
          </div>
        </section>

        <section className="parent-legacy">
          <div className="container legacy-grid">
            <div>
              <h2>Our Legacy of Excellence</h2>
              <p>
                Established in 2000, CPS School has grown from a small community
                school to one of Bhaktapur&apos;s most prestigious educational
                institutions. Located in Azamgarh, we have consistently
                maintained our commitment to providing world-class education
                while staying true to our Nepali roots and values.
              </p>
              <p>
                Our alumni have gone on to become leaders in various fields,
                from medicine and engineering to business and public service,
                contributing significantly to Indias development and
                representing our nation on the global stage.
              </p>
              <div className="legacy-stats">
                <div>
                  <strong>98%</strong>
                  <span>Pass Rate</span>
                </div>
                <div>
                  <strong>15,000+</strong>
                  <span>Alumni</span>
                </div>
                <div>
                  <strong>4</strong>
                  <span>Branches</span>
                </div>
                <div>
                  <strong>15,00+</strong>
                  <span>Students</span>
                </div>
              </div>
            </div>
            <img src={assetPath("09f23.png")} alt="Central Public School campus" />
          </div>
        </section>

        <section className="parent-founder">
          <div className="container">
            <img
              src={assetPath("57e36.png")}
              alt="Founder of Central Public School"
            />
            <div>
              <h2>Founder Message</h2>
              <p>
                Central Public School was established in 1994 in a rented
                building at Sarfuddinpur, Near P.W.D. Office, Azamgarh. At
                present the School is functioning in a calm and quiet atmosphere
                in its sprawling campus of more than two acres having its own
                building at Jafarpur, Near Kanshiram Awas Colony, Azamgarh.
              </p>
              <a href={getBranchSiteUrl("azamgarh", "/founder")}>Read More</a>
            </div>
          </div>
        </section>

        <section className="value-section">
          <div className="container home-values">
            {values.map(([title, text], index) => (
              <div key={title}>
                <span className={`parent-value-icon icon-${index + 1}`}>
                  <img src={assetPath("75458.png")} alt="" />
                </span>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="toppers-section">
          <div className="container">
            <h2>Our Toppers</h2>
            <div className="topper-grid">
              {toppers.map(([image, name, score], index) => (
                <div className="topper-card" key={`${name}-${index}`}>
                  <img src={assetPath(image)} alt={name} />
                  <div>
                    <strong>{name}</strong>
                    <small>Roll No. {111547852 + index}</small>
                    <b>{score}</b>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="facilities-section">
          <div className="container">
            <h2>Learning Facilities</h2>
            <img
              src={assetPath("de3dc.png")}
              alt="Library, laboratories, computer facilities and school activities"
            />
          </div>
        </section>

        <section className="activities-section">
          <div className="container">
            <h2>Our Activities</h2>
            <div className="activity-grid">
              {activities.map(([image, title]) => (
                <div key={title}>
                  <img src={assetPath(image)} alt={title} />
                  <h3>{title}</h3>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="contact-section" id="parent-contact">
          <div className="container contact-layout">
            <ContactForm variant="parent" />
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}