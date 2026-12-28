import { useRef, useState, useEffect } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, AnimatePresence, useReducedMotion, useScroll, useTransform } from "motion/react";
import WordByWordReveal from "@/components/animation/WordByWordReveal";
import CursorPhotoTrail, { type CursorPhotoTrailItem } from "@/components/animation/CursorPhotoTrail";
import AvatarGroup from "@/components/display/AvatarGroup";
import { localMediaSrc } from "@/components/kit/mediaSrc";
import { primeVideo } from "@/components/kit/videoPlayback";

gsap.registerPlugin(ScrollTrigger);

type HeroVideoScrollProps = {
  videoSrc: string;
  posterSrc?: string;
  tag: string;
  title: string;
  description: string;
  primaryButton: { text: string; href: string };
  secondaryButton?: { text: string; href: string };
  avatarsSrc?: string[];
  avatarsLabel?: string;
  textAnimation: "slide-up" | "fade-blur" | "fade";
  trailItems?: CursorPhotoTrailItem[];
};

const HeroVideoScroll = ({
  videoSrc,
  posterSrc,
  tag,
  title,
  description,
  primaryButton,
  secondaryButton,
  avatarsSrc,
  avatarsLabel,
  textAnimation,
  trailItems,
}: HeroVideoScrollProps) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const reduceMotion = useReducedMotion();
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);
  const [showLoader, setShowLoader] = useState(true);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const videoScale = useTransform(scrollYProgress, [0, 1], [1, 1.07]);
  const contentY = useTransform(scrollYProgress, [0, 0.7], [0, -64]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.55, 0.78], [1, 0.85, 0.1]);
  const contentScale = useTransform(scrollYProgress, [0, 0.7], [1, 0.96]);
  const cueOpacity = useTransform(scrollYProgress, [0, 0.12], [1, 0]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) {
      setIsVideoLoaded(true);
      return;
    }
    primeVideo(video);

    const handleReady = () => {
      setIsVideoLoaded(true);
    };

    if (video.readyState >= 2) {
      setIsVideoLoaded(true);
    } else {
      video.addEventListener("loadeddata", handleReady, { once: true });
      video.addEventListener("error", handleReady, { once: true });
    }

    const timeout = setTimeout(() => {
      setIsVideoLoaded(true);
    }, 4500);

    return () => {
      video.removeEventListener("loadeddata", handleReady);
      video.removeEventListener("error", handleReady);
      clearTimeout(timeout);
    };
  }, [videoSrc]);

  useGSAP(
    () => {
      if (!isVideoLoaded || reduceMotion) return;

      const video = videoRef.current;
      if (!video) return;

      let progress = 0;

      const seek = () => {
        if (!video.duration || video.seeking) return;
        const targetTime = video.duration * progress;
        if (Math.abs(video.currentTime - targetTime) > 0.02) {
          video.currentTime = targetTime;
        }
      };

      const st = ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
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
    { scope: sectionRef, dependencies: [isVideoLoaded, reduceMotion, videoSrc], revertOnUpdate: true }
  );

  return (
    <>
      <AnimatePresence>
        {showLoader && (
          <motion.div
            className="fixed inset-0 z-1001 flex flex-col items-center justify-center bg-foreground"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          >
            <motion.div
              className="flex flex-col items-center gap-6"
              animate={isVideoLoaded ? { opacity: 0, y: -20 } : { opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              onAnimationComplete={() => {
                if (isVideoLoaded) setShowLoader(false);
              }}
            >
              <div className="relative">
                <span className="text-base md:text-lg 2xl:text-xl font-medium tracking-tight text-background/20">
                  {tag}
                </span>
                <motion.span
                  className="absolute inset-0 text-base md:text-lg 2xl:text-xl font-medium tracking-tight text-background"
                  initial={{ clipPath: "inset(0% 100% 0% 0%)" }}
                  animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
                  transition={{ duration: 1.8, ease: [0.76, 0, 0.24, 1] }}
                >
                  {tag}
                </motion.span>
              </div>

              <div className="w-48 h-0.5 bg-background/20 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-background rounded-full"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: isVideoLoaded ? 1 : 0.9 }}
                  style={{ originX: 0 }}
                  transition={{
                    duration: isVideoLoaded ? 0.3 : 2.5,
                    ease: [0.76, 0, 0.24, 1]
                  }}
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div ref={sectionRef} className={reduceMotion ? "relative h-svh mb-20" : "relative h-[300vh] mb-20"}>
        <section
          aria-label="Hero section"
          className="sticky top-0 overflow-hidden flex flex-col justify-between w-full h-svh"
        >
        <motion.div
          className="absolute inset-0 will-change-transform"
          style={reduceMotion ? undefined : { scale: videoScale }}
        >
          <video
            ref={videoRef}
            src={localMediaSrc(videoSrc)}
            poster={localMediaSrc(posterSrc)}
            muted
            playsInline
            preload="auto"
            className="absolute inset-0 w-full h-full object-cover"
          />
        </motion.div>

        <div
          className="absolute inset-0 bg-black/35 pointer-events-none"
          aria-hidden="true"
        />

        <div
          className="absolute z-0 left-0 top-0 w-[150vw] h-[150vw] -translate-x-1/2 -translate-y-1/2 backdrop-blur mask-[radial-gradient(circle,black_20%,transparent_70%)] pointer-events-none"
          aria-hidden="true"
        />

        {trailItems && trailItems.length > 0 && (
          <CursorPhotoTrail
            items={trailItems}
            active={!showLoader}
            listenOnParent
            className="absolute inset-0 z-10 pointer-events-none"
          />
        )}

        <motion.div
          className="relative z-20 w-full max-w-6xl px-6 mx-auto pt-35 will-change-transform"
          style={reduceMotion ? undefined : { y: contentY, opacity: contentOpacity, scale: contentScale }}
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={!showLoader ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-3 w-full md:w-6/10 lg:w-1/2 xl:w-45/100 2xl:w-4/10 [text-shadow:0_2px_20px_rgb(0_0_0/0.4)]"
          >
            <div className="px-3 py-1 mb-1 text-sm card rounded w-fit [text-shadow:none]">
              <p>{tag}</p>
            </div>

            <WordByWordReveal
              text={title}
              variant={textAnimation}
              tag="h1"
              className="text-4xl md:text-6xl 2xl:text-7xl leading-[1.15] font-semibold text-white text-balance"
            />

            <WordByWordReveal
              text={description}
              variant={textAnimation}
              tag="p"
              className="text-base md:text-lg 2xl:text-xl text-white leading-snug text-balance"
            />

            <div className="flex flex-wrap gap-3 mt-2 md:mt-3 [text-shadow:none]">
              <a href={primaryButton.href} className="flex items-center justify-center h-10 px-6 text-sm rounded-lg cursor-pointer btn-primary bg-primary text-primary-foreground">{primaryButton.text}</a>
              {secondaryButton && (
                <a href={secondaryButton.href} className="flex items-center justify-center h-10 px-6 text-sm rounded-lg cursor-pointer btn-secondary bg-secondary text-secondary-foreground">{secondaryButton.text}</a>
              )}
            </div>

            {avatarsSrc && avatarsSrc.length > 0 && (
              <div className="mt-3 md:mt-4">
                <AvatarGroup avatarsSrc={avatarsSrc} size="lg" label={avatarsLabel} labelClassName="text-primary-foreground" />
              </div>
            )}
          </motion.div>
        </motion.div>

        {!reduceMotion && (
          <motion.div
            aria-hidden="true"
            style={{ opacity: cueOpacity }}
            className="relative z-20 mx-auto mb-8 flex flex-col items-center gap-2 text-white/80 pointer-events-none"
          >
            <span className="font-mono text-[11px] uppercase tracking-[0.2em]">Scroll</span>
            <div className="relative h-8 w-px overflow-hidden bg-white/25">
              <motion.span
                className="absolute inset-x-0 top-0 h-1/2 bg-accent"
                animate={{ y: ["-100%", "200%"] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
              />
            </div>
          </motion.div>
        )}

        </section>
      </div>
    </>
  );
};

export default HeroVideoScroll;
