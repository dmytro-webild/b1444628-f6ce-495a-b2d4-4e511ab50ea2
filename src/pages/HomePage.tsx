import { Instagram, Phone } from "lucide-react";
import Media from "@/components/kit/Media";
import HeroVideoScroll from "@/components/sections/hero/HeroVideoScroll";
import AboutTextFill from "@/components/sections/about/AboutTextFill";
import ParticleBento from "@/components/showcase/ParticleBento";
import StackingCardsIntro from "@/components/showcase/StackingCardsIntro";
import ExpandingQuoteCards from "@/components/showcase/ExpandingQuoteCards";
import StackingCards3D from "@/components/showcase/StackingCards3D";
import TeamDisciplinesSection from "@/components/sections/team/TeamDisciplinesSection";
import ContactParallaxCard from "@/components/sections/contact/ContactParallaxCard";
import ContactStrip from "@/components/sections/contact/ContactStrip";
import ProjectsMarqueeList from "@/components/sections/projects/ProjectsMarqueeList";
import AppearOnScroll from "@/components/animation/AppearOnScroll";
import WordByWordReveal from "@/components/animation/WordByWordReveal";
import { CEFABEX_ACHIEVEMENTS, CEFABEX_INFO, CEFABEX_MEDIA } from "@/data/cefabex";

const EXPERTISE_ITEMS = [
  {
    title: "Website Development",
    tags: ["Responsive", "Custom Build"],
    shape: "screen" as const,
  },
  {
    title: "App Development",
    tags: ["Mobile Apps", "Web Apps"],
    shape: "code" as const,
  },
  {
    title: "IoT & AI Solutions",
    tags: ["Prototypes", "Smart Systems"],
    shape: "globe" as const,
  },
  {
    title: "Marketing & Branding",
    tags: ["Identity", "Digital Reach"],
    shape: "pen" as const,
  },
  {
    title: "IEEE Project Support",
    tags: ["Guidance", "Documentation"],
    shape: "chart" as const,
  },
  {
    title: "ATS Resume Building",
    tags: ["Structured", "Career Ready"],
    shape: "bag" as const,
  },
];

