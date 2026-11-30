import Image from "next/image";
import { Button } from "@/components/common/Button";

interface PageHeroProps {
  eyebrow?: string;
  title: string;
  description: string;
  image?: string;
  action?: { href: string; label: string };
}

export function PageHero({
  eyebrow,
  title,
  description,
  image = "/assets/7d375.png",
  action,
}: PageHeroProps) {
  return (
    <section className="page-hero">
      <Image
        src={image}
        alt="Central Public School students and campus"
        fill
        priority
        sizes="100vw"
      />
      <div className="hero-overlay" />
      <div className="container hero-copy">
        {eyebrow && <span>{eyebrow}</span>}
        <h1>{title}</h1>
        <p>{description}</p>
        {action && (
          <Button href={action.href}>
            {action.label} <span aria-hidden="true">→</span>
          </Button>
        )}
      </div>
    </section>
  );
}
