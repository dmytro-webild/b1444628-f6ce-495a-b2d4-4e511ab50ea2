import { useState, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import PageHeroWebGL from "@/components/effects/PageHeroWebGL";
import LiquidGlassCarousel from "@/components/library/osmo/sliders/LiquidGlassCarousel";
import ExpandingQuoteCards from "@/components/showcase/ExpandingQuoteCards";
import AppearOnScroll from "@/components/animation/AppearOnScroll";
import WordByWordReveal from "@/components/animation/WordByWordReveal";
import PointerTilt from "@/components/kit/PointerTilt";
import { usePointer } from "@/components/kit/usePointer";
import {
  CEFABEX_ACHIEVEMENTS,
  CEFABEX_INFO,
  CEFABEX_MEDIA,
  CEFABEX_PROJECTS,
  type CefabexProject,
} from "@/data/cefabex";

const FILTER_OPTIONS = ["All", "Web Development", "Digital & Smart", "IoT & Hardware"] as const;
type ProjectFilter = (typeof FILTER_OPTIONS)[number];

const PORTFOLIO_CAROUSEL_ITEMS = [
  {
    image: CEFABEX_MEDIA.rover.src,
    alt: CEFABEX_MEDIA.rover.alt,
    title: CEFABEX_ACHIEVEMENTS[1].title,
    subtitle: CEFABEX_ACHIEVEMENTS[1].subtitle,
    href: "/galleries#achievements",
  },
  {
    image: CEFABEX_MEDIA.ideation.src,
    alt: CEFABEX_MEDIA.ideation.alt,
    title: CEFABEX_ACHIEVEMENTS[0].title,
    subtitle: CEFABEX_ACHIEVEMENTS[0].badge,
    href: "/galleries#achievements",
  },
  {
    image: CEFABEX_MEDIA.team.src,
    alt: CEFABEX_MEDIA.team.alt,
    title: CEFABEX_ACHIEVEMENTS[2].title,
    subtitle: CEFABEX_ACHIEVEMENTS[2].subtitle,
    href: "/about#team",
  },
  {
    image: CEFABEX_MEDIA.founder.src,
    alt: CEFABEX_MEDIA.founder.alt,
    title: CEFABEX_INFO.founderName,
    subtitle: `${CEFABEX_INFO.founderRole} · ${CEFABEX_INFO.name}`,
    href: "/about#founder",
  },
  {
    image: CEFABEX_MEDIA.logo.src,
    alt: CEFABEX_MEDIA.logo.alt,
    title: CEFABEX_INFO.name,
    subtitle: CEFABEX_INFO.tagline,
    href: "/galleries#achievements",
    trimBottom: true,
  },
];

const FOCUS_ITEMS = [
  {
    tag: "Businesses & Brands",
    title:
      "Websites, ecommerce storefronts, fashion showcases, and branding built to give local and growing ventures a clear online presence.",
    description: "Build & Reach",
  },
  {
    tag: "Students & Innovators",
    title:
      "IEEE project support, working prototypes, and ATS-friendly resumes tailored for academic milestones and career steps.",
    description: "Learn & Grow",
  },
  {
    tag: "Events & Celebrations",
    title:
      "Thoughtfully crafted wedding websites that bring schedules, venues, and event details into one mobile-friendly link.",
    description: "Digital Invitations",
  },
  {
    tag: "Smart & Everyday Tech",
    title:
      "Hands-on IoT and digital concepts including Queue-Free, Registered Trees, IoT Rover, and Smart Stick.",
    description: "Applied Ideas",
  },
];

function matchFilter(project: CefabexProject, filter: ProjectFilter): boolean {
  if (filter === "All") return true;
  if (filter === "Web Development") return project.category === "Web Development";
  if (filter === "IoT & Hardware") return project.category.startsWith("IoT");
  return project.category !== "Web Development" && !project.category.startsWith("IoT");
}

function ProjectCard({ project, index }: { project: CefabexProject; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const pointer = usePointer(ref);
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      layout
      initial={reduceMotion ? false : { opacity: 0, y: 24, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 14, scale: 0.96 }}
      transition={{
        duration: reduceMotion ? 0 : 0.42,
        delay: reduceMotion ? 0 : Math.min(index * 0.04, 0.25),
        ease: [0.22, 1, 0.36, 1],
      }}
      className="h-full"
    >
      <div ref={ref} className="h-full">
        <PointerTilt pointer={pointer} depth={0.4} className="h-full">
          <article className="group flex h-full flex-col gap-3 rounded-[var(--radius)] border border-foreground/10 bg-card p-5 text-card-foreground shadow-[0_1px_3px_0_rgb(0_0_0/0.04)] transition-colors duration-300 hover:border-accent/70">
            <div className="flex items-center justify-between gap-2">
              <span className="rounded bg-secondary px-2 py-0.5 font-mono text-xs text-foreground/80 group-hover:bg-accent group-hover:text-accent-foreground transition-colors">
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
        </PointerTilt>
      </div>
    </motion.div>
  );
}

export default function ProjectsPage() {
  const [filter, setFilter] = useState<ProjectFilter>("All");
  const reduceMotion = useReducedMotion();

  const visibleProjects = CEFABEX_PROJECTS.filter((project) => matchFilter(project, filter));

  const marqueeItems = [
    ...CEFABEX_PROJECTS.map((project) => ({ ...project, trackKey: `a-${project.number}` })),
    ...CEFABEX_PROJECTS.map((project) => ({ ...project, trackKey: `b-${project.number}` })),
  ];

  return (
    <>
      <div
        id="projects-hero"
        data-webild-section="ProjectsHero"
        data-section="projects-hero"
      >
        <PageHeroWebGL
          variant="caustics"
          badge="Projects & Builds"
          title="Websites, digital concepts, and connected IoT prototypes."
          description="Eight practical builds delivered by Cefabex Innovations—spanning web development, smart utility concepts, and hardware showcases."
          metaChips={["8 Projects", "Web & Mobile", "IoT Prototypes"]}
          primaryButton={{
            text: "Start a Project",
            href: "/contact",
          }}
          secondaryButton={{
            text: "Open Galleries",
            href: "/galleries",
          }}
        />
      </div>

      {/* Continuous kinetic marquee ticker */}
      <div
        aria-hidden="true"
        className="relative overflow-hidden border-y border-foreground/10 bg-secondary/55 py-4"
      >
        <motion.div
          className="flex w-max items-center gap-7 px-3"
          animate={reduceMotion ? undefined : { x: ["0%", "-50%"] }}
          transition={
            reduceMotion
              ? undefined
              : { duration: 26, repeat: Infinity, ease: "linear" }
          }
        >
          {marqueeItems.map((item) => (
            <div key={item.trackKey} className="flex items-center gap-7 whitespace-nowrap">
              <span className="font-serif text-lg md:text-xl text-foreground">{item.name}</span>
              <span className="size-1.5 rounded-full bg-accent" />
            </div>
          ))}
        </motion.div>
      </div>

      <div
        id="projects-list"
        data-webild-section="ProjectsMarqueeList"
        data-section="projects-list"
        className="py-16 md:py-20"
      >
        <div className="mx-auto w-full max-w-6xl px-6">
          <div className="flex flex-col items-center gap-3 text-center mb-10">
            <AppearOnScroll variant="fade">
              <div className="px-3 py-1 mb-1 text-sm card rounded w-fit">
                <p>Project Index</p>
              </div>
            </AppearOnScroll>
            <WordByWordReveal
              text="All Eight Builds & Concepts"
              variant="slide-up"
              tag="h2"
              className="md:max-w-8/10 text-3xl md:text-5xl leading-[1.15] font-semibold text-center text-balance"
            />
            <div
              role="tablist"
              aria-label="Filter projects"
              className="mt-2 flex flex-wrap justify-center gap-2 rounded-full border border-foreground/10 bg-card/85 p-1.5 backdrop-blur-sm"
            >
              {FILTER_OPTIONS.map((option) => {
                const active = filter === option;
                return (
                  <button
                    key={option}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(option)}
                    className={`relative cursor-pointer rounded-full px-4 py-2 text-xs sm:text-sm transition-colors ${
                      active ? "text-primary-foreground" : "text-foreground/70 hover:text-foreground"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="project-filter-pill"
                        transition={
                          reduceMotion
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 360, damping: 30 }
                        }
                        className="absolute inset-0 rounded-full bg-primary"
                      />
                    )}
                    <span className="relative z-10">{option}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <AnimatePresence mode="popLayout">
              {visibleProjects.map((project, index) => (
                <ProjectCard key={project.name} project={project} index={index} />
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>

      <div
        id="projects"
        data-webild-section="LiquidGlassCarousel"
        data-webild-section-id="LiquidGlassCarousel-1"
        data-section="projects"
        className="pt-16 md:pt-20 pb-8 border-y border-foreground/10 bg-background"
      >
        <div className="mx-auto mb-4 flex w-full max-w-6xl flex-col gap-5 px-6 md:flex-row md:items-end md:justify-between md:gap-12">
          <div className="flex flex-col gap-3">
            <AppearOnScroll variant="fade">
              <div className="px-3 py-1 mb-1 text-sm card rounded w-fit">
                <p>Featured Highlights</p>
              </div>
            </AppearOnScroll>
            <WordByWordReveal
              text="Selected Work & Recognition"
              variant="slide-up"
              tag="h2"
              className="max-w-[14em] text-balance text-3xl md:text-5xl 2xl:text-6xl leading-[1.15] font-semibold [overflow-wrap:anywhere]"
            />
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-foreground/55">
              Drag or use arrows to browse
            </span>
            <a
              href="/galleries"
              className="flex items-center justify-center h-10 px-6 text-sm rounded-lg cursor-pointer btn-primary bg-primary text-primary-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
            >
              View Galleries
            </a>
          </div>
        </div>

        <LiquidGlassCarousel
          items={PORTFOLIO_CAROUSEL_ITEMS}
          wheel="horizontal"
        />
      </div>

      <div
        id="industries"
        data-webild-section="ExpandingQuoteCards"
        data-webild-section-id="ExpandingQuoteCards-1"
        data-section="industries"
        className="py-16 md:py-20"
      >
        <div className="flex flex-col items-center gap-2 w-full max-w-6xl px-6 mx-auto mb-8 md:mb-10 text-center">
          <AppearOnScroll variant="fade">
            <div className="px-3 py-1 mb-1 text-sm card rounded w-fit">
              <p>Who We Support</p>
            </div>
          </AppearOnScroll>
          <WordByWordReveal
            text="Practical Support Across Every Stage"
            variant="slide-up"
            tag="h2"
            className="md:max-w-8/10 text-3xl md:text-5xl 2xl:text-6xl leading-[1.15] font-semibold text-center text-balance"
          />
        </div>
        <ExpandingQuoteCards items={FOCUS_ITEMS} initialIndex={0} ariaLabel="Who we support" />
      </div>
    </>
  );
}
