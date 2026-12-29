"use client";

import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import AppearOnScroll from "@/components/animation/AppearOnScroll";
import PointerTilt from "@/components/kit/PointerTilt";
import { usePointer } from "@/components/kit/usePointer";

export type PortalLink = {
  index: string;
  label: string;
  description: string;
  href: string;
};

function PortalCard({ item }: { item: PortalLink }) {
  const ref = useRef<HTMLDivElement>(null);
  const pointer = usePointer(ref);

  return (
    <div ref={ref} className="h-full">
      <PointerTilt pointer={pointer} depth={0.35} className="h-full">
        <a
          href={item.href}
          className="group flex h-full flex-col justify-between gap-6 rounded-[var(--radius)] border border-foreground/10 bg-card p-6 text-card-foreground shadow-[0_1px_3px_0_rgb(0_0_0/0.04)] transition-colors duration-300 hover:border-accent hover:bg-foreground hover:text-background"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-xs text-accent">{item.index}</span>
            <span className="flex size-9 items-center justify-center rounded-full border border-foreground/15 transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-accent-foreground">
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={1.7} />
            </span>
          </div>
          <div className="flex flex-col gap-1.5">
            <h3 className="font-serif text-2xl leading-tight">{item.label}</h3>
            <p className="text-sm leading-snug opacity-70">{item.description}</p>
          </div>
        </a>
      </PointerTilt>
    </div>
  );
}

export default function NextPagePortal({
  heading = "Continue Exploring",
  items,
}: {
  heading?: string;
  items: PortalLink[];
}) {
  return (
    <section aria-label="Next pages" className="w-full px-6 py-16 md:py-20">
      <div className="mx-auto w-full max-w-6xl border-t border-foreground/12 pt-12">
        <AppearOnScroll variant="fade">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-foreground/60">
              {heading}
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-accent">
              Select a destination
            </span>
          </div>
        </AppearOnScroll>
        <div
          className={`grid grid-cols-1 gap-4 ${
            items.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3"
          }`}
        >
          {items.map((item, idx) => (
            <AppearOnScroll key={item.href} variant="slide-up" delay={idx * 0.08} className="h-full">
              <PortalCard item={item} />
            </AppearOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
