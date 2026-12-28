import HeroVideoScroll from "@/components/sections/hero/HeroVideoScroll";
import AboutTextFill from "@/components/sections/about/AboutTextFill";
import ParticleBento from "@/components/showcase/ParticleBento";
import FeaturesMediaColumns from "@/components/sections/features/FeaturesMediaColumns";
import ExpandingQuoteCards from "@/components/showcase/ExpandingQuoteCards";
import StackingCards3D from "@/components/showcase/StackingCards3D";
import TeamDisciplinesSection from "@/components/sections/team/TeamDisciplinesSection";
import ContactParallaxCard from "@/components/sections/contact/ContactParallaxCard";
import AppearOnScroll from "@/components/animation/AppearOnScroll";
import WordByWordReveal from "@/components/animation/WordByWordReveal";

const EXPERTISE_ITEMS = [
  {
    title: "Product & Systems Engineering",
    tags: ["Architecture", "Prototyping", "Validation"],
    shape: "screen" as const,
  },
  {
    title: "Software & Automation",
    tags: ["Custom Platforms", "Control Logic"],
    shape: "code" as const,
  },
  {
    title: "Industrial Design",
    tags: ["CAD Modeling", "Ergonomics"],
    shape: "pen" as const,
  },
  {
    title: "Data & Analytics Systems",
    tags: ["Monitoring", "Optimization"],
    shape: "chart" as const,
  },
  {
    title: "Connected Solutions",
    tags: ["IoT Integration", "Scalability"],
    shape: "globe" as const,
  },
];

const INDUSTRY_ITEMS = [
  {
    tag: "Manufacturing",
    title: "Process automation, custom tooling, and intelligent shop-floor workflows designed for dependable everyday production.",
    description: "Industrial Production",
  },
  {
    tag: "Energy & Mobility",
    title: "Monitoring hardware, efficient systems architecture, and field-ready engineering built to support resilient operations.",
    description: "Infrastructure & Transit",
  },
  {
    tag: "Healthcare Tech",
    title: "Precision instrumentation, thoughtful enclosures, and clear human-centered interfaces for technical environments.",
    description: "Medical & Lab Systems",
  },
  {
    tag: "Smart Infrastructure",
    title: "Connected sensing networks, unified control dashboards, and resource-conscious designs for modern facilities.",
    description: "Facility & Urban Systems",
  },
];

const PROJECT_ITEMS = [
  {
    title: "Modular Sensor Node",
    description: "A compact field-ready hardware architecture designed for flexible environmental monitoring, low-power operation, and straightforward maintenance.",
    imageSrc: "photo://electronic circuit board sensor module macro warm studio lighting",
    imageAlt: "Close-up of a modular electronic sensor circuit board",
    tone: "card" as const,
  },
  {
    title: "Automated Inspection Cell",
    description: "A vision-guided mechanical fixture and control interface engineered to streamline repeatable component checks and quality verification.",
    imageSrc: "photo://precision robotic arm automated inspection laboratory warm neutral lighting",
    imageAlt: "Precision robotic arm operating in an automated inspection workspace",
    tone: "secondary" as const,
  },
  {
    title: "Unified Operations Console",
    description: "Purpose-built monitoring software translating distributed hardware signals into clear diagnostics, status logs, and operational oversight.",
    imageSrc: "photo://modern minimal engineering workstation monitor dashboard warm office",
    imageAlt: "Minimal engineering workstation displaying system monitoring software",
    tone: "deep" as const,
  },
  {
    title: "Precision Enclosure System",
    description: "A manufacturable CAD-driven housing combining thermal management, clean service access, and durable industrial finishes.",
    imageSrc: "photo://cnc machined brushed aluminum mechanical prototype minimal studio",
    imageAlt: "Precision-machined aluminum mechanical enclosure prototype",
    tone: "muted" as const,
  },
];

