"use client";

import { useRef, useState, useEffect, type ReactNode } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  animate,
  motion,
  AnimatePresence,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionStyle,
  type MotionValue,
} from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { localMediaSrc } from "@/components/kit/mediaSrc";
import { primeVideo } from "@/components/kit/videoPlayback";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

gsap.registerPlugin(ScrollTrigger);

interface ScrollPacedVideoProps {
  videoSrc?: string;
  posterSrc?: string;
  titles?: string[];
  titleRange?: [number, number];
  children?: ReactNode;
  backgroundLayer?: ReactNode;
  foregroundLayer?: ReactNode;
  overlayClassName?: string;
  renderLoader?: (state: { isLoaded: boolean; dismiss: () => void }) => ReactNode;
  onReadyChange?: (ready: boolean) => void;
  scrollLength?: string;
  stillOnReducedMotion?: boolean;
  showProgressBar?: boolean;
  ariaLabel?: string;
  className?: string;
}

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

const ZoomWord = ({
  word,
  index,
  total,
  enter,
  leave,
  origin,
  reduce,
}: {
  word: string;
  index: number;
  total: number;
  enter: MotionValue<number>;
  leave: MotionValue<number>;
  origin?: string;
  reduce: boolean;
}) => {
  const gap = total > 1 ? Math.min(0.08, 0.5 / (total - 1)) : 0;
  const length = 1 - (total - 1) * gap;
  const grown = useTransform(enter, (v) => clamp01((v - index * gap) / length));
  const gone = useTransform(leave, (v) => clamp01((v - (total - 1 - index) * gap) / length) ** 2);
  const scale = useTransform(() => (reduce ? 1 : grown.get() * (1 + gone.get())));
  const opacity = useTransform(() => grown.get() * (1 - gone.get()));
  const filter = useTransform(() => {
    const blur = 8 * (1 - grown.get() + gone.get());
    return reduce || blur < 0.05 ? "none" : `blur(${blur}px)`;
  });
  const color = useTransform(grown, (v) => (v < 0.999 ? "var(--accent)" : "#ffffff"));
  return (
    <motion.div
      data-word
      className="inline-block whitespace-nowrap will-change-transform"
      style={{ scale, opacity, filter, color, transformOrigin: origin } as MotionStyle}
    >
      {word}
    </motion.div>
  );
};

const ZoomTitle = ({
  text,
  index,
  count,
  progress,
  reduce,
  scrollTriggered,
}: {
  text: string;
  index: number;
  count: number;
  progress: MotionValue<number>;
  reduce: boolean;
  scrollTriggered: boolean;
}) => {
  const ref = useRef<HTMLHeadingElement>(null);
  const [origins, setOrigins] = useState<string[]>([]);
  const words = text.split(/\s+/).filter(Boolean);
  const intro = useMotionValue(reduce ? 1 : 0);

  const enter = useTransform(() => {
    if (!scrollTriggered && index === 0) return intro.get();
    if (scrollTriggered) {
      return clamp01((progress.get() * count - index) / 0.35);
    }
    return clamp01((progress.get() * count - index + 0.05) / 0.4);
  });

  const leave = useTransform(progress, (v) =>
    index === count - 1 ? 0 : clamp01((v * count - index - 0.6) / 0.4)
  );

  useEffect(() => {
    if (scrollTriggered || index !== 0 || reduce) return;
    const controls = animate(intro, 1, { duration: 0.8, ease: [0.22, 0.6, 0.36, 1] });
    return () => controls.stop();
  }, [index, intro, reduce, scrollTriggered]);

  useEffect(() => {
    const box = ref.current;
    if (!box) return;
    const measure = () =>
      setOrigins(
        Array.from(
          box.querySelectorAll<HTMLElement>("[data-word]"),
          (word) => `${box.offsetWidth / 2 - word.offsetLeft}px ${box.offsetHeight / 2 - word.offsetTop}px`
        )
      );
    measure();
    document.fonts.ready.then(measure);
    const observer = new ResizeObserver(measure);
    observer.observe(box);
    return () => observer.disconnect();
  }, [text]);

  return (
    <div className="pointer-events-none absolute inset-0 flex items-center justify-center px-[6vw]">
      <h2
        ref={ref}
        aria-label={text}
        className="relative font-serif max-w-[13em] text-center text-[clamp(3rem,10vw,7.5rem)] leading-[1.02] tracking-[0.04em] text-balance text-white [text-shadow:0_6px_32px_rgb(0_0_0/0.45)]"
      >
        {words.map((word, w) => (
          <div key={`${text}-${w}-${word}`} aria-hidden="true" className="inline">
            {w > 0 && " "}
            <ZoomWord
              word={word}
              index={w}
              total={words.length}
              enter={enter}
              leave={leave}
              origin={origins[w]}
              reduce={reduce}
            />
          </div>
        ))}
      </h2>
    </div>
  );
};

