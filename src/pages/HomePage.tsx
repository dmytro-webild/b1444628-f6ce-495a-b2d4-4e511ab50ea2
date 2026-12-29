import { useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Code2, Instagram, Megaphone, Phone, Rocket } from "lucide-react";
import HeroVideoScroll from "@/components/sections/hero/HeroVideoScroll";
import ContactStrip from "@/components/sections/contact/ContactStrip";
import AppearOnScroll from "@/components/animation/AppearOnScroll";
import WordByWordReveal from "@/components/animation/WordByWordReveal";
import ShaderCanvas from "@/components/effects/ShaderCanvas";
import PointerTilt from "@/components/kit/PointerTilt";
import { usePointer } from "@/components/kit/usePointer";
import Media from "@/components/kit/Media";
import {
  CEFABEX_ACHIEVEMENTS,
  CEFABEX_INFO,
  CEFABEX_MEDIA,
  CEFABEX_PROJECTS,
  CEFABEX_SERVICE_NAMES,
} from "@/data/cefabex";

const HOME_PORTALS = [
  {
    index: "01",
    label: "About",
    subtitle: "Founder & team",
    href: "/about",
  },
  {
    index: "02",
    label: "Services",
    subtitle: "Six core solutions",
    href: "/services",
  },
  {
    index: "03",
    label: "Projects",
    subtitle: "Eight builds & IoT",
    href: "/projects",
  },
  {
    index: "04",
    label: "Galleries",
    subtitle: "Interactive photo trail",
    href: "/galleries",
  },
  {
    index: "05",
    label: "Contact",
    subtitle: "Start a conversation",
    href: "/contact",
  },
];

const PILLARS = [
  {
    number: "01",
    title: "BUILD",
    subtitle: "Websites, Apps & IoT",
    description:
      "Practical digital products and connected hardware prototypes—from wedding and ecommerce websites to IoT rovers and assistive smart sticks.",
    icon: Code2,
  },
  {
    number: "02",
    title: "REACH",
    subtitle: "Marketing & Branding",
    description:
      "Clear visual identity, social positioning, and campaign support that help local ventures and new launches connect with the right audience.",
    icon: Megaphone,
  },
  {
    number: "03",
    title: "GROW",
    subtitle: "IEEE & Career Support",
    description:
      "Guided IEEE project development and ATS-friendly resume building designed to help students and young professionals step forward confidently.",
    icon: Rocket,
  },
] as const;

const CTA_SHADER = `
void main() {
  vec2 uv = gl_FragCoord.xy / max(u_resolution, vec2(1.0));
  vec2 p = uv - 0.5;
  vec2 m = u_mouse - 0.5;
  float t = u_time * 0.3;
  float d = length(p - m * 0.5);
  float glow = exp(-d * 2.4) * 0.42;
  float wave = sin(p.x * 5.0 + t) * cos(p.y * 4.0 - t * 0.8) * 0.08;
  vec3 col = mix(u_color3 * 0.94, u_color2, clamp(glow + wave, 0.0, 0.4));
  col += u_color1 * exp(-length(p + vec2(0.35, 0.25)) * 2.8) * 0.06;
  gl_FragColor = vec4(col, 1.0);
}
`;