const TEAM_ITEMS = [
  {
    role: "Mechanical & Product",
    title: "Systems & CAD Engineering",
    description: "Translates functional requirements into structured assemblies, physical prototypes, and manufacturable product designs.",
    imageSrc: "photo://mechanical engineer sketching cad design modern bright studio",
    imageAlt: "Mechanical engineering workspace with product design drawings and models",
  },
  {
    role: "Hardware & Firmware",
    title: "Electrical & Embedded Team",
    description: "Develops sensing architectures, circuit integration, embedded logic, and structured hardware validation workflows.",
    imageSrc: "photo://electronics engineer testing circuit board oscilloscope laboratory",
    imageAlt: "Electronics engineer testing a circuit board in a modern laboratory",
  },
  {
    role: "Software & Platforms",
    title: "Digital Engineering Team",
    description: "Builds dependable web interfaces, device connectivity layers, and tailored tools that make complex systems clear to operate.",
    imageSrc: "photo://software engineers collaborating desk minimal architectural studio",
    imageAlt: "Software engineers collaborating at a minimalist studio desk",
  },
  {
    role: "Coordination & Delivery",
    title: "Strategy & Collaboration",
    description: "Guides technical scoping, milestone planning, and cross-disciplinary communication from first conversation to handover.",
    imageSrc: "photo://technology team planning meeting wooden table warm natural light",
    imageAlt: "Technology team discussing project plans around a wooden table",
  },
];

