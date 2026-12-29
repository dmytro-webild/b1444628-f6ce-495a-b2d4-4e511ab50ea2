import { useEffect, useState, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight, Sparkles, X, ZoomIn } from "lucide-react";
import CursorPhotoTrail, { type CursorPhotoTrailItem } from "@/components/animation/CursorPhotoTrail";
import ShaderCanvas from "@/components/effects/ShaderCanvas";
import NextPagePortal from "@/components/effects/NextPagePortal";
import AppearOnScroll from "@/components/animation/AppearOnScroll";
import WordByWordReveal from "@/components/animation/WordByWordReveal";
import PointerTilt from "@/components/kit/PointerTilt";
import { usePointer } from "@/components/kit/usePointer";
import Media from "@/components/kit/Media";
import { CEFABEX_ACHIEVEMENTS, CEFABEX_INFO, CEFABEX_MEDIA } from "@/data/cefabex";

const TRAIL_ITEMS: CursorPhotoTrailItem[] = [
  {
    imageSrc: CEFABEX_MEDIA.logo.src,
    imageAlt: CEFABEX_MEDIA.logo.alt,
    fit: "contain",
    bgClass: "bg-white",
    trimBottom: true,
  },
  {
    imageSrc: CEFABEX_MEDIA.founder.src,
    imageAlt: CEFABEX_MEDIA.founder.alt,
    fit: "contain",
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
    fit: "contain",
    bgClass: "bg-white",
  },
  {
    imageSrc: CEFABEX_MEDIA.rover.src,
    imageAlt: CEFABEX_MEDIA.rover.alt,
  },
];

type GalleryCategory = "All" | "Events" | "Hardware" | "Team" | "Brand";

type GalleryItem = {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  category: Exclude<GalleryCategory, "All">;
  description: string;
  imageSrc: string;
  imageAlt: string;
  fit: "cover" | "contain";
  bgClass?: string;
  trimBottom?: boolean;
};

const GALLERY_CATEGORIES: GalleryCategory[] = ["All", "Events", "Hardware", "Team", "Brand"];

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "ideation",
    title: CEFABEX_ACHIEVEMENTS[0].title,
    subtitle: CEFABEX_ACHIEVEMENTS[0].subtitle,
    badge: CEFABEX_ACHIEVEMENTS[0].badge,
    category: "Events",
    description: CEFABEX_ACHIEVEMENTS[0].description,
    imageSrc: CEFABEX_MEDIA.ideation.src,
    imageAlt: CEFABEX_MEDIA.ideation.alt,
    fit: "contain",
    bgClass: "bg-white",
  },
  {
    id: "rover",
    title: CEFABEX_ACHIEVEMENTS[1].title,
    subtitle: CEFABEX_ACHIEVEMENTS[1].subtitle,
    badge: CEFABEX_ACHIEVEMENTS[1].badge,
    category: "Hardware",
    description: CEFABEX_ACHIEVEMENTS[1].description,
    imageSrc: CEFABEX_MEDIA.rover.src,
    imageAlt: CEFABEX_MEDIA.rover.alt,
    fit: "cover",
    bgClass: "bg-secondary",
  },
  {
    id: "team",
    title: CEFABEX_ACHIEVEMENTS[2].title,
    subtitle: CEFABEX_ACHIEVEMENTS[2].subtitle,
    badge: CEFABEX_ACHIEVEMENTS[2].badge,
    category: "Team",
    description: CEFABEX_ACHIEVEMENTS[2].description,
    imageSrc: CEFABEX_MEDIA.team.src,
    imageAlt: CEFABEX_MEDIA.team.alt,
    fit: "cover",
    bgClass: "bg-secondary",
  },
  {
    id: "founder",
    title: CEFABEX_INFO.founderName,
    subtitle: `${CEFABEX_INFO.founderRole} · ${CEFABEX_INFO.name}`,
    badge: "Leadership",
    category: "Team",
    description:
      "Leading Business Development & Operations at Cefabex Innovations in Kanyakumari, guiding ideas from first conversation to working delivery.",
    imageSrc: CEFABEX_MEDIA.founder.src,
    imageAlt: CEFABEX_MEDIA.founder.alt,
    fit: "contain",
    bgClass: "bg-white",
  },
  {
    id: "logo",
    title: CEFABEX_INFO.name,
    subtitle: CEFABEX_INFO.tagline,
    badge: "Brand Emblem",
    category: "Brand",
    description:
      "The emblem representing our core philosophy—BUILD, REACH, GROW—across digital builds, smart hardware, branding, and student innovation.",
    imageSrc: CEFABEX_MEDIA.logo.src,
    imageAlt: CEFABEX_MEDIA.logo.alt,
    fit: "contain",
    bgClass: "bg-white",
    trimBottom: true,
  },
];

