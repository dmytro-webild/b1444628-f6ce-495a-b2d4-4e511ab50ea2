"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import Media from "@/components/kit/Media";
import AppearOnScroll from "@/components/animation/AppearOnScroll";
import WordByWordReveal from "@/components/animation/WordByWordReveal";

gsap.registerPlugin(ScrollTrigger);

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type StackingIntroTone = "card" | "secondary" | "accent" | "deep";

export type StackingIntroItem = {
  title: string;
  description?: string;
  number?: string;
  imageSrc?: string;
  imageAlt?: string;
  tone?: StackingIntroTone;
};

type StackingCardsIntroProps = {
  items: StackingIntroItem[];
  tag?: string;
  title?: string;
  description?: string;
  primaryButton?: { text: string; href: string };
  secondaryButton?: { text: string; href: string };
  textAnimation?: "slide-up" | "fade-blur" | "fade";
  ariaLabel?: string;
  className?: string;
};

type LayoutMode = "mobile" | "tablet" | "desktop";

const TONES: Record<StackingIntroTone, string> = {
  card: "bg-card text-card-foreground border-foreground/10",
  secondary: "bg-secondary text-secondary-foreground border-foreground/10",
  accent: "bg-accent text-accent-foreground border-foreground/10",
  deep: "bg-foreground text-background border-foreground/15",
};

const CYCLE: StackingIntroTone[] = ["card", "secondary", "deep"];
const ROTATE_BY_COUNT: Record<number, number[]> = {
  1: [0],
  2: [-2.5, 2.5],
  3: [-3.5, 1.2, 3.5],
  4: [-3.5, -1.2, 1.2, 3.5],
};
const Y_EM_BY_COUNT: Record<number, number[]> = {
  1: [0],
  2: [0.9, 0],
  3: [1.15, 0, 0.85],
  4: [1.35, 0.15, 0.15, 1.35],
};
const NARROW_ROTATE = [0, 2.5, -2.5, 2, -2, 1.5];

function getLayoutMode(): LayoutMode {
  if (typeof window === "undefined") return "desktop";
  if (window.matchMedia("(min-width: 1024px)").matches) return "desktop";
  if (window.matchMedia("(min-width: 768px)").matches) return "tablet";
  return "mobile";
}

function getRowGroups<T>(items: T[], mode: LayoutMode): { item: T; globalIndex: number }[][] {
  const indexed = items.map((item, globalIndex) => ({ item, globalIndex }));
  if (mode === "mobile" || items.length <= 2) {
    return [indexed];
  }

  const maxPerRow = mode === "tablet" ? 2 : items.length >= 5 ? 3 : 4;
  if (items.length <= maxPerRow) {
    return [indexed];
  }

  const groups: { item: T; globalIndex: number }[][] = [];
  for (let i = 0; i < indexed.length; i += maxPerRow) {
    groups.push(indexed.slice(i, i + maxPerRow));
  }
  return groups;
}

function getCardWidthClass(rowCount: number, mode: LayoutMode): string {
  if (mode === "mobile" || rowCount <= 1) {
    return "max-w-[19rem]";
  }
  if (rowCount === 2) {
    return "max-w-[19rem] md:max-w-[18rem]";
  }
  if (rowCount === 3) {
    return "max-w-[19rem] md:max-w-[18rem] lg:max-w-[17rem] xl:max-w-[18.5rem]";
  }
  return "max-w-[19rem] md:max-w-[18rem] lg:max-w-[13.5rem] xl:max-w-[15.5rem]";
}

function getCardTarget(
  row: HTMLElement,
  card: HTMLElement,
  group: HTMLElement,
  indexInRow: number,
  rowCount: number,
  groupIndex: number,
  globalIndex: number,
  wide: boolean
) {
  if (!wide || rowCount <= 1) {
    return {
      rotate: NARROW_ROTATE[globalIndex % NARROW_ROTATE.length],
      x: 0,
      y: 0,
    };
  }

  const em = parseFloat(getComputedStyle(row).fontSize) || 16;
  const trackWidth = group.clientWidth || window.innerWidth - 48;
  const cardWidth = card.offsetWidth || 240;
  const cardHeight = card.offsetHeight || 320;

  const rotateSet = ROTATE_BY_COUNT[rowCount] ?? ROTATE_BY_COUNT[3];
  const ySet = Y_EM_BY_COUNT[rowCount] ?? Y_EM_BY_COUNT[3];
  const rotateRaw = rotateSet[indexInRow % rotateSet.length];
  const rotate = groupIndex % 2 === 1 && rowCount === 3 ? -rotateRaw : rotateRaw;
  const yIndex = groupIndex % 2 === 1 && rowCount === 3 ? rowCount - 1 - indexInRow : indexInRow;

  const maxAngle = Math.max(...rotateSet.map((deg) => Math.abs(deg)));
  const rotOverhang = Math.sin((maxAngle * Math.PI) / 180) * cardHeight;
  const maxHalfSpan = Math.max(0, (trackWidth - cardWidth) * 0.5 - rotOverhang * 0.55);

  const desiredGap = rowCount === 4 ? (trackWidth < 1080 ? 32 : 40) : rowCount === 2 ? 36 : 44;
  const idealHalfSpan = ((rowCount - 1) * 0.5) * (cardWidth + desiredGap);
  const spread = Math.min(maxHalfSpan, idealHalfSpan);
  const step = (indexInRow - (rowCount - 1) / 2) / ((rowCount - 1) / 2);

  return {
    rotate,
    x: step * spread,
    y: ySet[yIndex % ySet.length] * em,
  };
}