function PillarCard({
  item,
  index,
}: {
  item: (typeof PILLARS)[number];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const pointer = usePointer(ref);
  const Icon = item.icon;

  return (
    <AppearOnScroll variant="slide-up" delay={index * 0.08} className="h-full">
      <div ref={ref} className="h-full">
        <PointerTilt pointer={pointer} depth={0.35} className="h-full">
          <div className="group flex h-full flex-col justify-between gap-6 rounded-[var(--radius)] border border-foreground/10 bg-card p-6 md:p-7 text-card-foreground shadow-[0_1px_3px_0_rgb(0_0_0/0.04)] transition-colors duration-300 hover:border-accent">
            <div className="flex items-center justify-between gap-3">
              <span className="flex size-11 items-center justify-center rounded-lg bg-secondary text-foreground transition-colors duration-300 group-hover:bg-accent group-hover:text-accent-foreground">
                <Icon className="size-5" strokeWidth={1.7} />
              </span>
              <span className="font-mono text-xs tracking-[0.12em] text-accent">
                {item.number}
              </span>
            </div>
            <div className="flex flex-col gap-2">
              <h3 className="font-serif text-2xl md:text-3xl leading-tight tracking-tight">
                {item.title}
              </h3>
              <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-foreground/55">
                {item.subtitle}
              </p>
              <p className="mt-1 text-sm md:text-base leading-snug text-foreground/75">
                {item.description}
              </p>
            </div>
          </div>
        </PointerTilt>
      </div>
    </AppearOnScroll>
  );
}

function HomeProjectCard({
  project,
  index,
}: {
  project: (typeof CEFABEX_PROJECTS)[number];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const pointer = usePointer(ref);

  return (
    <AppearOnScroll variant="slide-up" delay={Math.min(index * 0.05, 0.3)} className="h-full">
      <div ref={ref} className="h-full">
        <PointerTilt pointer={pointer} depth={0.3} className="h-full">
          <a
            href="/projects"
            className="group flex h-full flex-col gap-3 rounded-[var(--radius)] border border-foreground/10 bg-card p-5 text-card-foreground shadow-[0_1px_3px_0_rgb(0_0_0/0.04)] transition-colors duration-300 hover:border-accent/70"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="rounded bg-secondary px-2 py-0.5 font-mono text-xs text-foreground/80 transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
                {project.number}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-foreground/55 truncate">
                {project.category}
              </span>
            </div>
            <h3 className="font-serif text-xl leading-tight text-foreground">
              {project.name}
            </h3>
            <p className="text-sm leading-snug text-foreground/75">
              {project.description}
            </p>
          </a>
        </PointerTilt>
      </div>
    </AppearOnScroll>
  );
}

export default function HomePage() {
  const reduceMotion = useReducedMotion();

  const marqueeItems = [
    ...CEFABEX_SERVICE_NAMES.map((name) => ({ name, key: `a-${name}` })),
    ...CEFABEX_SERVICE_NAMES.map((name) => ({ name, key: `b-${name}` })),
  ];

  return (
    <>
      <div
        id="hero"
        data-webild-section="HeroVideoScroll"
        data-webild-section-id="HeroVideoScroll-1"
        data-section="hero"
      >
        <HeroVideoScroll
          videoSrc="https://videos.pexels.com/video-files/7581342/7581342-hd_1280_720_30fps.mp4"
          textAnimation="slide-up"
          logoSrc={CEFABEX_MEDIA.logo.src}
          logoAlt={CEFABEX_MEDIA.logo.alt}
          tag={CEFABEX_INFO.name}
          tagline={CEFABEX_INFO.tagline}
          title={CEFABEX_INFO.heroHeadline}
          description="Cefabex Innovations is a Kanyakumari-based team building websites, apps, IoT & AI solutions, branding, IEEE project support, and ATS-friendly resumes."
          primaryButton={{
            text: "Explore Projects",
            href: "/projects",
          }}
          secondaryButton={{
            text: "Open Galleries",
            href: "/galleries",
          }}
          portals={HOME_PORTALS}
        />
      </div>

      {/* Continuous animated service marquee ribbon */}
      <div
        id="services-marquee"
        data-section="services-marquee"
        aria-hidden="true"
        className="relative overflow-hidden border-y border-foreground/10 bg-secondary/50 py-4"
      >
        <motion.div
          className="flex w-max items-center gap-8 px-4"
          animate={reduceMotion ? undefined : { x: ["0%", "-50%"] }}
          transition={
            reduceMotion
              ? undefined
              : { duration: 24, repeat: Infinity, ease: "linear" }
          }
        >
          {marqueeItems.map((item) => (
            <div key={item.key} className="flex items-center gap-8 whitespace-nowrap">
              <span className="font-serif text-lg md:text-xl text-foreground">
                {item.name}
              </span>
              <span className="size-1.5 rounded-full bg-accent" />
            </div>
          ))}
        </motion.div>
      </div>

      {/* Core philosophy pillars: BUILD · REACH · GROW */}
      <div
        id="pillars"
        data-webild-section="CorePillars"
        data-section="pillars"
        className="w-full px-6 py-16 md:py-20"
      >
        <div className="mx-auto w-full max-w-6xl">
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="flex flex-col gap-2.5 max-w-2xl">
              <AppearOnScroll variant="fade">
                <div className="px-3 py-1 mb-1 text-sm card rounded w-fit">
                  <p>{CEFABEX_INFO.tagline}</p>
                </div>
              </AppearOnScroll>
              <WordByWordReveal
                text="How We Move Ideas Forward"
                variant="slide-up"
                tag="h2"
                className="text-3xl md:text-5xl 2xl:text-6xl leading-[1.12] font-semibold text-balance"
              />
            </div>
            <AppearOnScroll variant="fade" delay={0.1}>
              <p className="max-w-sm text-sm md:text-base leading-snug text-foreground/70">
                Focused digital execution, branding, and hands-on prototyping built from {CEFABEX_INFO.location}.
              </p>
            </AppearOnScroll>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5">
            {PILLARS.map((item, idx) => (
              <PillarCard key={item.title} item={item} index={idx} />
            ))}
          </div>
        </div>
      </div>

      {/* Real moments & hardware showcase bento */}
      <div
        id="home-highlights"
        data-webild-section="HomeHighlights"
        data-section="home-highlights"
        className="w-full border-y border-foreground/10 bg-secondary/40 px-6 py-16 md:py-20"
      >
        <div className="mx-auto w-full max-w-6xl">
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="flex flex-col gap-2.5">
              <AppearOnScroll variant="fade">
                <div className="px-3 py-1 mb-1 text-sm card rounded w-fit">
                  <p>Real Moments</p>
                </div>
              </AppearOnScroll>
              <WordByWordReveal
                text="Prototypes, Events & Teamwork"
                variant="slide-up"
                tag="h2"
                className="text-3xl md:text-5xl leading-[1.12] font-semibold text-balance"
              />
            </div>
            <AppearOnScroll variant="fade" delay={0.1}>
              <a
                href="/galleries"
                className="group inline-flex h-10 items-center gap-2 rounded-lg border border-foreground/15 bg-card px-5 text-sm text-foreground transition-colors hover:border-accent hover:bg-accent hover:text-accent-foreground"
              >
                <span>Open Galleries</span>
                <ArrowUpRight
                  className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={1.7}
                />
              </a>
            </AppearOnScroll>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-5">
            {/* Large Ideation Camp card */}
            <AppearOnScroll variant="slide-up" className="md:col-span-7">
              <a
                href="/galleries#achievements"
                className="group flex h-full flex-col overflow-hidden rounded-[var(--radius)] border border-foreground/10 bg-card text-card-foreground shadow-[0_1px_3px_0_rgb(0_0_0/0.04)] transition-colors hover:border-accent"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-white p-4">
                  <Media
                    src={CEFABEX_MEDIA.ideation.src}
                    alt={CEFABEX_MEDIA.ideation.alt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-contain transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col gap-1.5 border-t border-foreground/10 p-5 md:p-6">
                  <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-accent">
                    {CEFABEX_ACHIEVEMENTS[0].badge}
                  </span>
                  <h3 className="font-serif text-2xl leading-tight">
                    {CEFABEX_ACHIEVEMENTS[0].title}
                  </h3>
                  <p className="text-sm leading-snug text-foreground/75">
                    {CEFABEX_ACHIEVEMENTS[0].subtitle}
                  </p>
                </div>
              </a>
            </AppearOnScroll>

            {/* Stacked Rover + Team column */}
            <div className="flex flex-col gap-4 md:col-span-5 md:gap-5">
              <AppearOnScroll variant="slide-up" delay={0.08} className="flex-1">
                <a
                  href="/projects#projects"
                  className="group flex h-full flex-col overflow-hidden rounded-[var(--radius)] border border-foreground/10 bg-card text-card-foreground shadow-[0_1px_3px_0_rgb(0_0_0/0.04)] transition-colors hover:border-accent"
                >
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-secondary">
                    <Media
                      src={CEFABEX_MEDIA.rover.src}
                      alt={CEFABEX_MEDIA.rover.alt}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                    />
                  </div>
                  <div className="flex flex-col gap-1 border-t border-foreground/10 p-4 md:p-5">
                    <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-accent">
                      {CEFABEX_ACHIEVEMENTS[1].badge}
                    </span>
                    <h3 className="font-serif text-xl leading-tight">
                      {CEFABEX_ACHIEVEMENTS[1].title}
                    </h3>
                  </div>
                </a>
              </AppearOnScroll>

              <AppearOnScroll variant="slide-up" delay={0.14} className="flex-1">
                <a
                  href="/about#team"
                  className="group flex h-full flex-col overflow-hidden rounded-[var(--radius)] border border-foreground/10 bg-card text-card-foreground shadow-[0_1px_3px_0_rgb(0_0_0/0.04)] transition-colors hover:border-accent"
                >
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-secondary">
                    <Media
                      src={CEFABEX_MEDIA.team.src}
                      alt={CEFABEX_MEDIA.team.alt}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                    />
                  </div>
                  <div className="flex flex-col gap-1 border-t border-foreground/10 p-4 md:p-5">
                    <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-accent">
                      {CEFABEX_ACHIEVEMENTS[2].badge}
                    </span>
                    <h3 className="font-serif text-xl leading-tight">
                      {CEFABEX_ACHIEVEMENTS[2].title}
                    </h3>
                  </div>
                </a>
              </AppearOnScroll>
            </div>
          </div>
        </div>
      </div>

      {/* All eight projects compact overview */}
      <div
        id="home-projects"
        data-webild-section="HomeProjectsPreview"
        data-section="home-projects"
        className="w-full px-6 py-16 md:py-20"
      >
        <div className="mx-auto w-full max-w-6xl">
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="flex flex-col gap-2.5 max-w-2xl">
              <AppearOnScroll variant="fade">
                <div className="px-3 py-1 mb-1 text-sm card rounded w-fit">
                  <p>Portfolio Index</p>
                </div>
              </AppearOnScroll>
              <WordByWordReveal
                text="Eight Practical Builds & Concepts"
                variant="slide-up"
                tag="h2"
                className="text-3xl md:text-5xl leading-[1.12] font-semibold text-balance"
              />
            </div>
            <AppearOnScroll variant="fade" delay={0.1}>
              <a
                href="/projects"
                className="group inline-flex h-10 items-center gap-2 rounded-lg bg-primary px-5 text-sm text-primary-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
              >
                <span>View Portfolio</span>
                <ArrowUpRight
                  className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={1.7}
                />
              </a>
            </AppearOnScroll>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CEFABEX_PROJECTS.map((project, idx) => (
              <HomeProjectCard key={project.number} project={project} index={idx} />
            ))}
          </div>
        </div>
      </div>

      {/* Founder spotlight split card */}
      <div
        id="home-founder"
        data-webild-section="HomeFounderSpotlight"
        data-section="home-founder"
        className="w-full px-6 py-10 md:py-14"
      >
        <div className="mx-auto w-full max-w-6xl">
          <AppearOnScroll variant="slide-up">
            <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] overflow-hidden rounded-[var(--radius)] border border-foreground/10 bg-card shadow-[0_1px_3px_0_rgb(0_0_0/0.04)]">
              <div className="relative flex items-center justify-center bg-white p-4 sm:p-6">
                <Media
                  src={CEFABEX_MEDIA.founder.src}
                  alt={CEFABEX_MEDIA.founder.alt}
                  loading="lazy"
                  decoding="async"
                  className="max-h-[380px] w-full object-contain"
                />
              </div>
              <div className="flex flex-col justify-center gap-4 border-t md:border-t-0 md:border-l border-foreground/10 p-6 md:p-10">
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                  Leadership Spotlight
                </span>
                <h2 className="font-serif text-3xl md:text-4xl leading-tight text-foreground">
                  {CEFABEX_INFO.founderName}
                </h2>
                <p className="font-mono text-xs uppercase tracking-[0.12em] text-foreground/60">
                  {CEFABEX_INFO.founderRole} · {CEFABEX_INFO.name}
                </p>
                <p className="max-w-xl text-sm md:text-base leading-relaxed text-foreground/75">
                  Leading Business Development &amp; Operations at {CEFABEX_INFO.name} in{" "}
                  {CEFABEX_INFO.location}, helping clients and students turn ideas into dependable
                  digital products, branding, and working prototypes.
                </p>
                <div className="mt-1 flex flex-wrap gap-2.5">
                  <a
                    href={CEFABEX_INFO.phoneHref}
                    className="inline-flex h-10 items-center gap-2 rounded-lg bg-primary px-4 text-sm text-primary-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
                  >
                    <Phone className="size-3.5" strokeWidth={1.7} />
                    <span>{CEFABEX_INFO.phoneDisplay}</span>
                  </a>
                  <a
                    href={CEFABEX_INFO.instagramHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center gap-2 rounded-lg bg-secondary px-4 text-sm text-secondary-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
                  >
                    <Instagram className="size-3.5" strokeWidth={1.7} />
                    <span>{CEFABEX_INFO.instagramHandle}</span>
                  </a>
                  <a
                    href="/about#founder"
                    className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-foreground/15 bg-card px-4 text-sm text-foreground transition-colors hover:border-accent"
                  >
                    <span>About Us</span>
                    <ArrowUpRight className="size-3.5" strokeWidth={1.7} />
                  </a>
                </div>
              </div>
            </div>
          </AppearOnScroll>
        </div>
      </div>

      {/* Contact strip + dark closing banner */}
      <div
        id="home-contact"
        data-webild-section="HomeContactCta"
        data-section="home-contact"
      >
        <ContactStrip className="pt-8 pb-6" />

        <div className="mx-auto w-full max-w-6xl px-6 pb-8">
          <AppearOnScroll variant="slide-up">
            <div className="relative overflow-hidden rounded-[var(--radius)] border border-foreground/15 bg-foreground px-6 py-12 md:px-12 md:py-14 text-background">
              {!reduceMotion && (
                <ShaderCanvas
                  fragmentShader={CTA_SHADER}
                  colors={["--primary", "--background", "--accent", "--foreground"]}
                  speed={1}
                  className="opacity-70"
                />
              )}
              <div className="relative z-10 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                <div className="flex max-w-xl flex-col gap-3">
                  <div className="inline-flex w-fit items-center gap-2.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 backdrop-blur-sm">
                    <span className="flex h-5 w-6 items-center justify-center rounded bg-white p-0.5">
                      <Media
                        src={CEFABEX_MEDIA.logo.src}
                        alt={CEFABEX_MEDIA.logo.alt}
                        style={{ clipPath: "inset(0 0 4.5% 0)" }}
                        className="h-full w-full object-contain"
                      />
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                      {CEFABEX_INFO.tagline}
                    </span>
                  </div>
                  <h2 className="font-serif text-3xl md:text-4xl leading-tight text-white text-balance">
                    Have an idea ready to build?
                  </h2>
                  <p className="text-sm md:text-base leading-snug text-white/75">
                    Reach {CEFABEX_INFO.name} in {CEFABEX_INFO.location} to discuss your website,
                    app, IoT/AI build, branding, IEEE project, or ATS resume.
                  </p>
                </div>

                <div className="flex flex-wrap gap-3 shrink-0">
                  <a
                    href="/contact"
                    className="group inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-accent px-6 text-sm text-accent-foreground transition-opacity hover:opacity-90"
                  >
                    <span>Start a Conversation</span>
                    <ArrowUpRight
                      className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      strokeWidth={1.7}
                    />
                  </a>
                  <a
                    href="/galleries"
                    className="inline-flex h-11 items-center justify-center rounded-lg border border-white/25 bg-white/10 px-6 text-sm text-white backdrop-blur-sm transition-colors hover:bg-white/20"
                  >
                    Open Galleries
                  </a>
                </div>
              </div>
            </div>
          </AppearOnScroll>
        </div>
      </div>
    </>
  );
}
