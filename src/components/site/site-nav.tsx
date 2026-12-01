import { useEffect, useState } from "react";
import { Avatar } from "@/components/base/avatar/avatar";
import { ThemeToggle } from "@/components/application/theme/theme-toggle";
import { cx } from "@/utils/cx";

const LINKS = [
  { href: "#summary", label: "Summary" },
  { href: "#experience", label: "Experience" },
  { href: "#clients", label: "Clients" },
  { href: "#skills", label: "Skills" },
];

/** Sticky top bar: avatar and name, section links, and BoardUI's theme toggle. */
export function SiteNav({ name, initials }: { name: string; initials: string }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      aria-label="Site"
      className={cx(
        "sticky top-0 z-50 border-b bg-background-primary-default/85 backdrop-blur-md transition-colors",
        scrolled ? "border-border-button-default" : "border-transparent",
      )}
    >
      <div className="mx-auto flex h-14 max-w-4xl items-center gap-4 px-4 sm:px-6">
        <a href="#top" className="flex items-center gap-2 rounded-full outline-none focus-visible:ring-2 focus-visible:ring-border-focus-ring">
          <Avatar size="md" color="blue" initials={initials} />
          <span className="hidden text-headline-semibold text-text-primary sm:inline">{name}</span>
        </a>
        <ul className="ms-auto hidden items-center gap-1 md:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="rounded-lg px-3 py-1.5 text-body-medium text-text-secondary outline-none transition-colors hover:bg-background-secondary-default hover:text-text-primary focus-visible:ring-2 focus-visible:ring-border-focus-ring"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <ThemeToggle appearance="segmented" size="small" className="ms-auto md:ms-0" />
      </div>
    </nav>
  );
}
