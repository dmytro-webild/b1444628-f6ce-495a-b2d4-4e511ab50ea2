import HeroVideoScroll from "@/components/sections/hero/HeroVideoScroll";
import AboutTextFill from "@/components/sections/about/AboutTextFill";
import ParticleBento from "@/components/showcase/ParticleBento";
import StackingCardsIntro from "@/components/showcase/StackingCardsIntro";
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
    imageSrc: "https://img.b2bpic.net/free-photo/mainframe-devices-racks-room-with-big-data-cyber-internet-content-neon-light-cloud-computing-server-cabinet-modern-communication-storage-hardware-system_90220-1386.jpg",
    imageAlt: "Mainframe devices on racks in room with big data cyber internet content Neon light cloud computing server cabinet modern",
    tone: "card" as const,
  },
  {
    title: "Automated Inspection Cell",
    description: "A vision-guided mechanical fixture and control interface engineered to streamline repeatable component checks and quality verification.",
    imageSrc: "https://img.b2bpic.net/free-photo/detailed-view-computer-circuit-board_23-2147922275.jpg",
    imageAlt: "Detailed view of a computer circuit board",
    tone: "secondary" as const,
  },
  {
    title: "Unified Operations Console",
    description: "Purpose-built monitoring software translating distributed hardware signals into clear diagnostics, status logs, and operational oversight.",
    imageSrc: "https://img.b2bpic.net/free-photo/safety-measures-stickers-assembly-lines-operated-by-heavy-machinery-render_482257-78158.jpg",
    imageAlt: "Safety measures stickers on assembly lines operated by heavy machinery render",
    tone: "deep" as const,
  },
  {
    title: "Precision Enclosure System",
    description: "A manufacturable CAD-driven housing combining thermal management, clean service access, and durable industrial finishes.",
    imageSrc: "https://img.b2bpic.net/free-photo/analyst-monitoring-data-screen_23-2152001538.jpg",
    imageAlt: "Analyst monitoring data on screen",
    tone: "muted" as const,
  },
];

const TEAM_ITEMS = [
  {
    role: "Mechanical & Product",
    title: "Systems & CAD Engineering",
    description: "Translates functional requirements into structured assemblies, physical prototypes, and manufacturable product designs.",
    imageSrc: "https://img.b2bpic.net/free-photo/technology-background-texture_23-2148105521.jpg",
    imageAlt: "Technology background texture",
  },
  {
    role: "Hardware & Firmware",
    title: "Electrical & Embedded Team",
    description: "Develops sensing architectures, circuit integration, embedded logic, and structured hardware validation workflows.",
    imageSrc: "https://img.b2bpic.net/free-photo/solar-panels-factory-shareholders-doing-competitor-analysis-looking-files_482257-126909.jpg",
    imageAlt: "Solar panels factory shareholders doing competitor analysis looking over files",
  },
  {
    role: "Software & Platforms",
    title: "Digital Engineering Team",
    description: "Builds dependable web interfaces, device connectivity layers, and tailored tools that make complex systems clear to operate.",
    imageSrc: "https://img.b2bpic.net/free-photo/staff-members-photovoltaics-factory-reviewing-system-logs_482257-117827.jpg",
    imageAlt: "Staff members in photovoltaics factory reviewing system logs",
  },
  {
    role: "Coordination & Delivery",
    title: "Strategy & Collaboration",
    description: "Guides technical scoping, milestone planning, and cross-disciplinary communication from first conversation to handover.",
    imageSrc: "https://img.b2bpic.net/free-photo/creative-people-sitting-table-boardroom_171337-5926.jpg",
    imageAlt: "Creative people sitting at table in boardroom",
  },
];

const SOLUTION_ITEMS = [
  {
    number: "01",
    title: "Smart Industrial Systems",
    description: "Integrated monitoring, control, and instrumentation designed to streamline technical workflows and improve operational visibility.",
    imageSrc: "https://img.b2bpic.net/free-photo/scene-with-business-person-working-futuristic-office-job_23-2151003722.jpg",
    imageAlt: "Scene with business person working futuristic office job"
  },
  {
    number: "02",
    title: "Automation & Robotics",
    description: "Dependable automated assemblies and precision mechanisms engineered for repeatable motion, handling, and process support.",
    imageSrc: "https://img.b2bpic.net/free-photo/ai-powered-device-concept_23-2151924143.jpg",
    imageAlt: "Ai powered device concept"
  },
  {
    number: "03",
    title: "Digital Engineering Platforms",
    description: "Purpose-built web tools, operational dashboards, and software workflows connecting hardware systems with intuitive user control.",
    imageSrc: "https://img.b2bpic.net/free-photo/transistors_1160-25.jpg",
    imageAlt: "Transistors"
  },
  {
    number: "04",
    title: "Connected IoT Architecture",
    description: "Sensor nodes, embedded firmware, and structured communication pipelines built for dependable operation across field environments.",
    imageSrc: "https://img.b2bpic.net/free-photo/computer-dark-room-with-graphs-screen_169016-54998.jpg",
    imageAlt: "Computer in a dark room with graphs on the screen"
  },
  {
    number: "05",
    title: "Rapid Prototyping & R&D",
    description: "Functional proof-of-concept builds, CAD validation, and iterative lab testing to verify feasibility before full production.",
    imageSrc: "https://img.b2bpic.net/free-photo/smartwatch-with-message-icons-world-map_1134-386.jpg",
    imageAlt: "Smartwatch with message icons and a world map"
  },
  {
    number: "06",
    title: "Sustainable Engineering",
    description: "Resource-conscious designs prioritizing energy efficiency, repairability, and durable material choices for lasting value.",
    imageSrc: "https://img.b2bpic.net/free-photo/d-printing-progress_93675-131834.jpg",
    imageAlt: "D printing in progress"
  }
];

