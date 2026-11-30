import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/common/Button";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { getBranchUrl } from "@/lib/site-url";
import type { SchoolSiteConfig } from "@/types/school";

export function CentralHome({ site }: { site: SchoolSiteConfig }) {
  return (
    <main>
      <section className="central-hero">
        <Image
          src="/assets/7d375.png"
          alt="Central Public School campus community"
          fill
          priority
          sizes="100vw"
        />
        <div className="central-hero__overlay" />
        <div className="container central-hero__copy">
          <span>Welcome to</span>
          <h1>Central Public School</h1>
          <p>
            Guiding young minds with devotion, discipline and a sense of social
            responsibility.
          </p>
          <Button href="/admission" variant="light">
            Explore admissions <span aria-hidden="true">→</span>
          </Button>
        </div>
      </section>
      <section className="branches">
        <div className="container">
          <SectionHeading
            eyebrow="A shared standard of learning"
            title="Our Branches"
            centered
          />
          <div className="branch-grid">
            {site.branches.map((branch) => {
              const branchUrl =
                branch.status === "active"
                  ? getBranchUrl(branch.slug)
                  : "/branches";

              return (
                <article className="branch-card" key={branch.slug}>
                  <span>
                    {branch.status === "active" ? "Open" : "Coming soon"}
                  </span>
                  <h3>
                    Central Public School <b>{branch.name}</b>
                  </h3>
                  <p>{branch.location}</p>
                  {branch.status === "active" ? (
                    <a
                      href={branchUrl}
                      target="_blank"
                      rel="noopener noreferrer">
                      Visit branch <span>→</span>
                    </a>
                  ) : (
                    <small>Branch updates forthcoming</small>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>
      <section className="school-intro">
        <div className="container split-layout">
          <div>
            <SectionHeading
              eyebrow="Our legacy"
              title="A culture of excellence"
              description="Central Public School provides an education that balances academic achievement with character, creativity and care."
            />
            <p>
              Our schools offer thoughtful teaching, modern learning spaces and
              meaningful opportunities for children to become confident
              contributors to their communities.
            </p>
            <Button href="/about-us">Discover our story</Button>
          </div>
          <Image
            className="rounded-photo"
            src="/assets/09f23.png"
            width={722}
            height={480}
            alt="Central Public School campus"
          />
        </div>
      </section>
    </main>
  );
}
