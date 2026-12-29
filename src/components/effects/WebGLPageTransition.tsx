"use client";

import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { CEFABEX_INFO } from "@/data/cefabex";

type TransitionContextValue = {
  navigateTo: (href: string) => void;
  isTransitioning: boolean;
  activeLabel: string;
};

const TransitionContext = createContext<TransitionContextValue>({
  navigateTo: () => {},
  isTransitioning: false,
  activeLabel: "",
});

const ROUTE_LABELS: Record<string, string> = {
  "/": "Home",
  "/about": "About",
  "/services": "Our Services",
  "/projects": "Projects",
  "/galleries": "Galleries",
  "/contact": "Contact",
};

const VERTEX_SHADER = `
attribute vec2 a_pos;
void main() {
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

// Organic liquid noise curtain wipe in obsidian (#1a1a1a) edged with warm gold (#c9a96e)
const FRAGMENT_SHADER = `
precision highp float;
uniform vec2 u_resolution;
uniform float u_progress; // 0 = clear, 1 = fully covered
uniform float u_mode;     // 0 = covering, 1 = revealing
uniform float u_dir;      // direction angle seed
uniform float u_time;
uniform vec3 u_dark;
uniform vec3 u_gold;
uniform vec3 u_cream;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.52;
  mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
  for (int i = 0; i < 4; i++) {
    v += a * noise(p);
    p = rot * p * 2.02 + vec2(1.7, 9.2);
    a *= 0.5;
  }
  return v;
}

