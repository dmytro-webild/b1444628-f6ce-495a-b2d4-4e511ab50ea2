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
  BarChart3,
  Bot,
  Code2,
  Megaphone,
  Palette,
  Server,
  Share2,
  Target,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import AppearOnScroll from "@/components/animation/AppearOnScroll";
import WordByWordReveal from "@/components/animation/WordByWordReveal";
import TextColorFillOnScroll from "@/components/animation/TextColorFillOnScroll";
import ParallaxImage from "@/components/animation/ParallaxImage";
import PointerTilt from "@/components/kit/PointerTilt";
import { usePointer } from "@/components/kit/usePointer";
import Media from "@/components/kit/Media";
import StackingCardsIntro from "@/components/showcase/StackingCardsIntro";

type ServiceCategory = "All" | "Technology & ERP" | "Digital & Growth" | "Creative & AI";

type ServiceEntry = {
  number: string;
  title: string;
  category: Exclude<ServiceCategory, "All">;
  description: string;
  tags: string[];
  imageSrc: string;
  imageAlt: string;
  icon: LucideIcon;
};

const CATEGORIES: ServiceCategory[] = [
  "All",
  "Technology & ERP",
  "Digital & Growth",
  "Creative & AI",
];

const SERVICES: ServiceEntry[] = [
  {
    number: "01",
    title: "IT Solutions & Infrastructure",
    category: "Technology & ERP",
    description:
      "Reliable IT architecture, cloud setup, network security, and ongoing technical support designed to keep everyday operations running smoothly.",
    tags: ["Cloud Setup", "System Security", "IT Support"],
    imageSrc: "photo://modern enterprise server room data center technology",
    imageAlt: "Modern enterprise server room and IT infrastructure",
    icon: Server,
  },
  {
    number: "02",
    title: "Web & App Development",
    category: "Technology & ERP",
    description:
      "Responsive websites, custom web platforms, and mobile applications engineered for speed, intuitive user experience, and long-term scalability.",
    tags: ["Web Platforms", "Mobile Apps", "Custom APIs"],
    imageSrc: "photo://software developer coding modern web and mobile app interface",
    imageAlt: "Developer building modern web and mobile applications",
    icon: Code2,
  },
  {
    number: "03",
    title: "Digital Marketing",
    category: "Digital & Growth",
    description:
      "Full-funnel digital campaigns combining audience research, conversion-focused messaging, and multi-channel execution built for measurable growth.",
    tags: ["Campaign Strategy", "Lead Generation", "Conversion"],
    imageSrc: "photo://digital marketing strategy team reviewing campaign workspace",
    imageAlt: "Digital marketing team planning campaign strategy",
    icon: Megaphone,
  },
  {
    number: "04",
    title: "Social Media Management",
    category: "Digital & Growth",
    description:
      "Consistent content calendars, platform-native storytelling, community engagement, and monthly performance reviews across major social channels.",
    tags: ["Content Calendars", "Community", "Growth Tracking"],
    imageSrc: "photo://social media content creation smartphone desk studio",
    imageAlt: "Creator preparing social media content in a modern studio",
    icon: Share2,
  },
  {
    number: "05",
    title: "Graphic Design & Branding",
    category: "Creative & AI",
    description:
      "Distinctive visual identities, logo systems, typography guidelines, and marketing collateral crafted to make your brand instantly recognizable.",
    tags: ["Visual Identity", "Brand Systems", "Collateral"],
    imageSrc: "photo://graphic designer working on brand identity typography color palette",
    imageAlt: "Graphic designer arranging brand identity and color palette",
    icon: Palette,
  },
  {
    number: "06",
    title: "AI Video Creation & Editing",
    category: "Creative & AI",
    description:
      "Next-generation AI-assisted video production, motion graphics, and crisp editorial post-production tailored for ads, launches, and social feeds.",
    tags: ["AI Production", "Post-Production", "Motion Edits"],
    imageSrc: "photo://video editor working on cinematic timeline dual monitors dark studio",
    imageAlt: "Video editor working on a cinematic editing timeline",
    icon: Bot,
  },
  {
    number: "07",
    title: "Google Ads & Meta Ads",
    category: "Digital & Growth",
    description:
      "Targeted search, display, and social advertising built around clear audience segmentation, creative testing, and disciplined budget optimization.",
    tags: ["Search Ads", "Meta Campaigns", "ROAS Focus"],
    imageSrc: "photo://marketing team analyzing paid advertising campaign dashboard laptop",
    imageAlt: "Team reviewing paid advertising dashboards on a laptop",
    icon: Target,
  },
  {
    number: "08",
    title: "SEO & Analytics",
    category: "Digital & Growth",
    description:
      "Technical search optimization, content authority planning, and transparent analytics dashboards that turn traffic data into clear decisions.",
    tags: ["Technical SEO", "Keyword Strategy", "Live Reporting"],
    imageSrc: "photo://data analytics dashboard charts screen modern office",
    imageAlt: "Analytics dashboard showing charts and performance metrics",
    icon: BarChart3,
  },
  {
    number: "09",
    title: "Automated ERP Solutions",
    category: "Technology & ERP",
    description:
      "Tailored ERP workflows connecting inventory, billing, HR, and operational reporting into one automated platform with real-time visibility.",
    tags: ["Workflow Automation", "Operations", "Custom Modules"],
    imageSrc: "photo://business operations automation software dashboard modern enterprise",
    imageAlt: "Enterprise operations team viewing automated ERP software",
    icon: Workflow,
  },
];

