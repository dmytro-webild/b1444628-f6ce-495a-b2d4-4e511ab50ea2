import { Instagram, Phone } from "lucide-react";
import PageHeroWebGL from "@/components/effects/PageHeroWebGL";
import NextPagePortal from "@/components/effects/NextPagePortal";
import AboutTextFill from "@/components/sections/about/AboutTextFill";
import TeamDisciplinesSection from "@/components/sections/team/TeamDisciplinesSection";
import AppearOnScroll from "@/components/animation/AppearOnScroll";
import WordByWordReveal from "@/components/animation/WordByWordReveal";
import Media from "@/components/kit/Media";
import { CEFABEX_INFO, CEFABEX_MEDIA } from "@/data/cefabex";

const TEAM_ITEMS = [
  {
    role: CEFABEX_INFO.founderRole,
    title: CEFABEX_INFO.founderName,
    description:
      "Leading Business Development & Operations at Cefabex Innovations, guiding ideas from first conversation to working delivery.",
    imageSrc: CEFABEX_MEDIA.founder.src,
    imageAlt: CEFABEX_MEDIA.founder.alt,
    imageFit: "contain" as const,
    imageBgClass: "bg-white",
  },
  {
    role: "Cefabex Innovations",
    title: "Our Core Team",
    description:
      "A collaborative team in Kanyakumari working across websites, apps, IoT & AI builds, branding, and project support.",
    imageSrc: CEFABEX_MEDIA.team.src,
    imageAlt: CEFABEX_MEDIA.team.alt,
    imageClassName: "object-top",
  },
  {
    role: "Recognition",
    title: "Ideation Camp Highlight",
    description:
      "Representing Kanyakumari District at the District Level Ideation Camp held at Rohini College of Engineering and Technology on 22.06.2026.",
    imageSrc: CEFABEX_MEDIA.ideation.src,
    imageAlt: CEFABEX_MEDIA.ideation.alt,
    imageFit: "contain" as const,
    imageBgClass: "bg-white",
  },
  {
    role: "Hardware & Expo",
    title: "IoT Expo Rover",
    description:
      "Hands-on prototyping and live demonstration of connected IoT hardware systems developed under Cefabex Innovations.",
    imageSrc: CEFABEX_MEDIA.rover.src,
    imageAlt: CEFABEX_MEDIA.rover.alt,
  },
];

export default function AboutPage() {
  return (
    <>
      <div
        id="about-hero"
        data-webild-section="AboutHero"
        data-section="about-hero"
      >
        <PageHeroWebGL
          variant="silk"
          badge="About Cefabex Innovations"
          title="Turning practical ideas into working digital and smart solutions."
          description="Based in Kanyakumari, we help students, creators, and growing businesses move from concept to launch with focused execution."
          metaChips={["Kanyakumari", "Founder-Led", "Web · App · IoT & AI"]}
          primaryButton={{
            text: "Explore Our Services",
            href: "/services",
          }}
          secondaryButton={{
            text: "View Galleries",
            href: "/galleries",
          }}
        />
      </div>

      <div
        id="about"
        data-webild-section="AboutTextFill"
        data-webild-section-id="AboutTextFill-1"
        data-section="about"
      >
        <AboutTextFill
          textAnimation="slide-up"
          tag="Who We Are"
          title="Built through collaboration, curiosity, and clear execution."
          description="From responsive websites and apps to IoT prototypes, branding, IEEE project support, and ATS resumes—everything we deliver stays practical and dependable."
          primaryButton={{
            text: "See Our Projects",
            href: "/projects",
          }}
          secondaryButton={{
            text: "Meet the Founder",
            href: "#founder",
          }}
          imageSrc={CEFABEX_MEDIA.team.src}
          imageAlt={CEFABEX_MEDIA.team.alt}
          imageClassName="object-top"
          mediaAspectClass="aspect-[4/3] md:aspect-[16/10]"
        />
      </div>

      <div
        id="founder"
        data-webild-section="FounderSpotlight"
        data-section="founder"
        className="py-16 md:py-20"
      >
        <section aria-label="Founder spotlight" className="mx-auto w-full max-w-6xl px-6">
          <div className="flex flex-col items-center gap-3 text-center mb-10">
            <AppearOnScroll variant="fade">
              <div className="px-3 py-1 mb-1 text-sm card rounded w-fit">
                <p>Founder Spotlight</p>
              </div>
            </AppearOnScroll>
            <WordByWordReveal
              text={CEFABEX_INFO.founderName}
              variant="slide-up"
              tag="h2"
              className="text-3xl md:text-5xl 2xl:text-6xl leading-[1.15] font-semibold text-center text-balance"
            />
            <p className="font-mono text-xs md:text-sm uppercase tracking-[0.14em] text-foreground/65">
              {CEFABEX_INFO.founderRole} · {CEFABEX_INFO.name}
            </p>
          </div>

          <AppearOnScroll variant="slide-up">
            <div className="overflow-hidden rounded-[var(--radius)] border border-foreground/10 bg-card shadow-[0_1px_3px_0_rgb(0_0_0/0.04)]">
              <div className="relative w-full bg-white">
                <Media
                  src={CEFABEX_MEDIA.founder.src}
                  alt={CEFABEX_MEDIA.founder.alt}
                  loading="lazy"
                  decoding="async"
                  className="block w-full h-auto object-contain"
                />
              </div>
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-t border-foreground/10 p-6 md:p-8">
                <div className="flex max-w-2xl flex-col gap-2">
                  <h3 className="font-serif text-xl md:text-2xl leading-tight">
                    Business Development &amp; Operations
                  </h3>
                  <p className="text-sm md:text-base leading-snug text-foreground/75">
                    Guiding {CEFABEX_INFO.name} in {CEFABEX_INFO.location} under the motto{" "}
                    <span className="font-mono text-foreground">{CEFABEX_INFO.tagline}</span>—helping
                    clients and students turn ideas into dependable digital products, branding, and
                    prototypes.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2.5 shrink-0">
                  <a
                    href={CEFABEX_INFO.phoneHref}
                    className="inline-flex h-10 items-center gap-2 rounded-lg bg-primary px-4 text-sm text-primary-foreground transition-opacity hover:opacity-90"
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
                </div>
              </div>
            </div>
          </AppearOnScroll>
        </section>
      </div>

      <div
        id="team"
        data-webild-section="TeamDisciplinesSection"
        data-webild-section-id="TeamDisciplinesSection-1"
        data-section="team"
      >
        <TeamDisciplinesSection
          tag="People & Highlights"
          title="Built by Our Team in Kanyakumari"
          description="Leadership, teamwork, innovation events, and hands-on prototyping behind Cefabex Innovations."
          items={TEAM_ITEMS}
          primaryButton={{
            text: "Work With Us",
            href: "/contact",
          }}
          textAnimation="slide-up"
        />
      </div>

      <NextPagePortal
        items={[
          {
            index: "01",
            label: "Our Services",
            description: "Six core services spanning websites, apps, IoT & AI, branding, IEEE support, and resumes.",
            href: "/services",
          },
          {
            index: "02",
            label: "Projects",
            description: "Explore all eight builds, prototypes, and digital concepts.",
            href: "/projects",
          },
          {
            index: "03",
            label: "Galleries",
            description: "Interactive cursor photo trail and real event milestones.",
            href: "/galleries",
          },
        ]}
      />
    </>
  );
}
