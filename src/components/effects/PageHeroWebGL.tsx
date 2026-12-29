"use client";

import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import ShaderCanvas from "@/components/effects/ShaderCanvas";
import WordByWordReveal from "@/components/animation/WordByWordReveal";
import Media from "@/components/kit/Media";
import { CEFABEX_INFO, CEFABEX_MEDIA } from "@/data/cefabex";

export type PageHeroVariant = "caustics" | "silk" | "ripples" | "aurora";

type Action = { text: string; href: string };

type PageHeroWebGLProps = {
  variant?: PageHeroVariant;
  badge: string;
  tagline?: string;
  title: string;
  description: string;
  primaryButton?: Action;
  secondaryButton?: Action;
  showEmblemOrb?: boolean;
  minHeightClass?: string;
  metaChips?: string[];
};

const SHADERS: Record<PageHeroVariant, string> = {
  // Flowing golden light caustics across deep charcoal
  caustics: `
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
  vec2 p = (uv - 0.5) * vec2(u_resolution.x / max(u_resolution.y, 1.0), 1.0);
  vec2 m = (u_mouse - 0.5) * 0.45;
  float t = u_time * 0.28;
  float v = 0.0;
  vec2 q = p * 2.4 + m;
  for (int i = 0; i < 3; i++) {
    q += vec2(sin(q.y * 2.2 + t + float(i)), cos(q.x * 2.1 - t * 0.9)) * 0.55;
    v += noise(q + t * 0.4) * (0.5 / float(i + 1));
  }
  float ridge = pow(1.0 - abs(sin(v * 6.283 + q.x)), 4.0);
  float glow = exp(-length(p - m * 1.1) * 2.1) * 0.35;
  vec3 base = u_color3 * 0.92;
  vec3 col = mix(base, u_color2, clamp(ridge * 0.34 + glow * 0.45, 0.0, 0.55));
  col += u_color1 * pow(ridge, 3.0) * 0.08;
  gl_FragColor = vec4(col, 1.0);
}
`,
  // Soft liquid silk ribbons bending toward cursor
  silk: `
void main() {
  vec2 uv = gl_FragCoord.xy / max(u_resolution, vec2(1.0));
  vec2 p = uv - 0.5;
  float t = u_time * 0.32;
  float dMouse = length(uv - u_mouse);
  float pull = exp(-dMouse * 3.4) * 0.14;
  float band = 0.0;
  for (int i = 0; i < 5; i++) {
    float fi = float(i);
    float y = p.y * 1.8 + sin(p.x * (2.6 + fi * 0.45) + t * (0.8 + fi * 0.12) + fi) * (0.24 + pull);
    float w = exp(-abs(y + (fi - 2.0) * 0.22) * (10.0 - fi * 0.6));
    band += w * (0.14 + 0.04 * sin(t + fi));
  }
  vec3 col = mix(u_color3 * 0.94, u_color2, clamp(band * 0.85, 0.0, 0.52));
  col += u_color1 * exp(-dMouse * 4.5) * 0.06;
  gl_FragColor = vec4(col, 1.0);
}
`,
  // Concentric interference ripples anchored near cursor
  ripples: `
void main() {
  vec2 uv = gl_FragCoord.xy / max(u_resolution, vec2(1.0));
  float asp = u_resolution.x / max(u_resolution.y, 1.0);
  vec2 p = (uv - 0.5) * vec2(asp, 1.0);
  vec2 m = (u_mouse - 0.5) * vec2(asp, 1.0);
  float t = u_time * 0.7;
  float r1 = length(p - m * 0.55);
  float r2 = length(p - vec2(0.45, 0.15));
  float r3 = length(p + vec2(0.48, 0.2));
  float w = sin(r1 * 22.0 - t * 2.1) * exp(-r1 * 1.5)
          + sin(r2 * 16.0 - t * 1.4) * exp(-r2 * 1.7) * 0.65
          + sin(r3 * 14.0 - t * 1.1) * exp(-r3 * 1.8) * 0.55;
  float crest = smoothstep(0.15, 0.95, w);
  float halo = exp(-r1 * 2.8) * 0.22;
  vec3 col = mix(u_color3 * 0.93, u_color2, clamp(crest * 0.3 + halo, 0.0, 0.52));
  col += u_color1 * smoothstep(0.75, 1.0, crest) * 0.07;
  gl_FragColor = vec4(col, 1.0);
}
`,
  // Sweeping warm golden aurora curtains
  aurora: `
float wave(vec2 p, float t, float freq, float shift) {
  return sin(p.x * freq + t + shift) * 0.5 + cos(p.x * freq * 0.6 - t * 0.7 + shift) * 0.5;
}
void main() {
  vec2 uv = gl_FragCoord.xy / max(u_resolution, vec2(1.0));
  vec2 m = u_mouse - 0.5;
  float t = u_time * 0.25;
  float w1 = wave(uv + m * 0.15, t, 4.2, 0.0);
  float w2 = wave(uv - m * 0.1, t * 1.15, 6.4, 2.2);
  float curtain1 = exp(-pow((uv.y - (0.58 + w1 * 0.18)) * 3.2, 2.0));
  float curtain2 = exp(-pow((uv.y - (0.36 + w2 * 0.16)) * 3.8, 2.0));
  float mixAmt = clamp(curtain1 * 0.38 + curtain2 * 0.28, 0.0, 0.56);
  vec3 col = mix(u_color3 * 0.93, u_color2, mixAmt);
  float glow = exp(-length(uv - u_mouse) * 3.0) * 0.16;
  col += u_color2 * glow * 0.6 + u_color1 * curtain1 * 0.045;
  gl_FragColor = vec4(col, 1.0);
}
`,
};