const HERO_TRAIL_ITEMS = [
  { imageSrc: PROJECT_ITEMS[0].imageSrc, imageAlt: PROJECT_ITEMS[0].imageAlt },
  { imageSrc: SOLUTION_ITEMS[0].imageSrc, imageAlt: SOLUTION_ITEMS[0].imageAlt },
  { imageSrc: PROJECT_ITEMS[1].imageSrc, imageAlt: PROJECT_ITEMS[1].imageAlt },
  { imageSrc: SOLUTION_ITEMS[1].imageSrc, imageAlt: SOLUTION_ITEMS[1].imageAlt },
  { imageSrc: PROJECT_ITEMS[2].imageSrc, imageAlt: PROJECT_ITEMS[2].imageAlt },
  { imageSrc: SOLUTION_ITEMS[3].imageSrc, imageAlt: SOLUTION_ITEMS[3].imageAlt },
  { imageSrc: PROJECT_ITEMS[3].imageSrc, imageAlt: PROJECT_ITEMS[3].imageAlt },
  { imageSrc: SOLUTION_ITEMS[5].imageSrc, imageAlt: SOLUTION_ITEMS[5].imageAlt },
];

export default function HomePage() {
  return (
    <>
      <div id="hero" data-webild-section="HeroVideoScroll" data-webild-section-id="HeroVideoScroll-1" data-section="hero">
        <HeroVideoScroll
          textAnimation="slide-up"
          videoSrc="https://videos.pexels.com/video-files/6561920/6561920-hd_1280_720_25fps.mp4#_wi=1"
          posterSrc="https://img.b2bpic.net/free-photo/technicians-work-together-evaluate-solar-cell-technology-clean-energy-device_482257-130589.jpg"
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
          trailItems={HERO_TRAIL_ITEMS}
        />
      </div>

      <div id="about" data-webild-section="AboutTextFill" data-webild-section-id="AboutTextFill-1" data-section="about">
        <AboutTextFill
          textAnimation="slide-up"
          tag="About Us"
          title="Practical engineering built for complex, real-world challenges."
          description="We bring together technical rigor, iterative prototyping, and thoughtful design to turn ambitious ideas into dependable systems."
          primaryButton={{
            text: "Our Expertise",
            href: "#expertise"
          }}
          imageSrc="https://img.b2bpic.net/free-photo/corporate-modern-business-people_23-2147704558.jpg"
          imageAlt="Corporate modern business people"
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

      <div id="solutions" data-webild-section="StackingCardsIntro" data-webild-section-id="StackingCardsIntro-1" data-section="solutions">
        <StackingCardsIntro
          textAnimation="slide-up"
          tag="Innovation & Solutions"
          title="Solutions Built to Perform"
          description="From early concept exploration to functional deployment, our engineering solutions address practical challenges with precision and clarity."
          ariaLabel="Innovation and solutions"
          items={SOLUTION_ITEMS}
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
            variant="slide-up"
            tag="h2"
            className="md:max-w-8/10 text-3xl md:text-5xl 2xl:text-6xl leading-[1.15] font-semibold text-center text-balance"
          />
          <WordByWordReveal
            text="Adaptable technical solutions shaped around real operational environments and industry requirements."
            variant="slide-up"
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
          textAnimation="slide-up"
        />
      </div>

      <div id="contact" data-webild-section="ContactParallaxCard" data-webild-section-id="ContactParallaxCard-1" data-section="contact">
        <ContactParallaxCard
          title="Business Collaboration Enquiry"
          videoSrc="https://videos.pexels.com/video-files/6561920/6561920-hd_1280_720_25fps.mp4#_wi=2"
          posterSrc="https://img.b2bpic.net/free-photo/detail-shot-skyscrapers_1359-546.jpg"
          imageAlt="Modern corporate skyscrapers glass facade"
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
