"use client";

import { useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import WordByWordReveal from "@/components/animation/WordByWordReveal";
import ShaderCanvas from "@/components/effects/ShaderCanvas";
import AvatarGroup from "@/components/display/AvatarGroup";
import Media from "@/components/kit/Media";
import { localMediaSrc } from "@/components/kit/mediaSrc";
import "@/components/kit/videoPlayback";

type HeroPortal = {
  index: string;
  label: string;
  subtitle: string;
  href: string;
};

type HeroVideoScrollProps = {
  videoSrc?: string;
  posterSrc?: string;
  logoSrc?: string;
  logoAlt?: string;
  tag: string;
  tagline?: string;
  title: string;
  description: string;
  primaryButton: { text: string; href: string };
  secondaryButton?: { text: string; href: string };
  avatarsSrc?: string[];
  avatarsLabel?: string;
  textAnimation: "slide-up" | "fade-blur" | "fade";
  portals?: HeroPortal[];
};

// Subtle golden light caustics overlaid softly over the auto-playing background video
const HERO_OVERLAY_SHADER = `
void main() {
  vec2 uv = gl_FragCoord.xy / max(u_resolution, vec2(1.0));
  float asp = u_resolution.x / max(u_resolution.y, 1.0);
  vec2 p = (uv - 0.5) * vec2(asp, 1.0);
  vec2 m = (u_mouse - 0.5) * vec2(asp, 1.0);
  float t = u_time * 0.45;
  float r = length(p - m * 0.65);
  float ring = sin(r * 18.0 - t * 2.2) * exp(-r * 2.1);
  float glow = exp(-r * 2.6) * 0.45;
  float ribbon = exp(-pow((uv.y - (0.3 + 0.16 * sin(uv.x * 3.8 + t * 0.7))) * 4.0, 2.0)) * 0.22;
  vec3 col = u_color2 * clamp(glow * 0.55 + max(ring, 0.0) * 0.22 + ribbon, 0.0, 0.42);
  gl_FragColor = vec4(col, 1.0);
}
`;

const HeroVideoScroll = ({
  videoSrc,
  posterSrc,
  logoSrc,
  logoAlt = "Brand emblem",
  tag,
  tagline,
  title,
  description,
  primaryButton,
  secondaryButton,
  avatarsSrc,
  avatarsLabel,
  textAnimation,
  portals = [],
}: HeroVideoScrollProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();

  return (
    <section
      ref={sectionRef}
      aria-label="Hero section"
      className="relative flex min-h-svh w-full flex-col justify-between overflow-hidden bg-foreground"
    >
      {/* Standard auto-playing looping background video (no scroll scrubbing) */}
      <div className="absolute inset-0 overflow-hidden">
        {videoSrc ? (
          <video
            data-webild-media=""
            src={localMediaSrc(videoSrc)}
            poster={localMediaSrc(posterSrc)}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            className="h-full w-full object-cover"
          />
        ) : (
          posterSrc && (
            <Media
              src={posterSrc}
              alt=""
              className="h-full w-full object-cover"
            />
          )
        )}

        {/* Cinematic dark gradient scrim for crisp typography contrast */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/70 via-black/45 to-black/85 lg:bg-gradient-to-r lg:from-black/80 lg:via-black/50 lg:to-black/40"
        />

        {/* Subtle interactive WebGL glow layer following pointer */}
        {!reduceMotion && (
          <ShaderCanvas
            fragmentShader={HERO_OVERLAY_SHADER}
            colors={["--primary", "--background", "--accent", "--foreground"]}
            speed={1}
            className="mix-blend-screen opacity-55"
          />
        )}

        {/* Subtle bottom vignette so the page portal dock reads cleanly */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-black/85 via-black/40 to-transparent"
        />
      </div>

      {/* Animated geometric orbital emblem on desktop right side */}
      {logoSrc && (
        <motion.div
          aria-hidden="true"
          initial={reduceMotion ? false : { opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute right-[5%] top-[44%] -translate-y-1/2 hidden xl:flex size-[18rem] 2xl:size-[21rem] items-center justify-center"
        >
          <motion.div
            animate={reduceMotion ? undefined : { rotate: 360 }}
            transition={{ duration: 42, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 rounded-full border border-dashed border-accent/40"
          />
          <motion.div
            animate={reduceMotion ? undefined : { rotate: -360 }}
            transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
            className="absolute inset-6 rounded-full border border-white/15"
          >
            <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 size-3 rounded-full bg-accent shadow-[0_0_18px_var(--accent)]" />
          </motion.div>
          <div className="relative flex size-[8.5rem] 2xl:size-[9.5rem] items-center justify-center rounded-full border border-white/25 bg-white/95 p-4 shadow-2xl">
            <Media
              src={logoSrc}
              alt=""
              style={{ clipPath: "inset(0 0 4.5% 0)" }}
              className="h-full w-full object-contain"
            />
          </div>
        </motion.div>
      )}

      {/* Main hero content */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-6 pt-28 pb-10 sm:pt-32">
        <div className="flex w-full flex-col gap-4 md:w-8/10 lg:w-7/10 xl:w-62/100 [text-shadow:0_2px_20px_rgb(0_0_0/0.45)]">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap items-center gap-2.5 [text-shadow:none]"
          >
            <div className="inline-flex items-center gap-2.5 px-3 py-1.5 text-sm card rounded w-fit text-foreground">
              {logoSrc && (
                <Media
                  src={logoSrc}
                  alt={logoAlt}
                  style={{ clipPath: "inset(0 0 4.5% 0)" }}
                  className="h-5 w-7 object-contain shrink-0"
                />
              )}
              <span>{tag}</span>
            </div>
            {tagline && (
              <span className="inline-flex items-center gap-2 rounded border border-white/25 bg-white/10 px-3 py-1.5 font-mono text-[11px] tracking-[0.14em] uppercase text-white/95 backdrop-blur-sm">
                <span className="size-1.5 rounded-full bg-accent animate-pulse" />
                <span>{tagline}</span>
              </span>
            )}
          </motion.div>

          <WordByWordReveal
            text={title}
            variant={textAnimation}
            tag="h1"
            immediate
            className="text-4xl sm:text-5xl md:text-6xl 2xl:text-7xl leading-[1.08] font-semibold text-white text-balance"
          />

          <WordByWordReveal
            text={description}
            variant={textAnimation}
            tag="p"
            immediate
            className="max-w-xl text-base md:text-lg 2xl:text-xl text-white/90 leading-snug text-balance"
          />

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap gap-3 pt-2 [text-shadow:none]"
          >
            <a
              href={primaryButton.href}
              className="group inline-flex items-center justify-center gap-2 h-11 px-6 text-sm rounded-lg cursor-pointer btn-primary bg-background text-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
            >
              <span>{primaryButton.text}</span>
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={1.7} />
            </a>
            {secondaryButton && (
              <a
                href={secondaryButton.href}
                className="inline-flex items-center justify-center h-11 px-6 text-sm rounded-lg cursor-pointer border border-white/25 bg-white/10 text-white backdrop-blur-sm transition-colors hover:bg-white/20"
              >
                {secondaryButton.text}
              </a>
            )}
          </motion.div>

          {avatarsSrc && avatarsSrc.length > 0 && (
            <div className="mt-3">
              <AvatarGroup
                avatarsSrc={avatarsSrc}
                size="lg"
                label={avatarsLabel}
                labelClassName="text-primary-foreground"
              />
            </div>
          )}
        </div>
      </div>

      {/* Bottom quick-navigation portal dock to jump across split pages */}
      {portals.length > 0 && (
        <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-8">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5"
          >
            {portals.map((portal, idx) => (
              <motion.a
                key={portal.href}
                href={portal.href}
                initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.55,
                  delay: 0.42 + idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={reduceMotion ? undefined : { y: -4 }}
                className="group relative flex flex-col justify-between gap-2.5 overflow-hidden rounded-[var(--radius)] border border-white/20 bg-black/45 p-3.5 text-white backdrop-blur-md transition-colors duration-300 hover:border-accent hover:bg-white/15"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] text-accent">{portal.index}</span>
                  <ArrowUpRight
                    className="size-3.5 text-white/60 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                    strokeWidth={1.7}
                  />
                </div>
                <div className="flex flex-col">
                  <span className="font-serif text-base sm:text-lg leading-tight text-white">
                    {portal.label}
                  </span>
                  <span className="text-[11px] text-white/65 truncate">{portal.subtitle}</span>
                </div>
              </motion.a>
            ))}
          </motion.div>
        </div>
      )}
    </section>
  );
};

export default HeroVideoScroll;
