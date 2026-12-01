import { useEffect, useRef, useState } from "react";
import { cx } from "@/utils/cx";

interface LogoProps {
  name: string;
  domain: string;
  /** Background of the letter tile shown when the logo can't load. */
  color?: string;
  className?: string;
}

/** Company favicon in a rounded tile, falling back to the company's initial. */
export function Logo({ name, domain, color = "#1a1a1a", className }: LogoProps) {
  const [failed, setFailed] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  // A load error can happen before React attaches onError; catch that case too.
  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth === 0) setFailed(true);
  }, []);
  const base = "flex shrink-0 items-center justify-center overflow-hidden rounded-xl";

  if (failed) {
    return (
      <span aria-hidden className={cx(base, "text-body-semibold text-text-white", className)} style={{ background: color }}>
        {name.charAt(0)}
      </span>
    );
  }
  return (
    <span className={cx(base, "border border-border-button-default bg-background-full p-1.5", className)}>
      <img
        ref={imgRef}
        src={`https://www.google.com/s2/favicons?domain=${domain}&sz=128`}
        alt=""
        className="size-full object-contain"
        onError={() => setFailed(true)}
      />
    </span>
  );
}