function getStickyTop(row: HTMLElement): number {
  return parseFloat(getComputedStyle(row).top) || 0;
}

const StackingCardsIntro = ({
  items,
  tag,
  title,
  description,
  primaryButton,
  secondaryButton,
  textAnimation = "slide-up",
  ariaLabel,
  className,
}: StackingCardsIntroProps) => {
  const ref = useRef<HTMLElement>(null);
  const [layoutMode, setLayoutMode] = useState<LayoutMode>(getLayoutMode);
  const total = items.length;
  const hasMedia = items.some((item) => Boolean(item.imageSrc));

  useEffect(() => {
    const lgMq = window.matchMedia("(min-width: 1024px)");
    const mdMq = window.matchMedia("(min-width: 768px)");
    const update = () => setLayoutMode(getLayoutMode());
    update();
    lgMq.addEventListener("change", update);
    mdMq.addEventListener("change", update);
    return () => {
      lgMq.removeEventListener("change", update);
      mdMq.removeEventListener("change", update);
    };
  }, []);

  const groups = useMemo(() => getRowGroups(items, layoutMode), [items, layoutMode]);

  useGSAP(
    () => {
      const section = ref.current;
      if (!section) return;
      const groupEls = gsap.utils.toArray<HTMLElement>("[data-intro-group]", section);
      const mm = gsap.matchMedia();

      mm.add(
        {
          base: "all",
          wide: "(min-width: 768px)",
          reduce: "(prefers-reduced-motion: reduce)",
        },
        (ctx) => {
          const { wide = false, reduce = false } = ctx.conditions ?? {};
          const staticUpdates: Array<() => void> = [];

          groupEls.forEach((group, groupIndex) => {
            const rows = gsap.utils.toArray<HTMLElement>("[data-intro-item]", group);
            const rowCount = rows.length;

            rows.forEach((row, indexInRow) => {
              const card = row.firstElementChild as HTMLElement | null;
              if (!card) return;
              const globalIndex = Number(row.dataset.globalIndex ?? indexInRow);

              const target = () =>
                getCardTarget(row, card, group, indexInRow, rowCount, groupIndex, globalIndex, wide);

              if (reduce) {
                const applyStatic = () => {
                  gsap.set(card, target());
                };
                applyStatic();
                staticUpdates.push(applyStatic);
                return;
              }

              gsap.set(card, { rotate: 0, x: 0, y: 0, scale: 1 });
              gsap.to(card, {
                rotate: () => target().rotate,
                x: () => target().x,
                y: () => target().y,
                ease: "power1.in",
                scrollTrigger: {
                  trigger: row,
                  scrub: true,
                  start: "top 78%",
                  end: () => `top-=${getStickyTop(row)} top`,
                  invalidateOnRefresh: true,
                },
              });

              ScrollTrigger.create({
                trigger: row,
                start: () => `top-=${getStickyTop(row)} top`,
                invalidateOnRefresh: true,
                onEnter: () => {
                  const em = parseFloat(getComputedStyle(row).fontSize) || 16;
                  const w = card.offsetWidth || 1;
                  const h = card.offsetHeight || 1;
                  gsap
                    .timeline()
                    .to(card, {
                      scaleX: (w + em * 1.15) / w,
                      scaleY: (h - em * 0.4) / h,
                      duration: 0.1,
                      ease: "power1.out",
                    })
                    .to(card, {
                      scaleX: 1,
                      scaleY: 1,
                      duration: 0.95,
                      ease: "elastic.out(1, 0.32)",
                    });
                },
              });
            });
          });

          const onRefresh = () => {
            staticUpdates.forEach((fn) => fn());
          };

          if (staticUpdates.length > 0) {
            ScrollTrigger.addEventListener("refresh", onRefresh);
          }

          ScrollTrigger.refresh();

          return () => {
            if (staticUpdates.length > 0) {
              ScrollTrigger.removeEventListener("refresh", onRefresh);
            }
          };
        }
      );

      return () => mm.revert();
    },
    { scope: ref, dependencies: [total, layoutMode] }
  );

  if (total === 0) return null;

  const hasHeader = Boolean(tag || title || description || primaryButton || secondaryButton);

  return (
    <section
      ref={ref}
      aria-label={ariaLabel ?? title ?? "Steps"}
      className={cn("relative w-full overflow-x-clip px-6 py-20", className)}
    >
      {hasHeader && (
        <div className="mx-auto mb-12 md:mb-16 flex w-full max-w-6xl flex-col items-center gap-2 text-center">
          {tag && (
            <AppearOnScroll variant="fade">
              <div className="px-3 py-1 mb-1 text-sm card rounded w-fit">
                <p>{tag}</p>
              </div>
            </AppearOnScroll>
          )}

          {title && (
            <WordByWordReveal
              text={title}
              variant={textAnimation}
              tag="h2"
              className="md:max-w-8/10 text-3xl md:text-5xl 2xl:text-6xl leading-[1.15] font-semibold text-center text-balance"
            />
          )}

          {description && (
            <WordByWordReveal
              text={description}
              variant={textAnimation}
              tag="p"
              className="md:max-w-7/10 text-base md:text-lg 2xl:text-xl leading-snug text-center text-balance text-foreground/75"
            />
          )}

          {(primaryButton || secondaryButton) && (
            <AppearOnScroll variant="slide-up" delay={0.15}>
              <div className="flex flex-wrap justify-center gap-3 mt-2 md:mt-3">
                {primaryButton && (
                  <a
                    href={primaryButton.href}
                    className="flex items-center justify-center h-10 px-6 text-sm rounded-lg cursor-pointer btn-primary bg-primary text-primary-foreground"
                  >
                    {primaryButton.text}
                  </a>
                )}
                {secondaryButton && (
                  <a
                    href={secondaryButton.href}
                    className="flex items-center justify-center h-10 px-6 text-sm rounded-lg cursor-pointer btn-secondary bg-secondary text-secondary-foreground"
                  >
                    {secondaryButton.text}
                  </a>
                )}
              </div>
            </AppearOnScroll>
          )}
        </div>
      )}

      <div className="mx-auto flex w-full max-w-6xl flex-col items-center">
        {groups.map((groupItems, groupIndex) => {
          const isLastGroup = groupIndex === groups.length - 1;
          const widthClass = getCardWidthClass(groupItems.length, layoutMode);

          return (
            <div
              key={`intro-group-${groupItems[0].globalIndex}-${groupItems.length}`}
              data-intro-group
              className={cn(
                "flex w-full flex-col items-center gap-[3.75rem] md:gap-[5rem]",
                !isLastGroup && "mb-[6svh] md:mb-[8svh]"
              )}
            >
              {groupItems.map(({ item, globalIndex }) => {
                const stepNumber = item.number ?? String(globalIndex + 1).padStart(2, "0");
                const tone = item.tone ?? CYCLE[globalIndex % CYCLE.length];

                return (
                  <div
                    key={`${item.title}-${stepNumber}`}
                    data-intro-item
                    data-global-index={globalIndex}
                    className={cn(
                      "group sticky hover:z-30 focus-within:z-30 w-full",
                      hasMedia
                        ? "top-[clamp(5.25rem,calc(50svh-12.25rem),13rem)]"
                        : "top-[clamp(5.25rem,calc(50svh-10.25rem),14rem)]",
                      widthClass
                    )}
                  >
                    <article
                      className={cn(
                        "flex w-full flex-col justify-between overflow-hidden rounded-[var(--radius)] border shadow-[0_12px_32px_-12px_rgb(0_0_0/0.14)] will-change-transform transition-[border-color,box-shadow] duration-300 group-hover:border-accent/70 group-hover:shadow-[0_22px_48px_-14px_rgb(0_0_0/0.24)]",
                        hasMedia
                          ? "min-h-[21rem] md:min-h-[22.5rem] p-4 md:p-5 gap-3"
                          : "min-h-[18.5rem] md:min-h-[20rem] p-5 md:p-6 gap-4",
                        TONES[tone]
                      )}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <p className="font-serif text-4xl md:text-[2.625rem] leading-none tracking-[-0.02em]">
                          {stepNumber}
                        </p>
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-8 rounded-full bg-current/35"
                        />
                      </div>

                      {item.imageSrc && (
                        <div className="relative w-full aspect-[16/10] shrink-0 overflow-hidden rounded-[calc(var(--radius)-4px)] bg-foreground/8">
                          <Media
                            src={item.imageSrc}
                            alt={item.imageAlt ?? item.title}
                            loading="lazy"
                            decoding="async"
                            draggable={false}
                            className="absolute inset-0 h-full w-full object-cover"
                          />
                        </div>
                      )}

                      <div className="mt-auto flex flex-col justify-end gap-1.5">
                        <h3
                          className={cn(
                            "text-balance font-serif leading-[1.14] [overflow-wrap:anywhere]",
                            hasMedia ? "text-lg md:text-xl" : "text-xl md:text-2xl"
                          )}
                        >
                          {item.title}
                        </h3>
                        {item.description && (
                          <p
                            className={cn(
                              "leading-snug opacity-80",
                              hasMedia ? "text-xs md:text-[0.8125rem]" : "text-sm md:text-[0.9375rem]"
                            )}
                          >
                            {item.description}
                          </p>
                        )}
                      </div>
                    </article>
                  </div>
                );
              })}

              <div
                aria-hidden="true"
                className={cn(
                  "w-full",
                  isLastGroup ? "h-[22svh] md:h-[26svh]" : "h-[16svh] md:h-[20svh]"
                )}
              />
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default StackingCardsIntro;
