import { useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import ScrollPacedVideo from "@/components/animation/ScrollPacedVideo";
import WordByWordReveal from "@/components/animation/WordByWordReveal";
import CursorPhotoTrail, { type CursorPhotoTrailItem } from "@/components/animation/CursorPhotoTrail";
import AvatarGroup from "@/components/display/AvatarGroup";
import Media from "@/components/kit/Media";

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
  trailItems?: CursorPhotoTrailItem[];
  walkthroughTitles?: string[];
  scrollLength?: string;
};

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
  trailItems,
  walkthroughTitles = [],
  scrollLength = "300vh",
}: HeroVideoScrollProps) => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const [isReady, setIsReady] = useState(false);

  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ["start start", "end end"],
  });

  const hasWalkthroughTitles = !reduceMotion && walkthroughTitles.length > 0;
  const contentY = useTransform(scrollYProgress, [0, 0.28], [0, -56]);
  const contentOpacity = useTransform(
    scrollYProgress,
    hasWalkthroughTitles ? [0, 0.16, 0.26] : [0, 0.55, 0.78],
    hasWalkthroughTitles ? [1, 0.85, 0] : [1, 0.85, 0.1]
  );
  const contentScale = useTransform(scrollYProgress, [0, 0.28], [1, 0.96]);
  const contentPointerEvents = useTransform(scrollYProgress, (v) =>
    hasWalkthroughTitles && v > 0.24 ? "none" : "auto"
  );
  const cueOpacity = useTransform(scrollYProgress, [0, 0.1], [1, 0]);
  const emblemRotate = useTransform(scrollYProgress, [0, 1], [0, 12]);

  return (
    <div ref={wrapperRef} className="mb-20">
      <ScrollPacedVideo
        videoSrc={videoSrc}
        posterSrc={posterSrc}
        titles={hasWalkthroughTitles ? walkthroughTitles : []}
        titleRange={hasWalkthroughTitles ? [0.28, 1] : [0, 1]}
        scrollLength={scrollLength}
        stillOnReducedMotion
        showProgressBar
        ariaLabel="Hero section"
        overlayClassName="bg-gradient-to-b from-black/75 via-black/50 to-black/75 lg:bg-gradient-to-r lg:from-black/75 lg:via-black/45 lg:to-black/30"
        onReadyChange={setIsReady}
        renderLoader={({ isLoaded, dismiss }) => (
          <motion.div
            key="hero-loader"
            className="fixed inset-0 z-1001 flex flex-col items-center justify-center bg-foreground"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
          >
            <motion.div
              className="flex flex-col items-center gap-5"
              initial={{ opacity: 1, y: 0 }}
              animate={isLoaded ? { opacity: 0, y: -20 } : { opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              onAnimationComplete={() => {
                if (isLoaded) dismiss();
              }}
            >
              {logoSrc && (
                <div className="flex h-16 w-20 items-center justify-center rounded-xl bg-white p-1.5 shadow-lg">
                  <Media
                    src={logoSrc}
                    alt={logoAlt}
                    style={{ clipPath: "inset(0 0 4.5% 0)" }}
                    className="h-full w-full object-contain"
                  />
                </div>
              )}

              <div className="relative">
                <span className="text-base md:text-lg 2xl:text-xl font-medium tracking-tight text-background/20">
                  {tag}
                </span>
                <motion.span
                  className="absolute inset-0 text-base md:text-lg 2xl:text-xl font-medium tracking-tight text-background"
                  initial={{ clipPath: "inset(0% 100% 0% 0%)" }}
                  animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
                  transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
                >
                  {tag}
                </motion.span>
              </div>

              <div className="w-48 h-0.5 bg-background/20 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-accent rounded-full"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: isLoaded ? 1 : 0.9 }}
                  style={{ originX: 0 }}
                  transition={{
                    duration: isLoaded ? 0.3 : 1.2,
                    ease: [0.76, 0, 0.24, 1],
                  }}
                />
              </div>
            </motion.div>
          </motion.div>
        )}
        backgroundLayer={
          <>
            {!videoSrc && logoSrc && (
              <motion.div
                aria-hidden="true"
                style={reduceMotion ? undefined : { rotate: emblemRotate }}
                className="pointer-events-none hidden lg:flex absolute lg:right-[3%] xl:right-[4%] top-1/2 -translate-y-1/2 lg:w-[24rem] xl:w-[30rem] 2xl:w-[34rem] aspect-square rounded-full bg-white/[0.06] border border-white/10 backdrop-blur-sm p-8 xl:p-12 items-center justify-center shadow-2xl"
              >
                <div className="w-full h-full rounded-full bg-white/95 p-5 xl:p-7 flex items-center justify-center shadow-inner">
                  <Media
                    src={logoSrc}
                    alt=""
                    style={{ clipPath: "inset(0 0 4.5% 0)" }}
                    className="w-full h-full object-contain"
                  />
                </div>
              </motion.div>
            )}

            {trailItems && trailItems.length > 0 && (
              <CursorPhotoTrail
                items={trailItems}
                active={isReady}
                listenOnParent
                className="pointer-events-none absolute inset-0 z-10"
              />
            )}
          </>
        }
      >
        <div className="flex h-full w-full flex-col">
          <motion.div
            className="flex flex-1 flex-col justify-center w-full max-w-6xl px-6 mx-auto pt-20 pb-3 sm:pt-24 sm:pb-6 md:pt-28 md:pb-8 will-change-transform"
            style={
              reduceMotion
                ? undefined
                : {
                    y: contentY,
                    opacity: contentOpacity,
                    scale: contentScale,
                    pointerEvents: contentPointerEvents,
                  }
            }
          >
            <div className="flex flex-col gap-3 w-full md:w-8/10 lg:w-6/10 xl:w-55/100 [text-shadow:0_2px_20px_rgb(0_0_0/0.45)]">
              <div className="flex flex-wrap items-center gap-2.5 mb-1 [text-shadow:none]">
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
                  <span className="rounded border border-white/25 bg-white/10 px-2.5 py-1.5 font-mono text-[11px] tracking-[0.14em] uppercase text-white/90 backdrop-blur-sm">
                    {tagline}
                  </span>
                )}
              </div>

              <WordByWordReveal
                text={title}
                variant={textAnimation}
                tag="h1"
                className="text-4xl sm:text-5xl md:text-6xl 2xl:text-7xl leading-[1.12] font-semibold text-white text-balance"
              />

              <WordByWordReveal
                text={description}
                variant={textAnimation}
                tag="p"
                className="max-w-xl text-base md:text-lg 2xl:text-xl text-white/90 leading-snug text-balance"
              />

              <div className="flex flex-wrap gap-3 mt-2 md:mt-3 [text-shadow:none]">
                <a
                  href={primaryButton.href}
                  className="flex items-center justify-center h-10 px-6 text-sm rounded-lg cursor-pointer btn-primary bg-primary text-primary-foreground border border-white/20"
                >
                  {primaryButton.text}
                </a>
                {secondaryButton && (
                  <a
                    href={secondaryButton.href}
                    className="flex items-center justify-center h-10 px-6 text-sm rounded-lg cursor-pointer btn-secondary bg-secondary text-secondary-foreground"
                  >
                    {secondaryButton.text}
                  </a>
                )}
              </div>

              {avatarsSrc && avatarsSrc.length > 0 && (
                <div className="mt-3 md:mt-4">
                  <AvatarGroup
                    avatarsSrc={avatarsSrc}
                    size="lg"
                    label={avatarsLabel}
                    labelClassName="text-primary-foreground"
                  />
                </div>
              )}
            </div>
          </motion.div>

          {!reduceMotion && (
            <motion.div
              aria-hidden="true"
              style={{ opacity: cueOpacity }}
              className="pointer-events-none shrink-0 mx-auto pt-2 pb-5 sm:pb-7 flex w-fit flex-col items-center gap-2 text-white/85"
            >
              <span className="font-mono text-[11px] uppercase tracking-[0.2em]">Scroll</span>
              <div className="relative h-7 sm:h-8 w-px overflow-hidden bg-white/25">
                <motion.span
                  className="absolute inset-x-0 top-0 h-1/2 bg-accent"
                  animate={{ y: ["-100%", "200%"] }}
                  transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
                />
              </div>
            </motion.div>
          )}
        </div>
      </ScrollPacedVideo>
    </div>
  );
};

export default HeroVideoScroll;
