import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import {
  ArrowUpRight,
  Cpu,
  FileText,
  Globe,
  GraduationCap,
  Instagram,
  Mail,
  MapPin,
  Megaphone,
  Phone,
  Smartphone,
  type LucideIcon,
} from "lucide-react";
import AppearOnScroll from "@/components/animation/AppearOnScroll";
import WordByWordReveal from "@/components/animation/WordByWordReveal";
import TextColorFillOnScroll from "@/components/animation/TextColorFillOnScroll";
import PointerTilt from "@/components/kit/PointerTilt";
import { usePointer } from "@/components/kit/usePointer";
import Media from "@/components/kit/Media";
import StackingCardsIntro from "@/components/showcase/StackingCardsIntro";
import ProjectsMarqueeList from "@/components/sections/projects/ProjectsMarqueeList";
import ContactStrip from "@/components/sections/contact/ContactStrip";
import { CEFABEX_INFO, CEFABEX_MEDIA } from "@/data/cefabex";

type ServiceCategory = "All" | "Build" | "Reach" | "Grow";

type ServiceEntry = {
  number: string;
  title: string;
  category: Exclude<ServiceCategory, "All">;
  description: string;
  tags: string[];
  imageSrc: string;
  imageAlt: string;
  imageFit: "cover" | "contain";
  imageBgClass?: string;
  imageClassName?: string;
  trimBottom?: boolean;
  icon: LucideIcon;
};

const CATEGORIES: ServiceCategory[] = ["All", "Build", "Reach", "Grow"];

const SERVICES: ServiceEntry[] = [
  {
    number: "01",
    title: "Website Development",
    category: "Build",
    description:
      "Responsive websites crafted for clarity on mobile and desktop—from business sites to wedding, ecommerce, and fashion websites.",
    tags: ["Business Sites", "Wedding & Fashion", "Ecommerce"],
    imageSrc: CEFABEX_MEDIA.logo.src,
    imageAlt: CEFABEX_MEDIA.logo.alt,
    imageFit: "contain",
    imageBgClass: "bg-white",
    trimBottom: true,
    icon: Globe,
  },
  {
    number: "02",
    title: "App Development",
    category: "Build",
    description:
      "Custom mobile and web applications focused on clean interfaces, clear user flows, and dependable everyday usability.",
    tags: ["Mobile Apps", "Web Platforms", "Custom Flows"],
    imageSrc: CEFABEX_MEDIA.team.src,
    imageAlt: CEFABEX_MEDIA.team.alt,
    imageFit: "cover",
    imageClassName: "object-top",
    icon: Smartphone,
  },
  {
    number: "03",
    title: "IoT & AI Solutions",
    category: "Build",
    description:
      "Connected hardware prototypes and practical AI-assisted ideas, including hands-on builds like IoT Rover and Smart Stick.",
    tags: ["IoT Prototypes", "Sensors & Control", "AI Concepts"],
    imageSrc: CEFABEX_MEDIA.rover.src,
    imageAlt: CEFABEX_MEDIA.rover.alt,
    imageFit: "cover",
    icon: Cpu,
  },
  {
    number: "04",
    title: "Marketing & Branding",
    category: "Reach",
    description:
      "Visual identity, brand communication, and digital promotion designed to help businesses and projects connect clearly with people.",
    tags: ["Brand Identity", "Promotion", "Visual Direction"],
    imageSrc: CEFABEX_MEDIA.founder.src,
    imageAlt: CEFABEX_MEDIA.founder.alt,
    imageFit: "contain",
    imageBgClass: "bg-white",
    icon: Megaphone,
  },
  {
    number: "05",
    title: "IEEE Project Support",
    category: "Grow",
    description:
      "Idea refinement, hardware and software implementation guidance, and structured technical documentation for student projects.",
    tags: ["Project Guidance", "Prototype Support", "Documentation"],
    imageSrc: CEFABEX_MEDIA.ideation.src,
    imageAlt: CEFABEX_MEDIA.ideation.alt,
    imageFit: "contain",
    imageBgClass: "bg-white",
    icon: GraduationCap,
  },
  {
    number: "06",
    title: "ATS Resume Building",
    category: "Grow",
    description:
      "Clean, structured, ATS-friendly resumes tailored to present your education, skills, and project experience clearly.",
    tags: ["ATS-Friendly", "Clean Layout", "Career Ready"],
    imageSrc: CEFABEX_MEDIA.logo.src,
    imageAlt: CEFABEX_MEDIA.logo.alt,
    imageFit: "contain",
    imageBgClass: "bg-white",
    trimBottom: true,
    icon: FileText,
  },
];

