"use client";

import { useLayoutEffect, useRef } from "react";

type BrandNameProps = {
  title?: string;
  subtitle: string;
};

export function BrandName({
  title = "Central Public School",
  subtitle,
}: BrandNameProps) {
  const wrapRef = useRef<HTMLSpanElement>(null);
  const titleRef = useRef<HTMLStrongElement>(null);

  useLayoutEffect(() => {
    const wrap = wrapRef.current;
    const titleEl = titleRef.current;
    if (!wrap || !titleEl) return;

    const fit = () => {
      titleEl.style.letterSpacing = "0px";
      titleEl.style.fontSize = "";
      titleEl.style.width = "max-content";

      const available = wrap.getBoundingClientRect().width;
      if (available <= 0) {
        titleEl.style.width = "100%";
        return;
      }

      let textWidth = titleEl.getBoundingClientRect().width;
      const baseSize = parseFloat(getComputedStyle(titleEl).fontSize);

      if (textWidth > available && textWidth > 0) {
        const scaled = Math.max(14, baseSize * (available / textWidth));
        titleEl.style.fontSize = `${scaled}px`;
        textWidth = titleEl.getBoundingClientRect().width;
      }

      titleEl.style.width = "100%";
      const gaps = Math.max((titleEl.textContent ?? "").length - 1, 1);
      const spacing = Math.max((available - textWidth) / gaps, 0);
      titleEl.style.letterSpacing = `${spacing}px`;
    };

    const frame = requestAnimationFrame(fit);
    const observer = new ResizeObserver(() => {
      requestAnimationFrame(fit);
    });
    observer.observe(wrap);
    if (wrap.parentElement) observer.observe(wrap.parentElement);
    window.addEventListener("resize", fit);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("resize", fit);
    };
  }, [title, subtitle]);

  return (
    <span className="brand-text" ref={wrapRef}>
      <strong ref={titleRef}>{title}</strong>
      <small title={subtitle}>{subtitle}</small>
    </span>
  );
}
