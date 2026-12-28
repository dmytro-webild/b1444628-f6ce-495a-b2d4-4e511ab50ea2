import { motion, useReducedMotion } from "motion/react";
import AppearOnScroll from "@/components/animation/AppearOnScroll";
import WordByWordReveal from "@/components/animation/WordByWordReveal";
import { CEFABEX_PROJECTS } from "@/data/cefabex";

type ProjectsMarqueeListProps = {
  tag?: string;
  title?: string;
  description?: string;
  showMarquee?: boolean;
  className?: string;
};

export default function ProjectsMarqueeList({
  tag = "Project Index",
  title = "All Eight Builds & Concepts",
  description = "A concise look at the websites, digital platforms, smart solutions, and IoT prototypes built by Cefabex Innovations.",
  showMarquee = true,
  className = "",
}: ProjectsMarqueeListProps) {
  const reduceMotion = useReducedMotion();

  const marqueeItems = [
    ...CEFABEX_PROJECTS.map((project) => ({ ...project, trackKey: `a-${project.number}` })),
    ...CEFABEX_PROJECTS.map((project) => ({ ...project, trackKey: `b-${project.number}` })),
  ];

  return (
    <div className={`w-full overflow-x-clip py-16 md:py-20 ${className}`}>
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-6 text-center items-center mb-10">
        {tag && (
          <AppearOnScroll variant="fade">
            <div className="px-3 py-1 mb-1 text-sm card rounded w-fit">
              <p>{tag}</p>
            </div>
          </AppearOnScroll>
        )}
        <WordByWordReveal
          text={title}
          variant="slide-up"
          tag="h2"
          className="md:max-w-8/10 text-3xl md:text-5xl leading-[1.15] font-semibold text-center text-balance"
        />
        <WordByWordReveal
          text={description}
          variant="slide-up"
          tag="p"
          className="md:max-w-7/10 text-base md:text-lg leading-snug text-center text-balance text-foreground/75"
        />
      </div>

      {showMarquee && (
        <div
          aria-hidden="true"
          className="relative mb-10 overflow-hidden border-y border-foreground/10 bg-secondary/50 py-3.5"
        >
          <motion.div
            className="flex w-max items-center gap-6 px-3"
            animate={reduceMotion ? undefined : { x: ["0%", "-50%"] }}
            transition={
              reduceMotion
                ? undefined
                : { duration: 28, repeat: Infinity, ease: "linear" }
            }
          >
            {marqueeItems.map((item) => (
              <div
                key={item.trackKey}
                className="flex items-center gap-6 whitespace-nowrap"
              >
                <span className="font-serif text-lg md:text-xl text-foreground">
                  {item.name}
                </span>
                <span className="size-1.5 rounded-full bg-accent" />
              </div>
            ))}
          </motion.div>
        </div>
      )}

      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {CEFABEX_PROJECTS.map((project, index) => (
            <AppearOnScroll key={project.name} variant="slide-up" delay={Math.min(index * 0.05, 0.3)} className="h-full">
              <article className="group flex h-full flex-col gap-3 rounded-[var(--radius)] border border-foreground/10 bg-card p-5 text-card-foreground shadow-[0_1px_3px_0_rgb(0_0_0/0.04)] transition-colors duration-300 hover:border-accent/60">
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded bg-secondary px-2 py-0.5 font-mono text-xs text-foreground/80">
                    {project.number}
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-foreground/55 truncate">
                    {project.category}
                  </span>
                </div>
                <h3 className="font-serif text-xl md:text-2xl leading-tight text-foreground">
                  {project.name}
                </h3>
                <p className="text-sm leading-snug text-foreground/75">
                  {project.description}
                </p>
              </article>
            </AppearOnScroll>
          ))}
        </div>
      </div>
    </div>
  );
}