const DELIVERY_STEPS = [
  {
    number: "01",
    title: "Discover & Audit",
    description:
      "We align on business goals, current systems, target audience, and key opportunities before execution begins.",
    tone: "card" as const,
  },
  {
    number: "02",
    title: "Architect & Plan",
    description:
      "We map out technical architecture, creative direction, channel priorities, and clear delivery milestones.",
    tone: "secondary" as const,
  },
  {
    number: "03",
    title: "Build & Launch",
    description:
      "Dedicated specialists design, develop, produce, and deploy every deliverable with rigorous quality checks.",
    tone: "deep" as const,
  },
  {
    number: "04",
    title: "Measure & Scale",
    description:
      "We track analytics, refine campaigns, and automate repetitive processes to sustain measurable momentum.",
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
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[calc(var(--radius)-4px)] bg-secondary">
              <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.04]">
                <ParallaxImage
                  src={item.imageSrc}
                  alt={item.imageAlt}
                  drift={8}
                />
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent"
              />
              <div className="pointer-events-none absolute left-3 top-3 flex items-center gap-2">
                <span className="rounded bg-background/90 px-2.5 py-1 font-mono text-xs text-foreground backdrop-blur-sm">
                  {item.number}
                </span>
                <span className="flex size-7 items-center justify-center rounded bg-foreground/80 text-background backdrop-blur-sm">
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
          className="relative flex min-h-[82svh] w-full flex-col justify-between pt-36 pb-12"
        >
          <motion.div
            aria-hidden="true"
            style={reduceMotion ? undefined : { scale: heroBgScale, y: heroBgY }}
            className="absolute inset-0 will-change-transform"
          >
            <Media
              src="photo://modern technology studio engineers collaborating glass office"
              alt="Cefabex team collaborating in a modern technology studio"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/45 to-black/75" />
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
              <div className="mb-1 w-fit rounded card px-3 py-1 text-sm text-foreground">
                <p>Our Services</p>
              </div>

              <WordByWordReveal
                text="Technology, Creative & Growth Under One Roof."
                variant="slide-up"
                tag="h1"
                immediate
                className="text-4xl md:text-6xl 2xl:text-7xl leading-[1.12] font-semibold text-white text-balance"
              />

              <WordByWordReveal
                text="From IT infrastructure, web and mobile development, and automated ERP systems to digital marketing, branding, AI video production, paid ads, and SEO analytics."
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
                <p>What We Deliver</p>
              </div>
            </AppearOnScroll>

            <TextColorFillOnScroll
              text="Integrated digital systems, high-impact creative, and measurable growth engineered together."
              tag="h2"
              className="mx-auto md:max-w-9/10 text-3xl md:text-5xl 2xl:text-6xl leading-[1.15] font-semibold text-center text-balance"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {[
              {
                label: "01",
                title: "Technology & ERP",
                detail: "IT infrastructure, custom web & mobile software, and automated ERP workflows.",
              },
              {
                label: "02",
                title: "Digital & Growth",
                detail: "Digital marketing, social media, Google & Meta ads, and SEO analytics.",
              },
              {
                label: "03",
                title: "Creative & AI Media",
                detail: "Graphic design, visual branding, and AI-assisted video creation & editing.",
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
                <p>Full Service Suite</p>
              </div>
            </AppearOnScroll>

            <WordByWordReveal
              text="Explore Our Services"
              variant="slide-up"
              tag="h2"
              className="md:max-w-8/10 text-3xl md:text-5xl 2xl:text-6xl leading-[1.15] font-semibold text-center text-balance"
            />

            <WordByWordReveal
              text="Choose a category below or browse all nine capabilities built to support modern businesses."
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
        id="services-process"
        data-webild-section="StackingCardsIntro"
        data-section="services-process"
      >
        <StackingCardsIntro
          tag="How We Work"
          title="A Clear Four-Step Delivery Flow"
          description="Every engagement follows a structured process designed for speed, clarity, and measurable business outcomes."
          ariaLabel="Service delivery process"
          items={DELIVERY_STEPS}
          textAnimation="slide-up"
        />
      </div>

      <div
        id="services-cta"
        data-webild-section="ServicesCta"
        data-section="services-cta"
        ref={ctaRef}
        className="px-6 py-20"
      >
        <motion.div
          style={reduceMotion ? undefined : { scale: ctaScale }}
          className="relative mx-auto w-full max-w-6xl overflow-hidden rounded-[var(--radius)] bg-foreground px-8 py-14 md:px-14 md:py-20 text-background will-change-transform"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-accent/25 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-24 size-72 rounded-full bg-accent/15 blur-3xl"
          />

          <div className="relative z-10 flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
            <div className="flex max-w-2xl flex-col gap-3">
              <p className="font-mono text-xs uppercase tracking-[0.08em] text-accent">
                Let&apos;s Build Together
              </p>
              <WordByWordReveal
                text="Ready to launch or scale your next initiative?"
                variant="slide-up"
                tag="h2"
                className="text-3xl md:text-5xl leading-[1.12] font-semibold text-background text-balance"
              />
              <p className="text-base md:text-lg leading-snug text-background/75 text-balance">
                Share your goals with our team and we will map the right mix of engineering, marketing, creative, and automation services.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href="/#contact"
                className="flex h-11 cursor-pointer items-center justify-center rounded-lg bg-background px-6 text-sm text-foreground transition-opacity hover:opacity-90"
              >
                Start a Collaboration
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
