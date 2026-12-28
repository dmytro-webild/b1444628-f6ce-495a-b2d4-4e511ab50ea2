"use client";

import { useState, type CSSProperties } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Plus } from "lucide-react";

type ExpandingCard = {
  tag: string;
  title: string;
  description?: string;
};

type ExpandingQuoteCardsProps = {
  items: ExpandingCard[];
  initialIndex?: number;
  className?: string;
  ariaLabel?: string;
};

const ExpandingQuoteCards = ({ items, initialIndex = 0, className = "", ariaLabel = "Highlights" }: ExpandingQuoteCardsProps) => {
  const [active, setActive] = useState(initialIndex);
  const reduce = useReducedMotion();
  const transition = reduce ? { duration: 0 } : { type: "spring" as const, duration: 0.4, bounce: 0 };
  const n = items.length;

  if (n === 0) return null;

  return (
    <section aria-label={ariaLabel} className={`w-full px-6 ${className}`}>
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 36 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={reduce ? { duration: 0 } : { duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        style={
          {
            "--open-w": `calc((100cqw - ${n - 1} * 0.75rem - ${n} * 3.5rem) * ${66 / (66 + 17 * (n - 1))})`,
            "--closed-w": `calc((100cqw - ${n - 1} * 0.75rem - ${n} * 3.5rem) * ${17 / (66 + 17 * (n - 1))})`,
          } as CSSProperties
        }
        className="@container mx-auto flex w-full max-w-6xl flex-col gap-4 lg:h-[460px] lg:flex-row lg:gap-3"
      >
        {items.map((item, i) => {
          const open = i === active;
          return (
            <motion.div
              key={`${item.tag}-${i}`}
              role="button"
              tabIndex={0}
              aria-expanded={open}
              onClick={() => setActive(i)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setActive(i);
                }
              }}
              initial={false}
              animate={{ flexGrow: open ? 66 : 17 }}
              transition={transition}
              className="relative flex min-w-0 basis-auto cursor-pointer flex-col overflow-hidden rounded-[var(--radius)] border border-foreground/8 bg-card p-6 text-card-foreground shadow-[0_1px_3px_0_rgb(0_0_0/0.04)] transition-colors hover:border-accent/45 lg:basis-0 lg:p-7"
            >
              <p className="text-balance text-lg tracking-tight opacity-65 lg:w-[var(--closed-w)]">{item.tag}</p>
              <motion.div
                initial={false}
                animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
                transition={transition}
                className="overflow-hidden lg:mt-14"
              >
                <div className="pt-8 lg:w-[var(--open-w)] lg:pt-0">
                  <h3 className="text-balance text-2xl leading-[1.2] tracking-tight lg:text-3xl">{item.title}</h3>
                </div>
              </motion.div>
              <div className="flex-1" />
              <motion.div
                initial={false}
                animate={{ opacity: open ? 0 : 1 }}
                transition={transition}
                aria-hidden="true"
                className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-lg bg-foreground/8 lg:bottom-24 lg:left-7 lg:right-auto lg:top-auto"
              >
                <Plus className="h-4 w-4" />
              </motion.div>
              {item.description && <p className="mt-8 text-balance text-sm opacity-60 lg:mt-0 lg:w-[var(--closed-w)]">{item.description}</p>}
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
};

export default ExpandingQuoteCards;
