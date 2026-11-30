import { assetPath } from "@/lib/constants/assets";
import { PAGE_TITLES } from "@/lib/constants/navigation";
import type { SchoolRoute } from "@/lib/types/school";

type PageHeroProps = {
  route: SchoolRoute;
  branchName?: string;
};

export function PageHero({ route, branchName }: PageHeroProps) {
  const copy = PAGE_TITLES[route];
  const title =
    route === "home" && branchName
      ? `Central Public School ${branchName}`
      : copy.title;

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
        <h1>{title}</h1>
        {route !== "home" && <p>{copy.summary}</p>}
      </div>
    </section>
  );
}