export default function PageHeroWebGL({
  variant = "caustics",
  badge,
  tagline = CEFABEX_INFO.tagline,
  title,
  description,
  primaryButton,
  secondaryButton,
  showEmblemOrb = true,
  minHeightClass = "min-h-[68svh]",
  metaChips,
}: PageHeroWebGLProps) {
  const reduceMotion = useReducedMotion();

  return (
    <section
      aria-label={badge}
      className={`relative flex ${minHeightClass} w-full flex-col justify-end overflow-hidden bg-foreground pt-32 md:pt-36 pb-14 md:pb-16`}
    >
      {/* Live interactive WebGL shader background */}
      <ShaderCanvas
        fragmentShader={SHADERS[variant]}
        colors={["--primary", "--background", "--accent", "--foreground"]}
        speed={1}
        className="opacity-95"
      />

      {/* Subtle architectural vignette & dot grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-black/25"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/35"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06] bg-[radial-gradient(circle,var(--background)_1px,transparent_1.5px)] [background-size:28px_28px]"
      />

      {/* Orbital emblem ring accent */}
      {showEmblemOrb && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[4%] top-1/2 -translate-y-1/2 hidden lg:flex size-[20rem] xl:size-[23rem] items-center justify-center"
        >
          <motion.div
            animate={reduceMotion ? undefined : { rotate: 360 }}
            transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 rounded-full border border-dashed border-accent/35"
          />
          <motion.div
            animate={reduceMotion ? undefined : { rotate: -360 }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            className="absolute inset-6 rounded-full border border-white/15"
          >
            <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 size-3 rounded-full bg-accent shadow-[0_0_16px_var(--accent)]" />
          </motion.div>
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, scale: 0.86 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex size-[11rem] xl:size-[12.5rem] items-center justify-center rounded-full border border-white/15 bg-white/95 p-6 shadow-2xl"
          >
            <Media
              src={CEFABEX_MEDIA.logo.src}
              alt=""
              style={{ clipPath: "inset(0 0 4.5% 0)" }}
              className="h-full w-full object-contain"
            />
          </motion.div>
        </div>
      )}

      {/* Hero Content */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-6">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className={`flex flex-col gap-3.5 ${
            showEmblemOrb ? "max-w-2xl lg:max-w-xl xl:max-w-2xl" : "max-w-3xl"
          }`}
        >
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="inline-flex items-center gap-2.5 w-fit rounded card px-3 py-1.5 text-sm text-foreground">
              <Media
                src={CEFABEX_MEDIA.logo.src}
                alt={CEFABEX_MEDIA.logo.alt}
                style={{ clipPath: "inset(0 0 4.5% 0)" }}
                className="h-5 w-7 object-contain shrink-0"
              />
              <span>{badge}</span>
            </div>
            {tagline && (
              <span className="rounded border border-white/25 bg-white/10 px-2.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-white/90 backdrop-blur-sm">
                {tagline}
              </span>
            )}
          </div>

          <WordByWordReveal
            text={title}
            variant="slide-up"
            tag="h1"
            immediate
            className="text-4xl sm:text-5xl md:text-6xl 2xl:text-7xl leading-[1.1] font-semibold text-white text-balance"
          />

          <WordByWordReveal
            text={description}
            variant="slide-up"
            tag="p"
            immediate
            className="max-w-2xl text-base md:text-lg 2xl:text-xl leading-snug text-white/85 text-balance"
          />

          {metaChips && metaChips.length > 0 && (
            <div className="flex flex-wrap gap-2 pt-1">
              {metaChips.map((chip, idx) => (
                <motion.span
                  key={chip}
                  initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.25 + idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                  className="rounded-full border border-white/20 bg-white/10 px-3 py-1 font-mono text-[11px] text-white/85 backdrop-blur-sm"
                >
                  {chip}
                </motion.span>
              ))}
            </div>
          )}

          {(primaryButton || secondaryButton) && (
            <div className="mt-2 flex flex-wrap gap-3">
              {primaryButton && (
                <a
                  href={primaryButton.href}
                  className="group inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-lg bg-background px-6 text-sm text-foreground transition-all hover:bg-accent hover:text-accent-foreground"
                >
                  <span>{primaryButton.text}</span>
                  <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={1.7} />
                </a>
              )}
              {secondaryButton && (
                <a
                  href={secondaryButton.href}
                  className="inline-flex h-11 cursor-pointer items-center justify-center rounded-lg border border-white/25 bg-white/10 px-6 text-sm text-white backdrop-blur-sm transition-colors hover:bg-white/20"
                >
                  {secondaryButton.text}
                </a>
              )}
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
