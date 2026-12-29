import { motion, useReducedMotion } from "motion/react";
import HeroVideoScroll from "@/components/sections/hero/HeroVideoScroll";
import { CEFABEX_INFO, CEFABEX_MEDIA, CEFABEX_SERVICE_NAMES } from "@/data/cefabex";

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
            text: "Explore Our Services",
            href: "/services",
          }}
          secondaryButton={{
            text: "Open Galleries",
            href: "/galleries",
          }}
          portals={HOME_PORTALS}
        />
      </div>

      {/* Compact animated service marquee ribbon */}
      <div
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
    </>
  );
}