// Flowing interactive WebGL ripple mesh for the cursor photo trail canvas
const GALLERY_WEBGL_SHADER = `
float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}
float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}
void main() {
  vec2 uv = gl_FragCoord.xy / max(u_resolution, vec2(1.0));
  float asp = u_resolution.x / max(u_resolution.y, 1.0);
  vec2 p = (uv - 0.5) * vec2(asp, 1.0);
  vec2 m = (u_mouse - 0.5) * vec2(asp, 1.0);
  float t = u_time * 0.35;

  float d = length(p - m);
  float ripple = sin(d * 20.0 - t * 3.0) * exp(-d * 1.9);
  float spot = exp(-d * 2.8) * 0.45;
  float field = noise(p * 3.0 + vec2(t * 0.25, -t * 0.2));

  vec3 col = mix(u_color3 * 0.94, u_color2, clamp(spot * 0.55 + max(ripple, 0.0) * 0.2 + field * 0.14, 0.0, 0.48));
  col += u_color1 * smoothstep(0.65, 1.0, field) * 0.04;
  gl_FragColor = vec4(col, 1.0);
}
`;

function GalleryCard({
  item,
  index,
  onOpen,
}: {
  item: GalleryItem;
  index: number;
  onOpen: (item: GalleryItem) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const pointer = usePointer(ref);
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      layout
      initial={reduceMotion ? false : { opacity: 0, y: 26, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 14, scale: 0.95 }}
      transition={{
        duration: reduceMotion ? 0 : 0.45,
        delay: reduceMotion ? 0 : Math.min(index * 0.06, 0.3),
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`${index === 0 ? "md:col-span-2" : ""} h-full`}
    >
      <div ref={ref} className="h-full">
        <PointerTilt pointer={pointer} depth={0.35} className="h-full">
          <button
            type="button"
            onClick={() => onOpen(item)}
            className="group flex h-full w-full flex-col overflow-hidden rounded-[var(--radius)] border border-foreground/10 bg-card text-left text-card-foreground shadow-[0_1px_3px_0_rgb(0_0_0/0.04)] transition-colors duration-300 hover:border-accent cursor-pointer"
          >
            <div
              className={`relative w-full overflow-hidden ${
                item.fit === "contain"
                  ? `${item.bgClass ?? "bg-white"} p-4 aspect-[16/10]`
                  : `${item.bgClass ?? "bg-secondary"} aspect-[16/10]`
              }`}
            >
              <Media
                src={item.imageSrc}
                alt={item.imageAlt}
                loading="lazy"
                decoding="async"
                style={item.trimBottom ? { clipPath: "inset(0 0 4.5% 0)" } : undefined}
                className={`h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.04] ${
                  item.fit === "contain"
                    ? "object-contain"
                    : "object-cover object-top"
                }`}
              />
              <span className="absolute right-3 top-3 flex size-9 items-center justify-center rounded-full border border-white/25 bg-black/55 text-white opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:opacity-100">
                <ZoomIn className="size-4" strokeWidth={1.7} />
              </span>
            </div>
            <div className="flex flex-1 flex-col gap-2 border-t border-foreground/10 p-5 md:p-6">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-accent">
                  {item.badge}
                </span>
                <span className="rounded-full bg-secondary px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.08em] text-foreground/65">
                  {item.category}
                </span>
              </div>
              <h3 className="font-serif text-xl md:text-2xl leading-tight">{item.title}</h3>
              <p className="text-xs font-mono text-foreground/55">{item.subtitle}</p>
              <p className="mt-1 text-sm leading-relaxed text-foreground/75">
                {item.description}
              </p>
            </div>
          </button>
        </PointerTilt>
      </div>
    </motion.div>
  );
}

export default function GalleriesPage() {
  const [replayKey, setReplayKey] = useState(0);
  const [category, setCategory] = useState<GalleryCategory>("All");
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);
  const reduceMotion = useReducedMotion();

  const filteredItems =
    category === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === category);

  useEffect(() => {
    if (!lightboxItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxItem(null);
        return;
      }
      const idx = filteredItems.findIndex((item) => item.id === lightboxItem.id);
      if (idx === -1) return;
      if (e.key === "ArrowRight") {
        setLightboxItem(filteredItems[(idx + 1) % filteredItems.length]);
      } else if (e.key === "ArrowLeft") {
        setLightboxItem(filteredItems[(idx - 1 + filteredItems.length) % filteredItems.length]);
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxItem, filteredItems]);

  const stepLightbox = (delta: number) => {
    if (!lightboxItem || filteredItems.length === 0) return;
    const idx = filteredItems.findIndex((item) => item.id === lightboxItem.id);
    if (idx === -1) return;
    const nextIdx = (idx + delta + filteredItems.length) % filteredItems.length;
    setLightboxItem(filteredItems[nextIdx]);
  };

  return (
    <>
      {/* Dedicated interactive Cursor Photo Trail Stage with live WebGL ripple background */}
      <div
        id="galleries-trail"
        data-webild-section="GalleriesTrailStage"
        data-section="galleries-trail"
      >
        <section
          aria-label="Interactive cursor photo trail gallery"
          className="relative flex min-h-[86svh] w-full flex-col justify-between overflow-hidden bg-foreground pt-32 pb-10 cursor-crosshair select-none"
        >
          <ShaderCanvas
            fragmentShader={GALLERY_WEBGL_SHADER}
            colors={["--primary", "--background", "--accent", "--foreground"]}
            speed={1}
          />

          {/* Subtle architectural frame lines */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.06] bg-[radial-gradient(circle,var(--background)_1px,transparent_1.5px)] [background-size:28px_28px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-black/65 to-transparent"
          />

          {/* Moved Cursor Photo Trail */}
          <CursorPhotoTrail
            items={TRAIL_ITEMS}
            active
            listenOnParent
            playIntroOnMount
            replayKey={replayKey}
            allowClickBurst
            className="pointer-events-none absolute inset-0 z-10"
          />

          {/* Foreground heading over the interactive stage */}
          <div className="relative z-20 mx-auto my-auto flex w-full max-w-4xl flex-col items-center gap-4 px-6 text-center pointer-events-none">
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/40 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-accent backdrop-blur-md"
            >
              <Sparkles className="size-3.5" strokeWidth={1.7} />
              <span>Interactive Galleries</span>
            </motion.div>

            <WordByWordReveal
              text="Moments in Motion"
              variant="slide-up"
              tag="h1"
              immediate
              className="text-4xl sm:text-6xl md:text-7xl leading-[1.05] font-semibold text-white text-balance [text-shadow:0_8px_36px_rgb(0_0_0/0.55)]"
            />

            <motion.p
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-xl text-base md:text-lg leading-snug text-white/80 text-balance [text-shadow:0_4px_18px_rgb(0_0_0/0.5)]"
            >
              Move your cursor or tap anywhere across this canvas to reveal snapshots from our
              events, hardware prototypes, and team in Kanyakumari.
            </motion.p>
          </div>

          {/* Interactive bottom controls */}
          <div className="relative z-20 mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3 px-6">
            <span className="rounded-full border border-white/20 bg-black/45 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-white/80 backdrop-blur-md">
              Move · Click · Tap to reveal
            </span>
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => setReplayKey((k) => k + 1)}
                className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-full border border-accent/60 bg-accent px-5 text-xs sm:text-sm text-accent-foreground transition-transform hover:scale-[1.03] active:scale-[0.98]"
              >
                <Sparkles className="size-3.5" strokeWidth={1.8} />
                <span>Replay Photo Wave</span>
              </button>
              <a
                href="#achievements"
                className="inline-flex h-10 cursor-pointer items-center rounded-full border border-white/25 bg-black/45 px-5 text-xs sm:text-sm text-white backdrop-blur-md transition-colors hover:bg-white/20"
              >
                Browse Photos
              </a>
            </div>
          </div>
        </section>
      </div>

      {/* Achievements & Full Photo Collection */}
      <div
        id="achievements"
        data-webild-section="AchievementsGallery"
        data-section="achievements"
        className="py-16 md:py-20"
      >
        <section aria-label="Real moments and milestones" className="mx-auto w-full max-w-6xl px-6">
          <div className="flex flex-col items-center gap-3 text-center mb-10">
            <AppearOnScroll variant="fade">
              <div className="px-3 py-1 mb-1 text-sm card rounded w-fit">
                <p>Achievements &amp; Snapshots</p>
              </div>
            </AppearOnScroll>
            <WordByWordReveal
              text="Real Moments & Milestones"
              variant="slide-up"
              tag="h2"
              className="md:max-w-8/10 text-3xl md:text-5xl 2xl:text-6xl leading-[1.15] font-semibold text-center text-balance"
            />
            <WordByWordReveal
              text="Filter our photo collection and click any frame to inspect it up close."
              variant="slide-up"
              tag="p"
              className="md:max-w-7/10 text-base md:text-lg leading-snug text-center text-balance text-foreground/75"
            />

            <div
              role="tablist"
              aria-label="Filter gallery photos"
              className="mt-2 flex flex-wrap justify-center gap-2 rounded-full border border-foreground/10 bg-card/85 p-1.5 backdrop-blur-sm"
            >
              {GALLERY_CATEGORIES.map((cat) => {
                const active = category === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setCategory(cat)}
                    className={`relative cursor-pointer rounded-full px-4 py-2 text-xs sm:text-sm transition-colors ${
                      active ? "text-primary-foreground" : "text-foreground/70 hover:text-foreground"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="gallery-filter-pill"
                        transition={
                          reduceMotion
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 360, damping: 30 }
                        }
                        className="absolute inset-0 rounded-full bg-primary"
                      />
                    )}
                    <span className="relative z-10">{cat}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item, idx) => (
                <GalleryCard key={item.id} item={item} index={idx} onOpen={setLightboxItem} />
              ))}
            </AnimatePresence>
          </motion.div>
        </section>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            key="gallery-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setLightboxItem(null)}
            className="fixed inset-0 z-[1500] flex items-center justify-center bg-black/88 p-4 sm:p-8 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label={lightboxItem.title}
          >
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              aria-label="Close lightbox"
              className="absolute right-4 top-4 sm:right-6 sm:top-6 z-10 flex size-11 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition-colors hover:bg-accent hover:text-accent-foreground"
            >
              <X className="size-5" strokeWidth={1.7} />
            </button>

            {filteredItems.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    stepLightbox(-1);
                  }}
                  aria-label="Previous photo"
                  className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-10 flex size-11 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-black/50 text-white transition-colors hover:bg-accent hover:text-accent-foreground"
                >
                  <ChevronLeft className="size-5" strokeWidth={1.7} />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    stepLightbox(1);
                  }}
                  aria-label="Next photo"
                  className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-10 flex size-11 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-black/50 text-white transition-colors hover:bg-accent hover:text-accent-foreground"
                >
                  <ChevronRight className="size-5" strokeWidth={1.7} />
                </button>
              </>
            )}

            <motion.div
              key={lightboxItem.id}
              initial={reduceMotion ? false : { opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[90svh] w-full max-w-4xl flex-col overflow-hidden rounded-[var(--radius)] border border-white/15 bg-card text-card-foreground shadow-2xl"
            >
              <div className="relative flex max-h-[60svh] w-full items-center justify-center bg-white p-3">
                <Media
                  src={lightboxItem.imageSrc}
                  alt={lightboxItem.imageAlt}
                  style={lightboxItem.trimBottom ? { clipPath: "inset(0 0 4.5% 0)" } : undefined}
                  className="max-h-[56svh] w-auto object-contain rounded"
                />
              </div>
              <div className="flex flex-col gap-1.5 border-t border-foreground/10 p-5 sm:p-6">
                <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-accent">
                  {lightboxItem.badge}
                </span>
                <h3 className="font-serif text-2xl leading-tight">{lightboxItem.title}</h3>
                <p className="font-mono text-xs text-foreground/60">{lightboxItem.subtitle}</p>
                <p className="mt-1 text-sm leading-relaxed text-foreground/80">
                  {lightboxItem.description}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <NextPagePortal
        items={[
          {
            index: "01",
            label: "Projects",
            description: "Explore all eight builds, prototypes, and digital concepts.",
            href: "/projects",
          },
          {
            index: "02",
            label: "About",
            description: "Meet the founder and the team behind Cefabex Innovations.",
            href: "/about",
          },
          {
            index: "03",
            label: "Contact",
            description: "Start a conversation about your next idea.",
            href: "/contact",
          },
        ]}
      />
    </>
  );
}