const ScrollPacedVideo = ({
  videoSrc,
  posterSrc,
  titles = [],
  titleRange = [0, 1],
  children,
  backgroundLayer,
  foregroundLayer,
  overlayClassName,
  renderLoader,
  onReadyChange,
  scrollLength = "300vh",
  stillOnReducedMotion = false,
  showProgressBar = false,
  ariaLabel = "Scroll-paced video walkthrough",
  className = "",
}: ScrollPacedVideoProps) => {
  const reduceMotion = useReducedMotion();
  const still = stillOnReducedMotion && !!reduceMotion;
  const sectionRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [showLoader, setShowLoader] = useState(true);
  const shownTitles = still ? titles.slice(0, 1) : titles;
  const [rangeStart, rangeEnd] = titleRange;
  const scrollTriggered = rangeStart > 0;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const titleProgress = useTransform(scrollYProgress, (v) =>
    clamp01((v - rangeStart) / Math.max(0.001, rangeEnd - rangeStart))
  );

  const dismissLoader = () => {
    setShowLoader(false);
    onReadyChange?.(true);
  };

  useEffect(() => {
    if (!isLoaded) return;
    if (renderLoader) {
      const timer = setTimeout(() => {
        setShowLoader(false);
        onReadyChange?.(true);
      }, 600);
      return () => clearTimeout(timer);
    }
    setShowLoader(false);
    onReadyChange?.(true);
  }, [isLoaded, renderLoader, onReadyChange]);

  useEffect(() => {
    if (!videoSrc) {
      const readyTimer = setTimeout(() => setIsLoaded(true), 450);
      return () => clearTimeout(readyTimer);
    }

    const video = videoRef.current;
    if (!video) {
      setIsLoaded(true);
      return;
    }
    primeVideo(video);

    const onReady = () => setIsLoaded(true);
    if (video.readyState >= 2) {
      setIsLoaded(true);
    } else {
      video.addEventListener("loadeddata", onReady, { once: true });
      video.addEventListener("error", onReady, { once: true });
    }

    const timeout = setTimeout(() => setIsLoaded(true), 4500);
    return () => {
      video.removeEventListener("loadeddata", onReady);
      video.removeEventListener("error", onReady);
      clearTimeout(timeout);
    };
  }, [videoSrc]);

  useGSAP(
    () => {
      if (!videoSrc || !isLoaded || still) return;
      const video = videoRef.current;
      if (!video) return;
      let progress = 0;

      const seek = () => {
        if (!video.duration || video.seeking) return;
        const time = video.duration * progress;
        if (Math.abs(video.currentTime - time) > 0.02) video.currentTime = time;
      };

      const st = ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => {
          progress = self.progress;
          seek();
        },
      });

      const onMeta = () => {
        seek();
        ScrollTrigger.refresh();
      };

      video.addEventListener("seeked", seek);
      video.addEventListener("loadedmetadata", onMeta);
      ScrollTrigger.refresh();

      return () => {
        st.kill();
        video.removeEventListener("seeked", seek);
        video.removeEventListener("loadedmetadata", onMeta);
      };
    },
    { scope: sectionRef, dependencies: [isLoaded, still, videoSrc], revertOnUpdate: true }
  );

  return (
    <>
      <AnimatePresence>
        {showLoader &&
          (renderLoader ? (
            renderLoader({ isLoaded, dismiss: dismissLoader })
          ) : (
            <motion.div
              className="fixed inset-0 z-1001 flex items-center justify-center bg-background"
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            >
              <div className="size-8 animate-spin rounded-full border-2 border-muted border-t-accent" />
            </motion.div>
          ))}
      </AnimatePresence>

      <div
        ref={sectionRef}
        className="relative"
        style={{ height: still ? "100svh" : scrollLength }}
      >
        <section
          aria-label={ariaLabel}
          className={cn("sticky top-0 overflow-hidden w-full h-svh bg-foreground", className)}
        >
          {videoSrc ? (
            <video
              ref={videoRef}
              src={localMediaSrc(videoSrc)}
              poster={localMediaSrc(posterSrc)}
              muted
              playsInline
              preload="auto"
              className="absolute inset-0 w-full h-full object-cover"
            />
          ) : (
            <div className="absolute inset-0 bg-foreground">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-28 -right-24 size-[34rem] md:size-[48rem] rounded-full bg-accent/20 blur-3xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-32 -left-24 size-[28rem] md:size-[42rem] rounded-full bg-accent/12 blur-3xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-[0.07] bg-[radial-gradient(circle,var(--background)_1px,transparent_1.5px)] [background-size:28px_28px]"
              />
            </div>
          )}

          <div
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute inset-0",
              overlayClassName ?? "bg-black/40"
            )}
          />

          {backgroundLayer}

          {shownTitles.length > 0 && (
            <div className="pointer-events-none absolute inset-0 z-10">
              {!showLoader &&
                shownTitles.map((text, i) => (
                  <ZoomTitle
                    key={text}
                    text={text}
                    index={i}
                    count={shownTitles.length}
                    progress={titleProgress}
                    reduce={!!reduceMotion}
                    scrollTriggered={scrollTriggered}
                  />
                ))}
            </div>
          )}

          {children && (
            <motion.div
              className="relative z-20 h-full"
              initial={{ opacity: 0, y: 30 }}
              animate={!showLoader ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            >
              {children}
            </motion.div>
          )}

          {foregroundLayer}

          {showProgressBar && !still && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-[3px] bg-white/15"
            >
              <motion.div
                style={{ scaleX: scrollYProgress }}
                className="h-full origin-left bg-accent will-change-transform"
              />
            </div>
          )}
        </section>
      </div>
    </>
  );
};

export default ScrollPacedVideo;
