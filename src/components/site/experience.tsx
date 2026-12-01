import { Accordion, AccordionItem } from "@/components/base/accordion/accordion";
import { Logo } from "@/components/site/logo";
import type { Role } from "@/data/content";

/** Work history as a BoardUI Accordion: one card per role. */
export function Experience({ roles }: { roles: Role[] }) {
  const expanded = roles.filter((r) => r.expanded).map((r) => r.id);

  return (
    <Accordion variant="separated" allowsMultipleExpanded defaultExpandedKeys={expanded}>
      {roles.map((role) => (
        <AccordionItem
          key={role.id}
          id={role.id}
          title={
            <span className="flex items-center gap-3">
              <Logo name={role.company} domain={role.domain} color={role.color} className="size-10" />
              <span className="flex min-w-0 flex-col">
                <span>
                  {role.title}
                  {role.note ? <span className="text-body-regular text-text-tertiary"> ({role.note})</span> : null}
                </span>
                <span className="text-body-2-regular text-text-secondary">
                  {role.company} · {role.dates} · {role.location}
                </span>
              </span>
            </span>
          }
        >
          <ul className="ms-[52px] flex list-disc flex-col gap-2 ps-4 marker:text-text-tertiary">
            {role.bullets.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
