"use client";

import { useRef, useState, type CSSProperties } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import Media from "@/components/kit/Media";
import "./stackingCards3d.css";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Tone = "card" | "secondary" | "muted" | "tint" | "deep";
type StackItem = {
  title: string;
  description?: string;
  imageSrc: string;
  imageAlt?: string;
  tone?: Tone;
  imageClassName?: string;
  mediaBgClass?: string;
  trimBottom?: boolean;
};
type Action = { text: string; href: string };

type StackingCards3DProps = {
  items: StackItem[];
  tag?: string;
  title?: string;
  primaryButton?: Action;
  secondaryButton?: Action;
  layout?: "split" | "media";
  ariaLabel?: string;
  className?: string;
};

const TONES: Record<Tone, string> = {
  card: "bg-card text-card-foreground",
  secondary: "bg-secondary text-secondary-foreground",
  muted: "bg-muted text-foreground",
  tint: "bg-[color-mix(in_oklab,var(--primary)_16%,var(--card))] text-card-foreground",
  deep: "bg-[var(--deep,var(--foreground))] text-[var(--deep-foreground,var(--background))]",
};
const CYCLE: Tone[] = ["card", "secondary", "deep", "muted"];

const pad = (n: number) => String(n).padStart(2, "0");

type CardProps = { item: StackItem; index: number; total: number; layout: "split" | "media"; progress: MotionValue<number>; scrubbed: boolean };

const Card = ({ item, index, total, layout, progress, scrubbed }: CardProps) => {
  const last = index === total - 1;
  const span = Math.max(total - 1, 1);
  const t = useTransform(progress, [index / span, (index + 0.9) / span], [0, 1], { clamp: true });
  const transform = useTransform(t, (v) => `perspective(60em) rotateX(${25 * v}deg) scale(${1 - 0.15 * v})`);
  const filter = useTransform(t, (v) => `brightness(${1 - 0.55 * v})`);
  const counter = `${pad(index + 1)} / ${pad(total)}`;

  return (
    <motion.div
      data-stack-away={last ? undefined : ""}
      style={{ "--stack-i": index + 1, ...(scrubbed && !last ? { transform, filter } : {}) } as CSSProperties}
      className={cn(
        "sticky top-[var(--stack-top)] h-[calc(var(--stack-row)-2*var(--stack-top))] origin-bottom overflow-hidden rounded-[var(--radius)] border border-foreground/8 will-change-transform",
        TONES[item.tone ?? CYCLE[index % CYCLE.length]],
      )}
    >
      {layout === "split" ? (
        <div className="flex h-full flex-col gap-[1.25rem] p-[1.25rem] md:grid md:grid-cols-[2fr_3fr] md:gap-[2.5rem] md:p-[2.5rem]">
          <div className="flex flex-col gap-[1rem] md:justify-between md:gap-[2rem]">
            <p className="font-mono text-xs tracking-[0.04em] opacity-60">{counter}</p>
            <div className="flex flex-col gap-[0.75rem] md:gap-[1rem]">
              <h3 className="-mb-[0.12em] line-clamp-3 pb-[0.12em] text-balance text-2xl md:text-4xl 2xl:text-5xl leading-[1.08] [overflow-wrap:anywhere]">{item.title}</h3>
              {item.description && <p className="max-w-[26em] text-pretty text-sm md:text-base 2xl:text-lg leading-snug opacity-75">{item.description}</p>}
            </div>
          </div>
          <div className={cn("relative min-h-0 flex-1 overflow-hidden rounded-[var(--radius)] md:h-full", item.mediaBgClass ?? "bg-black/5")}>
            <Media
              src={item.imageSrc}
              alt={item.imageAlt ?? item.title}
              loading={index < 2 ? "eager" : "lazy"}
              decoding="async"
              draggable={false}
              style={item.trimBottom ? { clipPath: "inset(0 0 4.5% 0)" } : undefined}
              className={cn("absolute inset-0 h-full w-full", item.imageClassName ?? "object-cover")}
            />
          </div>
        </div>
      ) : (
        <div className="relative h-full">
          <Media src={item.imageSrc} alt={item.imageAlt ?? item.title} loading="lazy" decoding="async" draggable={false} className="absolute inset-0 h-full w-full object-cover" />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/10 to-transparent" />
          <div className="relative flex items-start justify-between gap-[1.5rem] p-[1.5rem] text-white md:p-[2.5rem]">
            <h3 className="line-clamp-2 max-w-[11em] pb-[0.12em] text-balance text-[clamp(2rem,4.5vw,4rem)] [overflow-wrap:anywhere]">{item.title}</h3>
            <p className="font-mono shrink-0 rounded-full bg-black/25 px-[0.75rem] py-[0.3rem] text-xs backdrop-blur-sm">{counter}</p>
          </div>
        </div>
      )}
    </motion.div>
  );
};

const StackingCards3D = ({ items, tag, title, primaryButton, secondaryButton, layout = "split", ariaLabel, className }: StackingCards3DProps) => {
  const stackRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [native] = useState(() => typeof CSS !== "undefined" && CSS.supports("animation-timeline: view()"));
  const { scrollYProgress } = useScroll({ target: stackRef, offset: ["start 0.1", "end 0.9"] });
  const scrubbed = !native && !reduce;
  const hasHeader = tag || title || primaryButton || secondaryButton;

  return (
    <section aria-label={ariaLabel ?? title ?? "Highlights"} className={cn("stacking-cards-3d relative w-full px-6 py-20", className)}>
      {hasHeader && (
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={reduce ? { duration: 0 } : { duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mb-8 flex w-full max-w-6xl flex-col gap-5 md:mb-10 md:flex-row md:items-end md:justify-between md:gap-12"
        >
          <div className="flex flex-col gap-3">
            {tag && (
              <div className="px-3 py-1 mb-1 text-sm card rounded w-fit">
                <p>{tag}</p>
              </div>
            )}
            {title && <h2 className="max-w-[14em] text-balance text-3xl md:text-5xl 2xl:text-6xl leading-[1.15] font-semibold [overflow-wrap:anywhere]">{title}</h2>}
          </div>
          {(primaryButton || secondaryButton) && (
            <div className="flex flex-wrap gap-3">
              {primaryButton && (
                <a href={primaryButton.href} className="flex items-center justify-center h-10 px-6 text-sm rounded-lg cursor-pointer btn-primary bg-primary text-primary-foreground">
                  {primaryButton.text}
                </a>
              )}
              {secondaryButton && (
                <a href={secondaryButton.href} className="flex items-center justify-center h-10 px-6 text-sm rounded-lg cursor-pointer btn-secondary bg-secondary text-secondary-foreground">
                  {secondaryButton.text}
                </a>
              )}
            </div>
          )}
        </motion.div>
      )}
      <div
        ref={stackRef}
        style={{ "--stack-row": "96svh", "--stack-top": "10svh", gridTemplateRows: `repeat(${Math.max(items.length - 1, 0)}, var(--stack-row)) calc(var(--stack-row) - 2 * var(--stack-top))` } as CSSProperties}
        className="mx-auto grid w-full max-w-6xl [view-timeline-name:--stacking-cards-3d]"
      >
        {items.map((item, index) => (
          <Card key={item.title} item={item} index={index} total={items.length} layout={layout} progress={scrollYProgress} scrubbed={scrubbed} />
        ))}
      </div>
    </section>
  );
};

export default StackingCards3D;