const DELIVERY_STEPS = [
  {
    number: "01",
    title: "Understand the Idea",
    description:
      "We listen to your goals, audience, and requirements—whether it is a website, app, IoT build, brand, IEEE project, or resume.",
    tone: "card" as const,
  },
  {
    number: "02",
    title: "Plan the Structure",
    description:
      "We outline the layout, features, materials, and steps clearly so everyone stays aligned before building starts.",
    tone: "secondary" as const,
  },
  {
    number: "03",
    title: "Build & Refine",
    description:
      "Our team designs, builds, tests, and refines the deliverable with careful attention to clarity and mobile usability.",
    tone: "deep" as const,
  },
  {
    number: "04",
    title: "Deliver & Support",
    description:
      "We hand over your finished work cleanly and stay reachable by phone, email, or Instagram for next steps.",
    tone: "accent" as const,
  },
];

function ServiceCard({ item, index }: { item: ServiceEntry; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const pointer = usePointer(cardRef);
  const reduceMotion = useReducedMotion();
  const Icon = item.icon;

  return (
    <motion.div
      layout
      initial={reduceMotion ? false : { opacity: 0, y: 28, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.96 }}
      transition={{
        duration: reduceMotion ? 0 : 0.45,
        delay: reduceMotion ? 0 : Math.min(index * 0.05, 0.3),
        ease: [0.22, 1, 0.36, 1],
      }}
      className="h-full"
    >
      <div ref={cardRef} className="h-full">
        <PointerTilt pointer={pointer} depth={0.4} className="h-full">
          <article className="group flex h-full flex-col gap-4 rounded-[var(--radius)] border border-foreground/8 bg-card p-4 text-card-foreground shadow-[0_1px_3px_0_rgb(0_0_0/0.04)] transition-colors duration-300 hover:border-accent/60">
            <div
              className={`relative aspect-[4/3] w-full overflow-hidden rounded-[calc(var(--radius)-4px)] ${
                item.imageBgClass ?? "bg-secondary"
              }`}
            >
              <Media
                src={item.imageSrc}
                alt={item.imageAlt}
                loading="lazy"
                decoding="async"
                style={item.trimBottom ? { clipPath: "inset(0 0 4.5% 0)" } : undefined}
                className={`h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.04] ${
                  item.imageFit === "contain" ? "object-contain p-4" : "object-cover"
                } ${item.imageClassName ?? ""}`}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent"
              />
              <div className="pointer-events-none absolute left-3 top-3 flex items-center gap-2">
                <span className="rounded bg-background/95 px-2.5 py-1 font-mono text-xs text-foreground shadow-sm">
                  {item.number}
                </span>
                <span className="flex size-7 items-center justify-center rounded bg-foreground/85 text-background shadow-sm">
                  <Icon className="size-3.5" strokeWidth={1.6} />
                </span>
              </div>
            </div>

            <div className="flex flex-1 flex-col gap-2.5 px-1 pb-1">
              <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-foreground/55">
                {item.category}
              </p>
              <h3 className="font-serif text-xl md:text-2xl leading-tight text-balance">
                {item.title}
              </h3>
              <p className="text-sm leading-snug text-foreground/75">
                {item.description}
              </p>

              <div className="mt-auto flex flex-wrap gap-1.5 pt-3">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-foreground/15 px-2.5 py-1 font-mono text-[11px] text-foreground/70"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-3 border-t border-foreground/10 pt-3">
                <a
                  href="/#contact"
                  className="inline-flex items-center gap-1.5 text-sm text-foreground transition-colors hover:text-accent"
                >
                  <span>Enquire about this service</span>
                  <ArrowUpRight
                    className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={1.6}
                  />
                </a>
              </div>
            </div>
          </article>
        </PointerTilt>
      </div>
    </motion.div>
  );
}

export default function OurServicesPage() {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>("All");
  const heroRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroBgScale = useTransform(heroProgress, [0, 1], [1, 1.1]);
  const heroBgY = useTransform(heroProgress, [0, 1], ["0%", "14%"]);
  const heroContentY = useTransform(heroProgress, [0, 1], [0, -48]);
  const heroOpacity = useTransform(heroProgress, [0, 0.85], [1, 0.15]);

  const { scrollYProgress: ctaProgress } = useScroll({
    target: ctaRef,
    offset: ["start end", "center center"],
  });
  const ctaScale = useTransform(ctaProgress, [0, 1], [0.94, 1]);

  const filteredServices =
    activeCategory === "All"
      ? SERVICES
      : SERVICES.filter((service) => service.category === activeCategory);

  return (
    <>
      <div
        id="services-hero"
        data-webild-section="ServicesHero"
        data-section="services-hero"
        ref={heroRef}
        className="relative overflow-hidden bg-foreground"
      >
        <section
          aria-label="Our services hero"
          className="relative flex min-h-[82svh] w-full flex-col justify-between pt-32 md:pt-36 pb-12"
        >
          <motion.div
            aria-hidden="true"
            style={reduceMotion ? undefined : { scale: heroBgScale, y: heroBgY }}
            className="absolute inset-0 will-change-transform"
          >
            <div className="relative h-full w-full bg-foreground">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -right-24 size-[32rem] md:size-[44rem] rounded-full bg-accent/22 blur-3xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-24 -left-24 size-[24rem] md:size-[36rem] rounded-full bg-accent/14 blur-3xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-[0.07] bg-[radial-gradient(circle,var(--background)_1px,transparent_1.5px)] [background-size:26px_26px]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute right-[4%] top-1/2 -translate-y-1/2 hidden lg:flex size-[24rem] items-center justify-center rounded-full border border-white/10 bg-white/[0.06] p-8"
              >
                <div className="flex h-full w-full items-center justify-center rounded-full bg-white/95 p-6 shadow-inner">
                  <Media
                    src={CEFABEX_MEDIA.logo.src}
                    alt=""
                    style={{ clipPath: "inset(0 0 4.5% 0)" }}
                    className="h-full w-full object-contain"
                  />
                </div>
              </div>
            </div>
            <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-black/25" />
          </motion.div>

          <motion.div
            style={reduceMotion ? undefined : { y: heroContentY, opacity: heroOpacity }}
            className="relative z-10 mx-auto my-auto w-full max-w-6xl px-6 will-change-transform"
          >
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="flex max-w-3xl flex-col gap-3"
            >
              <div className="flex flex-wrap items-center gap-2.5 mb-1">
                <div className="inline-flex items-center gap-2.5 w-fit rounded card px-3 py-1.5 text-sm text-foreground">
                  <Media
                    src={CEFABEX_MEDIA.logo.src}
                    alt={CEFABEX_MEDIA.logo.alt}
                    style={{ clipPath: "inset(0 0 4.5% 0)" }}
                    className="h-5 w-7 object-contain shrink-0"
                  />
                  <span>Our Services</span>
                </div>
                <span className="rounded border border-white/25 bg-white/10 px-2.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-white/90 backdrop-blur-sm">
                  {CEFABEX_INFO.tagline}
                </span>
              </div>

              <WordByWordReveal
                text={CEFABEX_INFO.heroHeadline}
                variant="slide-up"
                tag="h1"
                immediate
                className="text-4xl sm:text-5xl md:text-6xl 2xl:text-7xl leading-[1.12] font-semibold text-white text-balance"
              />

              <WordByWordReveal
                text="Website Development, App Development, IoT & AI Solutions, Marketing & Branding, IEEE Project Support, and ATS Resume Building from Kanyakumari."
                variant="slide-up"
                tag="p"
                immediate
                className="max-w-2xl text-base md:text-lg 2xl:text-xl leading-snug text-white/85 text-balance"
              />

              <div className="mt-3 flex flex-wrap gap-3">
                <a
                  href="#services-catalog"
                  className="flex h-10 cursor-pointer items-center justify-center rounded-lg bg-background px-6 text-sm text-foreground transition-opacity hover:opacity-90"
                >
                  Explore All Services
                </a>
                <a
                  href="/#contact"
                  className="flex h-10 cursor-pointer items-center justify-center rounded-lg border border-white/25 bg-white/10 px-6 text-sm text-white backdrop-blur-sm transition-colors hover:bg-white/20"
                >
                  Start a Project
                </a>
              </div>
            </motion.div>
          </motion.div>

          {!reduceMotion && (
            <div
              aria-hidden="true"
              className="relative z-10 mx-auto mt-8 flex flex-col items-center gap-2 text-white/75 pointer-events-none"
            >
              <span className="font-mono text-[11px] uppercase tracking-[0.2em]">Scroll</span>
              <div className="relative h-8 w-px overflow-hidden bg-white/25">
                <motion.span
                  className="absolute inset-x-0 top-0 h-1/2 bg-accent"
                  animate={{ y: ["-100%", "200%"] }}
                  transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
                />
              </div>
            </div>
          )}
        </section>
      </div>

      <div
        id="services-overview"
        data-webild-section="ServicesOverview"
        data-section="services-overview"
        className="py-20"
      >
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-6">
          <div className="flex flex-col items-center gap-3 text-center">
            <AppearOnScroll variant="fade">
              <div className="mb-1 w-fit rounded card px-3 py-1 text-sm">
                <p>{CEFABEX_INFO.tagline}</p>
              </div>
            </AppearOnScroll>

            <TextColorFillOnScroll
              text="Focused digital builds, smart prototypes, branding, and student career support."
              tag="h2"
              className="mx-auto md:max-w-9/10 text-3xl md:text-5xl 2xl:text-6xl leading-[1.15] font-semibold text-center text-balance"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {[
              {
                label: "01",
                title: "Build",
                detail: "Website Development, App Development, and IoT & AI Solutions.",
              },
              {
                label: "02",
                title: "Reach",
                detail: "Marketing & Branding crafted to present your ideas clearly.",
              },
              {
                label: "03",
                title: "Grow",
                detail: "IEEE Project Support and ATS Resume Building for academic and career progress.",
              },
            ].map((pillar, index) => (
              <AppearOnScroll key={pillar.title} variant="slide-up" delay={index * 0.08}>
                <div className="flex h-full flex-col gap-2 rounded-[var(--radius)] border border-foreground/8 bg-secondary/70 p-6">
                  <span className="font-mono text-xs text-accent">{pillar.label}</span>
                  <h3 className="font-serif text-xl md:text-2xl leading-tight">{pillar.title}</h3>
                  <p className="text-sm leading-snug text-foreground/75">{pillar.detail}</p>
                </div>
              </AppearOnScroll>
            ))}
          </div>
        </div>
      </div>

      <div
        id="services-catalog"
        data-webild-section="ServicesCatalog"
        data-section="services-catalog"
        className="py-20"
      >
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 md:gap-10 px-6">
          <div className="flex flex-col items-center gap-3 text-center">
            <AppearOnScroll variant="fade">
              <div className="mb-1 w-fit rounded card px-3 py-1 text-sm">
                <p>Six Core Services</p>
              </div>
            </AppearOnScroll>

            <WordByWordReveal
              text="Explore Our Services"
              variant="slide-up"
              tag="h2"
              className="md:max-w-8/10 text-3xl md:text-5xl 2xl:text-6xl leading-[1.15] font-semibold text-center text-balance"
            />

            <WordByWordReveal
              text="Filter by Build, Reach, or Grow—or browse all six services offered by Cefabex Innovations."
              variant="slide-up"
              tag="p"
              className="md:max-w-7/10 text-base md:text-lg 2xl:text-xl leading-snug text-center text-balance text-foreground/75"
            />

            <div
              role="tablist"
              aria-label="Filter services by category"
              className="mt-3 flex flex-wrap justify-center gap-2 rounded-full border border-foreground/10 bg-card/80 p-1.5 backdrop-blur-sm"
            >
              {CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(category)}
                    className={`relative cursor-pointer rounded-full px-4 py-2 text-sm transition-colors ${
                      isActive ? "text-primary-foreground" : "text-foreground/70 hover:text-foreground"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="service-category-pill"
                        transition={
                          reduceMotion
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 360, damping: 30 }
                        }
                        className="absolute inset-0 rounded-full bg-primary"
                      />
                    )}
                    <span className="relative z-10">{category}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <motion.div layout className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {filteredServices.map((service, index) => (
                <ServiceCard key={service.title} item={service} index={index} />
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>

      <div
        id="services-projects"
        data-webild-section="ServicesProjects"
        data-section="services-projects"
      >
        <ProjectsMarqueeList
          tag="Project Showcase"
          title="Our Eight Projects"
          description="Websites, digital solutions, and IoT hardware prototypes developed by Cefabex Innovations."
        />
      </div>

      <div
        id="services-process"
        data-webild-section="StackingCardsIntro"
        data-section="services-process"
      >
        <StackingCardsIntro
          tag="How We Work"
          title="A Clear Four-Step Flow"
          description="Simple, transparent collaboration from the first message to final delivery."
          ariaLabel="Service delivery process"
          items={DELIVERY_STEPS}
          textAnimation="slide-up"
        />
      </div>

      <div
        id="services-contact-strip"
        data-webild-section="ContactStrip"
        data-section="services-contact-strip"
      >
        <ContactStrip />
      </div>

      <div
        id="services-cta"
        data-webild-section="ServicesCta"
        data-section="services-cta"
        ref={ctaRef}
        className="px-6 py-16 md:py-20"
      >
        <motion.div
          style={reduceMotion ? undefined : { scale: ctaScale }}
          className="relative mx-auto w-full max-w-6xl overflow-hidden rounded-[var(--radius)] bg-foreground px-6 py-12 sm:px-8 md:px-14 md:py-20 text-background will-change-transform"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-accent/25 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-24 size-72 rounded-full bg-accent/15 blur-3xl"
          />

          <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
            <div className="flex max-w-2xl flex-col gap-3">
              <div className="inline-flex items-center gap-2.5 w-fit rounded-lg bg-white/10 px-3 py-1.5 backdrop-blur-sm">
                <Media
                  src={CEFABEX_MEDIA.logo.src}
                  alt={CEFABEX_MEDIA.logo.alt}
                  style={{ clipPath: "inset(0 0 4.5% 0)" }}
                  className="h-5 w-7 rounded bg-white p-0.5 object-contain shrink-0"
                />
                <p className="font-mono text-xs uppercase tracking-[0.1em] text-accent">
                  {CEFABEX_INFO.tagline}
                </p>
              </div>
              <WordByWordReveal
                text="Have an idea worth building?"
                variant="slide-up"
                tag="h2"
                className="text-3xl md:text-5xl leading-[1.12] font-semibold text-background text-balance"
              />
              <p className="text-base md:text-lg leading-snug text-background/75 text-balance">
                Contact {CEFABEX_INFO.name} in {CEFABEX_INFO.location} for websites, apps, IoT &amp; AI
                solutions, branding, IEEE project support, or ATS resume building.
              </p>

              <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-background/85">
                <a
                  href={CEFABEX_INFO.phoneHref}
                  className="inline-flex items-center gap-1.5 hover:text-accent transition-colors"
                >
                  <Phone className="size-3.5" strokeWidth={1.7} />
                  <span>{CEFABEX_INFO.phoneDisplay}</span>
                </a>
                <a
                  href={CEFABEX_INFO.emailHref}
                  className="inline-flex items-center gap-1.5 hover:text-accent transition-colors break-all sm:break-normal"
                >
                  <Mail className="size-3.5 shrink-0" strokeWidth={1.7} />
                  <span>{CEFABEX_INFO.email}</span>
                </a>
                <a
                  href={CEFABEX_INFO.instagramHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-accent transition-colors"
                >
                  <Instagram className="size-3.5" strokeWidth={1.7} />
                  <span>{CEFABEX_INFO.instagramHandle}</span>
                </a>
                <span className="inline-flex items-center gap-1.5 text-background/70">
                  <MapPin className="size-3.5" strokeWidth={1.7} />
                  <span>{CEFABEX_INFO.location}</span>
                </span>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href="/#contact"
                className="flex h-11 cursor-pointer items-center justify-center rounded-lg bg-background px-6 text-sm text-foreground transition-opacity hover:opacity-90"
              >
                Send an Enquiry
              </a>
              <a
                href="/"
                className="flex h-11 cursor-pointer items-center justify-center rounded-lg border border-background/25 px-6 text-sm text-background transition-colors hover:bg-background/10"
              >
                Back to Home
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </>
  );
}
