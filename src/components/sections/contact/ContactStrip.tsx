import { Instagram, Mail, MapPin, Phone, ArrowUpRight } from "lucide-react";
import AppearOnScroll from "@/components/animation/AppearOnScroll";
import { CEFABEX_INFO } from "@/data/cefabex";

type ContactStripProps = {
  className?: string;
};

const ITEMS = [
  {
    key: "phone",
    label: "Phone",
    value: CEFABEX_INFO.phoneDisplay,
    href: CEFABEX_INFO.phoneHref,
    icon: Phone,
    external: false,
  },
  {
    key: "email",
    label: "Email",
    value: CEFABEX_INFO.email,
    href: CEFABEX_INFO.emailHref,
    icon: Mail,
    external: false,
  },
  {
    key: "instagram",
    label: "Instagram",
    value: CEFABEX_INFO.instagramHandle,
    href: CEFABEX_INFO.instagramHref,
    icon: Instagram,
    external: true,
  },
  {
    key: "location",
    label: "Location",
    value: CEFABEX_INFO.location,
    href: undefined,
    icon: MapPin,
    external: false,
  },
] as const;

export default function ContactStrip({ className = "" }: ContactStripProps) {
  return (
    <section
      aria-label="Direct contact details"
      className={`w-full px-6 py-10 ${className}`}
    >
      <div className="mx-auto w-full max-w-6xl">
        <AppearOnScroll variant="slide-up">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.45fr)_minmax(0,1fr)_minmax(0,0.9fr)] gap-3.5">
            {ITEMS.map((item) => {
              const Icon = item.icon;
              const inner = (
                <div className="group flex h-full items-center justify-between gap-2.5 xl:gap-3 rounded-[var(--radius)] border border-foreground/10 bg-card p-4 xl:p-5 text-card-foreground shadow-[0_1px_3px_0_rgb(0_0_0/0.04)] transition-colors duration-300 hover:border-accent/60">
                  <div className="flex min-w-0 items-center gap-2.5 xl:gap-3">
                    <span className="flex size-9 xl:size-10 shrink-0 items-center justify-center rounded-lg bg-secondary text-foreground transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
                      <Icon className="size-4" strokeWidth={1.7} />
                    </span>
                    <div className="min-w-0 flex flex-col">
                      <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-foreground/55">
                        {item.label}
                      </span>
                      <span className="text-sm xl:text-[0.9375rem] leading-snug text-foreground break-words [overflow-wrap:anywhere]">
                        {item.value}
                      </span>
                    </div>
                  </div>
                  {item.href && (
                    <ArrowUpRight
                      className="size-4 shrink-0 text-foreground/45 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                      strokeWidth={1.7}
                    />
                  )}
                </div>
              );

              return item.href ? (
                <a
                  key={item.key}
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  className="block min-w-0"
                >
                  {inner}
                </a>
              ) : (
                <div key={item.key} className="min-w-0">
                  {inner}
                </div>
              );
            })}
          </div>
        </AppearOnScroll>
      </div>
    </section>
  );
}