export default function HomePage() {
  return (
    <>
      <div id="hero" data-webild-section="HeroVideoScroll" data-webild-section-id="HeroVideoScroll-1" data-section="hero">
        <HeroVideoScroll
          textAnimation="fade"
          videoSrc="video://precision engineering robotics laboratory dark architectural minimal"
          tag="Cefabex Innovations"
          title="Engineering Ideas Into Real-World Impact."
          description="Cefabex Innovations is an innovation-driven company focused on practical solutions, applied engineering, and purposeful technology."
          primaryButton={{
            text: "Explore Our Solutions",
            href: "#solutions"
          }}
          secondaryButton={{
            text: "Contact Us",
            href: "#contact"
          }}
        />
      </div>

      <div id="about" data-webild-section="AboutTextFill" data-webild-section-id="AboutTextFill-1" data-section="about">
        <AboutTextFill
          textAnimation="fade"
          tag="About Us"
          title="Practical engineering built for complex, real-world challenges."
          description="We bring together technical rigor, iterative prototyping, and thoughtful design to turn ambitious ideas into dependable systems."
          primaryButton={{
            text: "Our Expertise",
            href: "#expertise"
          }}
          imageSrc="photo://engineers collaborating industrial design studio warm natural light"
          imageAlt="Engineers collaborating inside a modern industrial design studio"
        />
      </div>

      <div id="expertise" data-webild-section="ParticleBento" data-webild-section-id="ParticleBento-1" data-section="expertise">
        <ParticleBento
          label="Our Expertise"
          title="Core capabilities engineered to move ideas forward."
          primaryButton={{
            text: "Our Projects",
            href: "#projects"
          }}
          ariaLabel="Our expertise"
          items={EXPERTISE_ITEMS}
        />
      </div>

      <div id="solutions" data-webild-section="FeaturesMediaColumns" data-webild-section-id="FeaturesMediaColumns-1" data-section="solutions">
        <FeaturesMediaColumns
          textAnimation="fade"
          tag="Innovation & Solutions"
          title="Solutions Built to Perform"
          description="From early concept exploration to functional deployment, our engineering solutions address practical challenges with precision and clarity."
          items={[
            {
              title: "Smart Industrial Systems",
              description: "Integrated monitoring, control, and instrumentation designed to streamline technical workflows and improve operational visibility.",
              imageSrc: "photo://modern automated industrial control system clean architectural lighting",
              imageAlt: "Modern smart industrial control system"
            },
            {
              title: "Automation & Robotics",
              description: "Dependable automated assemblies and precision mechanisms engineered for repeatable motion, handling, and process support.",
              imageSrc: "photo://minimal white robotic arm precision engineering studio",
              imageAlt: "Precision robotic arm in a clean engineering studio"
            },
            {
              title: "Digital Engineering Platforms",
              description: "Purpose-built web tools, operational dashboards, and software workflows connecting hardware systems with intuitive user control.",
              imageSrc: "photo://minimal laptop interface design architecture warm wooden desk",
              imageAlt: "Minimal digital engineering platform interface on a laptop"
            },
            {
              title: "Connected IoT Architecture",
              description: "Sensor nodes, embedded firmware, and structured communication pipelines built for dependable operation across field environments.",
              imageSrc: "photo://microchip processor hardware macro neutral warm lighting",
              imageAlt: "Close-up of connected hardware microchip architecture"
            },
            {
              title: "Rapid Prototyping & R&D",
              description: "Functional proof-of-concept builds, CAD validation, and iterative lab testing to verify feasibility before full production.",
              imageSrc: "photo://3d printing rapid prototype engineering workshop warm light",
              imageAlt: "Rapid prototyping equipment inside an engineering workshop"
            },
            {
              title: "Sustainable Engineering",
              description: "Resource-conscious designs prioritizing energy efficiency, repairability, and durable material choices for lasting value.",
              imageSrc: "photo://clean solar engineering material texture warm architectural light",
              imageAlt: "Sustainable engineering materials under warm architectural light"
            }
          ]}
        />
      </div>

      <div id="industries" data-webild-section="ExpandingQuoteCards" data-webild-section-id="ExpandingQuoteCards-1" data-section="industries" className="py-20">
        <div className="flex flex-col items-center gap-2 w-full max-w-6xl px-6 mx-auto mb-8 md:mb-10 text-center">
          <AppearOnScroll variant="fade">
            <div className="px-3 py-1 mb-1 text-sm card rounded w-fit">
              <p>Industries &amp; Applications</p>
            </div>
          </AppearOnScroll>
          <WordByWordReveal
            text="Where Our Engineering Applies"
            variant="fade"
            tag="h2"
            className="md:max-w-8/10 text-3xl md:text-5xl 2xl:text-6xl leading-[1.15] font-semibold text-center text-balance"
          />
          <WordByWordReveal
            text="Adaptable technical solutions shaped around real operational environments and industry requirements."
            variant="fade"
            tag="p"
            className="md:max-w-7/10 text-base md:text-lg 2xl:text-xl leading-snug text-center text-balance"
          />
        </div>
        <ExpandingQuoteCards
          items={INDUSTRY_ITEMS}
          initialIndex={0}
          ariaLabel="Industries and applications"
        />
      </div>

      <div id="projects" data-webild-section="StackingCards3D" data-webild-section-id="StackingCards3D-1" data-section="projects">
        <StackingCards3D
          tag="Our Projects"
          title="Featured Concepts & Builds"
          primaryButton={{
            text: "Start a Collaboration",
            href: "#contact"
          }}
          layout="split"
          ariaLabel="Our projects"
          items={PROJECT_ITEMS}
        />
      </div>

      <div id="team" data-webild-section="TeamDisciplinesSection" data-webild-section-id="TeamDisciplinesSection-1" data-section="team">
        <TeamDisciplinesSection
          tag="Our Team"
          title="Multidisciplinary Engineering Talent"
          description="Specialists across mechanical, embedded, software, and strategy disciplines working closely to bring practical ideas to life."
          items={TEAM_ITEMS}
          primaryButton={{
            text: "Work With Us",
            href: "#contact"
          }}
          textAnimation="fade"
        />
      </div>

      <div id="contact" data-webild-section="ContactParallaxCard" data-webild-section-id="ContactParallaxCard-1" data-section="contact">
        <ContactParallaxCard
          title="Business Collaboration Enquiry"
          imageSrc="photo://minimal architectural glass technology building warm sunset light"
          imageAlt="Modern glass technology office building in warm evening light"
          inputs={[
            {
              name: "name",
              type: "text",
              placeholder: "Your name",
              required: true
            },
            {
              name: "email",
              type: "email",
              placeholder: "Work email",
              required: true
            },
            {
              name: "organization",
              type: "text",
              placeholder: "Company or organization"
            }
          ]}
          textarea={{
            name: "message",
            placeholder: "Tell us about your technical challenge, project scope, or collaboration idea...",
            rows: 4,
            required: true
          }}
          buttonText="Send Enquiry"
          footerText="Have an idea worth engineering? Reach out to start a conversation."
          footerLink={{
            text: "Explore Solutions",
            href: "#solutions"
          }}
        />
      </div>
    </>
  );
}
