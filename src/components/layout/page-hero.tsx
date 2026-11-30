import { assetPath } from "@/lib/constants/assets";
import { PAGE_TITLES } from "@/lib/constants/navigation";
import type { SchoolRoute } from "@/lib/types/school";

type PageHeroProps = {
  route: SchoolRoute;
};

export function PageHero({ route }: PageHeroProps) {
  const copy = PAGE_TITLES[route];

  return (
    <section
      className={route === "home" ? "page-hero home-hero" : "page-hero"}
    >
      <img
        src={assetPath("09f23.png")}
        alt="Central Public School campus"
      />
      <div className="hero-overlay" />
      <div className="container hero-copy">
        <span>{copy.eyebrow}</span>
        <h1>{copy.title}</h1>
        {route !== "home" && <p>{copy.summary}</p>}
      </div>
    </section>
  );
}