void main() {
  vec2 uv = gl_FragCoord.xy / max(u_resolution, vec2(1.0));
  float aspect = u_resolution.x / max(u_resolution.y, 1.0);
  vec2 p = (uv - 0.5) * vec2(aspect, 1.0);

  // Rotate wave axis per transition for organic variety
  float c = cos(u_dir);
  float s = sin(u_dir);
  vec2 rp = mat2(c, -s, s, c) * p;

  float n1 = fbm(uv * vec2(3.6, 2.8) + vec2(u_time * 0.25, -u_time * 0.18));
  float n2 = fbm(uv * vec2(7.0, 5.5) - vec2(u_time * 0.15, u_time * 0.22));
  float wave = (n1 * 0.65 + n2 * 0.35 - 0.5) * 0.52;

  float coord = (rp.y + 0.85) / 1.7 + wave;
  float edgeWidth = 0.075;

  float alpha = 0.0;
  float rim = 0.0;
  float outerGlow = 0.0;

  if (u_mode < 0.5) {
    // Covering: sweep in
    float sweep = mix(-0.45, 1.45, u_progress);
    alpha = smoothstep(sweep + edgeWidth, sweep - edgeWidth, coord);
    float dist = abs(coord - sweep);
    rim = exp(-dist * dist * 420.0) * sin(u_progress * 3.14159265);
    outerGlow = exp(-dist * dist * 65.0) * 0.35 * sin(u_progress * 3.14159265);
  } else {
    // Revealing: sweep out continuing forward
    float sweep = mix(-0.45, 1.45, u_progress);
    alpha = smoothstep(sweep - edgeWidth, sweep + edgeWidth, coord);
    float dist = abs(coord - sweep);
    rim = exp(-dist * dist * 380.0) * sin((1.0 - u_progress) * 3.14159265);
    outerGlow = exp(-dist * dist * 60.0) * 0.32 * sin((1.0 - u_progress) * 3.14159265);
  }

  // Subtle flowing caustic sheen inside the covered veil
  float caustic = fbm(uv * vec2(4.2, 3.0) + vec2(u_time * 0.18, u_time * 0.12));
  vec3 veilColor = mix(u_dark, u_dark * 1.38 + u_gold * 0.09, smoothstep(0.35, 0.85, caustic));

  // Fine film grain
  float grain = (hash(gl_FragCoord.xy + fract(u_time) * 100.0) - 0.5) * 0.03;
  veilColor += grain;

  // Gold caustic edge ribbon
  vec3 edgeColor = mix(u_gold, u_cream, 0.35);
  vec3 finalRgb = mix(veilColor, edgeColor, clamp(rim * 1.15, 0.0, 1.0));
  float finalAlpha = clamp(alpha + rim * 0.92 + outerGlow, 0.0, 1.0);

  if (alpha > 0.02) {
    finalRgb += u_gold * outerGlow * 0.45;
  }

  gl_FragColor = vec4(finalRgb, finalAlpha);
}
`;

function resolveThemeRgb(varName: string, fallback: [number, number, number]): [number, number, number] {
  if (typeof document === "undefined") return fallback;
  const probe = document.createElement("span");
  probe.style.color = `var(${varName})`;
  document.body.appendChild(probe);
  const raw = getComputedStyle(probe).color;
  probe.remove();
  const match = raw.match(/[\d.]+/g);
  if (!match || match.length < 3) return fallback;
  return [Number(match[0]) / 255, Number(match[1]) / 255, Number(match[2]) / 255];
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function splitHref(href: string): { path: string; hash: string } {
  const hashIndex = href.indexOf("#");
  if (hashIndex === -1) {
    return { path: href || "/", hash: "" };
  }
  const pathPart = href.slice(0, hashIndex);
  return {
    path: pathPart || "/",
    hash: href.slice(hashIndex + 1),
  };
}

function normalizePath(path: string): string {
  if (!path || path === "/") return "/";
  return path.replace(/\/+$/, "") || "/";
}

function labelForPath(path: string): string {
  const normalized = normalizePath(path);
  return ROUTE_LABELS[normalized] ?? CEFABEX_INFO.shortName;
}

export function WebGLPageTransitionProvider({ children }: { children: ReactNode }) {
  const navigate = useNavigate();
  const location = useLocation();
  const reduceMotion = useReducedMotion();

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const glStateRef = useRef<{
    gl: WebGLRenderingContext;
    program: WebGLProgram;
    buffer: WebGLBuffer;
    uRes: WebGLUniformLocation | null;
    uProgress: WebGLUniformLocation | null;
    uMode: WebGLUniformLocation | null;
    uDir: WebGLUniformLocation | null;
    uTime: WebGLUniformLocation | null;
    uDark: WebGLUniformLocation | null;
    uGold: WebGLUniformLocation | null;
    uCream: WebGLUniformLocation | null;
  } | null>(null);

  const busyRef = useRef(false);
  const rafRef = useRef(0);
  const countRef = useRef(0);
  const [phase, setPhase] = useState<"idle" | "cover" | "hold" | "reveal">("idle");
  const [targetLabel, setTargetLabel] = useState("");
  const [fallbackVisible, setFallbackVisible] = useState(false);

  // Initialize WebGL context once for crisp zero-lag transitions
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || reduceMotion) return;

    const gl = canvas.getContext("webgl", {
      alpha: true,
      antialias: false,
      premultipliedAlpha: false,
      depth: false,
      stencil: false,
    });
    if (!gl) return;

    const compile = (type: number, source: string) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vs = compile(gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compile(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;

    const buffer = gl.createBuffer();
    if (!buffer) return;
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);

    const aPos = gl.getAttribLocation(program, "a_pos");
    gl.useProgram(program);
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

    glStateRef.current = {
      gl,
      program,
      buffer,
      uRes: gl.getUniformLocation(program, "u_resolution"),
      uProgress: gl.getUniformLocation(program, "u_progress"),
      uMode: gl.getUniformLocation(program, "u_mode"),
      uDir: gl.getUniformLocation(program, "u_dir"),
      uTime: gl.getUniformLocation(program, "u_time"),
      uDark: gl.getUniformLocation(program, "u_dark"),
      uGold: gl.getUniformLocation(program, "u_gold"),
      uCream: gl.getUniformLocation(program, "u_cream"),
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = Math.max(1, Math.floor(window.innerWidth * dpr));
      const h = Math.max(1, Math.floor(window.innerHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, w, h);
    };

    resize();
    window.addEventListener("resize", resize);

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(rafRef.current);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      glStateRef.current = null;
    };
  }, [reduceMotion]);

  const scrollToHashOrTop = useCallback((hash: string) => {
    if (hash) {
      window.setTimeout(() => {
        const el = document.getElementById(hash);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        } else {
          window.scrollTo({ top: 0, behavior: "auto" });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    }
  }, []);

  const navigateTo = useCallback(
    (href: string) => {
      if (!href) return;
      if (href.startsWith("http://") || href.startsWith("https://") || href.startsWith("mailto:") || href.startsWith("tel:")) {
        return;
      }

      // Same-page hash link
      if (href.startsWith("#")) {
        scrollToHashOrTop(href.slice(1));
        return;
      }

      const { path, hash } = splitHref(href);
      const targetPath = normalizePath(path);
      const currentPath = normalizePath(location.pathname);

      // Already on the destination page
      if (targetPath === currentPath) {
        scrollToHashOrTop(hash);
        return;
      }

      if (busyRef.current) return;
      busyRef.current = true;
      setTargetLabel(labelForPath(targetPath));

      const glState = glStateRef.current;

      // Reduced motion or no WebGL fallback
      if (reduceMotion || !glState) {
        setFallbackVisible(true);
        setPhase("hold");
        window.setTimeout(() => {
          navigate(targetPath);
          scrollToHashOrTop(hash);
          window.setTimeout(() => {
            setFallbackVisible(false);
            setPhase("idle");
            busyRef.current = false;
          }, 180);
        }, reduceMotion ? 0 : 220);
        return;
      }

      const { gl, program, uRes, uProgress, uMode, uDir, uTime, uDark, uGold, uCream } = glState;
      const dark = resolveThemeRgb("--foreground", [0.102, 0.102, 0.102]);
      const gold = resolveThemeRgb("--accent", [0.788, 0.663, 0.431]);
      const cream = resolveThemeRgb("--background", [0.98, 0.973, 0.961]);

      gl.useProgram(program);
      gl.uniform2f(uRes, gl.canvas.width, gl.canvas.height);
      gl.uniform3fv(uDark, dark);
      gl.uniform3fv(uGold, gold);
      gl.uniform3fv(uCream, cream);

      // Rotate wave direction smoothly across transitions
      const dirAngles = [0.24, -0.35, 0.52, -0.18];
      const angle = dirAngles[countRef.current % dirAngles.length];
      countRef.current += 1;
      gl.uniform1f(uDir, angle);

      const coverMs = 560;
      const holdMs = 180;
      const revealMs = 600;
      const origin = performance.now();
      let didNavigate = false;

      setPhase("cover");

      const tick = (now: number) => {
        const elapsed = now - origin;
        gl.useProgram(program);
        gl.uniform1f(uTime, elapsed / 1000);
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);

        if (elapsed < coverMs) {
          const p = easeInOutCubic(elapsed / coverMs);
          gl.uniform1f(uMode, 0.0);
          gl.uniform1f(uProgress, p);
          gl.drawArrays(gl.TRIANGLES, 0, 3);
          rafRef.current = requestAnimationFrame(tick);
          return;
        }

        if (!didNavigate) {
          didNavigate = true;
          navigate(targetPath);
          scrollToHashOrTop(hash);
          setPhase("hold");
        }

        if (elapsed < coverMs + holdMs) {
          gl.uniform1f(uMode, 0.0);
          gl.uniform1f(uProgress, 1.0);
          gl.drawArrays(gl.TRIANGLES, 0, 3);
          rafRef.current = requestAnimationFrame(tick);
          return;
        }

        const revealElapsed = elapsed - (coverMs + holdMs);
        if (revealElapsed < revealMs) {
          if (revealElapsed < 40) setPhase("reveal");
          const p = easeInOutCubic(revealElapsed / revealMs);
          gl.uniform1f(uMode, 1.0);
          gl.uniform1f(uProgress, p);
          gl.drawArrays(gl.TRIANGLES, 0, 3);
          rafRef.current = requestAnimationFrame(tick);
          return;
        }

        // Done — clear canvas and unlock
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        setPhase("idle");
        busyRef.current = false;
      };

      cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(tick);
    },
    [location.pathname, navigate, reduceMotion, scrollToHashOrTop]
  );

  // Intercept every internal anchor click across the whole site so all links get WebGL transitions
  useEffect(() => {
    const onDocumentClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
        return;
      }
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!anchor) return;
      if (anchor.target === "_blank" || anchor.hasAttribute("download")) return;

      const rawHref = anchor.getAttribute("href") || "";
      if (!rawHref) return;
      if (/^(https?:|mailto:|tel:|javascript:)/i.test(rawHref)) return;

      // In-page anchors stay native smooth scroll
      if (rawHref.startsWith("#")) return;

      e.preventDefault();
      navigateTo(rawHref);
    };

    document.addEventListener("click", onDocumentClick);
    return () => document.removeEventListener("click", onDocumentClick);
  }, [navigateTo]);

  const contextValue = useMemo<TransitionContextValue>(
    () => ({
      navigateTo,
      isTransitioning: phase !== "idle",
      activeLabel: targetLabel,
    }),
    [navigateTo, phase, targetLabel]
  );

  const showLabel = phase === "cover" || phase === "hold";

  return (
    <TransitionContext.Provider value={contextValue}>
      {children}

      {/* Fullscreen WebGL shader curtain */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className={`fixed inset-0 z-[2000] h-full w-full pointer-events-none ${
          phase === "idle" ? "opacity-0" : "opacity-100"
        }`}
      />

      {/* CSS fallback overlay for browsers without WebGL */}
      <AnimatePresence>
        {fallbackVisible && (
          <motion.div
            key="transition-fallback"
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[1999] bg-foreground pointer-events-none"
          />
        )}
      </AnimatePresence>

      {/* Mid-transition route title & animated gold emblem */}
      <AnimatePresence>
        {showLabel && (
          <motion.div
            key="transition-label"
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1.04, y: -12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[2001] flex flex-col items-center justify-center gap-4 pointer-events-none select-none"
          >
            <div className="relative flex size-14 items-center justify-center">
              <motion.span
                animate={{ rotate: 360 }}
                transition={{ duration: 2.2, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 rounded-full border border-accent/40 border-t-accent"
              />
              <span className="size-2.5 rounded-full bg-accent shadow-[0_0_20px_var(--accent)]" />
            </div>
            <div className="flex flex-col items-center gap-1 text-center">
              <span className="font-mono text-[11px] uppercase tracking-[0.26em] text-accent">
                {CEFABEX_INFO.tagline}
              </span>
              <span className="font-serif text-3xl sm:text-5xl tracking-tight text-background">
                {targetLabel}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </TransitionContext.Provider>
  );
}
