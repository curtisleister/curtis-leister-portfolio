import { Popover, PopoverHeader, PopoverTrigger } from "@/components/base/popover/popover";
import { Logo } from "@/components/site/logo";
import type { Client } from "@/data/content";

/** Client grid: each card opens a BoardUI Popover with the work done for that client. */
export function Clients({ clients }: { clients: Client[] }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
      {clients.map((client) => (
        <PopoverTrigger key={client.name}>
          <button
            type="button"
            className="flex cursor-pointer flex-col items-center gap-3 rounded-2xl border border-border-button-default bg-background-full px-3 py-5 text-center shadow-xs transition-colors outline-none hover:border-border-button-hover hover:bg-background-primary-hover focus-visible:ring-2 focus-visible:ring-border-focus-ring"
          >
            <Logo name={client.name} domain={client.domain} color={client.color} className="size-11" />
            <span className="text-body-medium text-text-primary">{client.name}</span>
          </button>
          <Popover showArrow placement="top" className="w-96">
            <PopoverHeader title={client.heading ?? client.name} description={client.details} />
          </Popover>
        </PopoverTrigger>
      ))}
    </div>
  );
}