const SOLUTION_ITEMS = [
  {
    number: "01",
    title: "Website Development",
    description:
      "Clean, responsive websites for businesses, weddings, ecommerce stores, and fashion showcases.",
    tone: "card" as const,
  },
  {
    number: "02",
    title: "App Development",
    description:
      "Purpose-built mobile and web applications designed for smooth usability and practical everyday workflows.",
    tone: "secondary" as const,
  },
  {
    number: "03",
    title: "IoT & AI Solutions",
    description:
      "Connected hardware prototypes such as IoT Rover and Smart Stick paired with practical AI-assisted ideas.",
    tone: "deep" as const,
  },
  {
    number: "04",
    title: "Marketing & Branding",
    description:
      "Thoughtful visual branding and digital promotion crafted to help projects and businesses reach their audience.",
    tone: "accent" as const,
  },
  {
    number: "05",
    title: "IEEE Project Support",
    description:
      "Structured mentoring, prototype development support, and clear technical documentation for student projects.",
    tone: "card" as const,
  },
  {
    number: "06",
    title: "ATS Resume Building",
    description:
      "Crisp, ATS-friendly resumes organized to highlight skills, academic work, and practical projects clearly.",
    tone: "secondary" as const,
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

const FEATURED_STACK_ITEMS = [
  {
    title: "IoT Rover & Smart Stick",
    description:
      "Hands-on IoT hardware prototypes built to demonstrate connected sensing, control, and assistive everyday functionality.",
    imageSrc: CEFABEX_MEDIA.rover.src,
    imageAlt: CEFABEX_MEDIA.rover.alt,
    tone: "card" as const,
  },
  {
    title: "Ideation Camp Recognition",
    description:
      "Selected among 498 teams from 15,000+ ideas across Tamil Nadu and showcased at Rohini College of Engineering and Technology, Kanyakumari.",
    imageSrc: CEFABEX_MEDIA.ideation.src,
    imageAlt: CEFABEX_MEDIA.ideation.alt,
    tone: "secondary" as const,
    imageClassName: "object-contain p-3",
    mediaBgClass: "bg-white",
  },
  {
    title: "Web & Digital Builds",
    description:
      "Wedding Website, Ecommerce Website, Fashion Website, LYCA, Queue-Free, and Registered Trees—built cleanly for real users.",
    imageSrc: CEFABEX_MEDIA.logo.src,
    imageAlt: CEFABEX_MEDIA.logo.alt,
    tone: "deep" as const,
    imageClassName: "object-contain p-6 md:p-10",
    mediaBgClass: "bg-white",
    trimBottom: true,
  },
  {
    title: "Collaborative Team Execution",
    description:
      "Every build, campaign, and academic project is delivered through close teamwork from Kanyakumari.",
    imageSrc: CEFABEX_MEDIA.team.src,
    imageAlt: CEFABEX_MEDIA.team.alt,
    tone: "muted" as const,
    imageClassName: "object-cover object-top",
  },
];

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

const HERO_TRAIL_ITEMS = [
  {
    imageSrc: CEFABEX_MEDIA.logo.src,
    imageAlt: CEFABEX_MEDIA.logo.alt,
    fit: "contain" as const,
    bgClass: "bg-white",
    trimBottom: true,
  },
  {
    imageSrc: CEFABEX_MEDIA.founder.src,
    imageAlt: CEFABEX_MEDIA.founder.alt,
    fit: "contain" as const,
    bgClass: "bg-white",
  },
  {
    imageSrc: CEFABEX_MEDIA.team.src,
    imageAlt: CEFABEX_MEDIA.team.alt,
    positionClass: "object-top",
  },
  {
    imageSrc: CEFABEX_MEDIA.ideation.src,
    imageAlt: CEFABEX_MEDIA.ideation.alt,
    fit: "contain" as const,
    bgClass: "bg-white",
  },
  {
    imageSrc: CEFABEX_MEDIA.rover.src,
    imageAlt: CEFABEX_MEDIA.rover.alt,
  },
];

const CONTACT_DETAILS = [
  {
    label: "Phone",
    value: CEFABEX_INFO.phoneDisplay,
    href: CEFABEX_INFO.phoneHref,
  },
  {
    label: "Email",
    value: CEFABEX_INFO.email,
    href: CEFABEX_INFO.emailHref,
  },
  {
    label: "Instagram",
    value: CEFABEX_INFO.instagramHandle,
    href: CEFABEX_INFO.instagramHref,
    external: true,
  },
  {
    label: "Location",
    value: CEFABEX_INFO.location,
  },
];

export default function HomePage() {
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
          scrollLength="300vh"
          walkthroughTitles={["BUILD", "REACH", "GROW"]}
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
            text: "Contact Us",
            href: "#contact",
          }}
          trailItems={HERO_TRAIL_ITEMS}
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
          tag="About Cefabex Innovations"
          title="Turning practical ideas into working digital and smart solutions."
          description="Based in Kanyakumari, we help students, creators, and growing businesses move from concept to launch with focused execution."
          primaryButton={{
            text: "View Our Services",
            href: "/services",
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
        className="py-20"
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
        id="expertise"
        data-webild-section="ParticleBento"
        data-webild-section-id="ParticleBento-1"
        data-section="expertise"
      >
        <ParticleBento
          label="Our Services"
          title="Six core services built to help ideas build, reach, and grow."
          primaryButton={{
            text: "Explore Services",
            href: "/services",
          }}
          secondaryButton={{
            text: "See Projects",
            href: "#projects",
          }}
          ariaLabel="Our services"
          items={EXPERTISE_ITEMS}
        />
      </div>

      <div
        id="solutions"
        data-webild-section="StackingCardsIntro"
        data-webild-section-id="StackingCardsIntro-1"
        data-section="solutions"
      >
        <StackingCardsIntro
          textAnimation="slide-up"
          tag={CEFABEX_INFO.tagline}
          title="What We Build & Support"
          description="From responsive websites and apps to IoT & AI prototypes, branding, IEEE project support, and ATS resumes."
          primaryButton={{
            text: "Go to Our Services",
            href: "/services",
          }}
          ariaLabel="What we build and support"
          items={SOLUTION_ITEMS}
        />
      </div>

      <div
        id="industries"
        data-webild-section="ExpandingQuoteCards"
        data-webild-section-id="ExpandingQuoteCards-1"
        data-section="industries"
        className="py-20"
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
          <WordByWordReveal
            text="Clear, honest solutions shaped for businesses, events, students, and everyday technology ideas."
            variant="slide-up"
            tag="p"
            className="md:max-w-7/10 text-base md:text-lg 2xl:text-xl leading-snug text-center text-balance"
          />
        </div>
        <ExpandingQuoteCards
          items={FOCUS_ITEMS}
          initialIndex={0}
          ariaLabel="Who we support"
        />
      </div>

      <div
        id="projects"
        data-webild-section="StackingCards3D"
        data-webild-section-id="StackingCards3D-1"
        data-section="projects"
      >
        <StackingCards3D
          tag="Featured Highlights"
          title="Our Projects & Builds"
          primaryButton={{
            text: "Start a Project",
            href: "#contact",
          }}
          layout="split"
          ariaLabel="Our projects"
          items={FEATURED_STACK_ITEMS}
        />
      </div>

      <div
        id="projects-list"
        data-webild-section="ProjectsMarqueeList"
        data-section="projects-list"
      >
        <ProjectsMarqueeList />
      </div>

      <div
        id="achievements"
        data-webild-section="AchievementsGallery"
        data-section="achievements"
        className="py-20"
      >
        <section aria-label="Achievements and real photo gallery" className="mx-auto w-full max-w-6xl px-6">
          <div className="flex flex-col items-center gap-3 text-center mb-10">
            <AppearOnScroll variant="fade">
              <div className="px-3 py-1 mb-1 text-sm card rounded w-fit">
                <p>Achievements &amp; Gallery</p>
              </div>
            </AppearOnScroll>
            <WordByWordReveal
              text="Real Moments & Milestones"
              variant="slide-up"
              tag="h2"
              className="md:max-w-8/10 text-3xl md:text-5xl 2xl:text-6xl leading-[1.15] font-semibold text-center text-balance"
            />
            <WordByWordReveal
              text="Authentic snapshots from our Ideation Camp participation, IoT Expo Rover showcase, and team in Kanyakumari."
              variant="slide-up"
              tag="p"
              className="md:max-w-7/10 text-base md:text-lg leading-snug text-center text-balance text-foreground/75"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {CEFABEX_ACHIEVEMENTS.map((item, index) => {
              const spanClass = index === 0 ? "lg:col-span-7" : "lg:col-span-5";
              const isFirst = index === 0;
              return (
                <AppearOnScroll
                  key={item.title}
                  variant="slide-up"
                  delay={index * 0.08}
                  className={`${isFirst ? "lg:row-span-2" : ""} ${spanClass} h-full`}
                >
                  <article className="flex h-full flex-col overflow-hidden rounded-[var(--radius)] border border-foreground/10 bg-card text-card-foreground shadow-[0_1px_3px_0_rgb(0_0_0/0.04)]">
                    <div
                      className={`relative w-full overflow-hidden ${
                        item.fit === "contain"
                          ? "bg-white p-3 md:p-4"
                          : "aspect-[16/10] bg-secondary"
                      }`}
                    >
                      <Media
                        src={item.imageSrc}
                        alt={item.imageAlt}
                        loading="lazy"
                        decoding="async"
                        className={
                          item.fit === "contain"
                            ? "block w-full h-auto max-h-[34rem] mx-auto object-contain"
                            : "h-full w-full object-cover object-top"
                        }
                      />
                    </div>
                    <div className="flex flex-1 flex-col gap-2 border-t border-foreground/10 p-5 md:p-6">
                      <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-accent">
                        {item.badge}
                      </span>
                      <h3 className="font-serif text-xl md:text-2xl leading-tight">
                        {item.title}
                      </h3>
                      <p className="text-sm font-mono text-foreground/60">{item.subtitle}</p>
                      <p className="mt-1 text-sm leading-relaxed text-foreground/75">
                        {item.description}
                      </p>
                    </div>
                  </article>
                </AppearOnScroll>
              );
            })}
          </div>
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
            href: "#contact",
          }}
          textAnimation="slide-up"
        />
      </div>

      <div
        id="contact"
        data-webild-section="ContactParallaxCard"
        data-webild-section-id="ContactParallaxCard-1"
        data-section="contact"
      >
        <ContactParallaxCard
          title="Start a Conversation"
          emblemSrc={CEFABEX_MEDIA.logo.src}
          contactTagline={CEFABEX_INFO.tagline}
          contactHeading="Reach Cefabex Innovations Directly"
          contactDetails={CONTACT_DETAILS}
          inputs={[
            {
              name: "name",
              type: "text",
              placeholder: "Your name",
              required: true,
            },
            {
              name: "email",
              type: "email",
              placeholder: "Your email",
              required: true,
            },
            {
              name: "phone",
              type: "tel",
              placeholder: "Phone number (optional)",
            },
          ]}
          textarea={{
            name: "message",
            placeholder: "Tell us about your website, app, IoT/AI, branding, IEEE project, or resume requirement...",
            rows: 4,
            required: true,
          }}
          buttonText="Send Enquiry"
          footerText="Prefer calling or messaging directly? Use the links beside this form."
          footerLink={{
            text: "Our Services",
            href: "/services",
          }}
        />
      </div>

      <div
        id="contact-strip"
        data-webild-section="ContactStrip"
        data-section="contact-strip"
      >
        <ContactStrip />
      </div>
    </>
  );
}
