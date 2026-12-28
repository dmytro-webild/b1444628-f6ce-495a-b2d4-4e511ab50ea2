import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import AppearOnScroll from "@/components/animation/AppearOnScroll";
import WordByWordReveal from "@/components/animation/WordByWordReveal";
import TextColorFillOnScroll from "@/components/animation/TextColorFillOnScroll";
import ParallaxImage from "@/components/animation/ParallaxImage";

type AboutTextFillProps = {
  tag?: string;
  title: string;
  description?: string;
  primaryButton?: { text: string; href: string };
  secondaryButton?: { text: string; href: string };
  textAnimation: "slide-up" | "fade-blur" | "fade";
  imageAlt?: string;
  imageClassName?: string;
  mediaAspectClass?: string;
} & ({ imageSrc: string; videoSrc?: never } | { videoSrc: string; imageSrc?: never });

const AboutTextFill = ({
  tag,
  title,
  description,
  primaryButton,
  secondaryButton,
  imageSrc,
  imageAlt = "",
  imageClassName,
  mediaAspectClass = "aspect-[4/3] md:aspect-[16/10]",
  videoSrc,
  textAnimation,
}: AboutTextFillProps) => {
  const mediaRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: mediaRef,
    offset: ["start end", "center center"],
  });
  const mediaScale = useTransform(scrollYProgress, [0, 1], [0.92, 1]);
  const mediaY = useTransform(scrollYProgress, [0, 1], [40, 0]);

  return (
    <section aria-label="About section" className="py-20">
      <div className="flex flex-col gap-8 md:gap-10 mx-auto w-full max-w-6xl px-6">
        <div className="flex flex-col items-center gap-2">
          {tag && (
            <AppearOnScroll variant="fade">
              <div className="px-3 py-1 mb-1 text-sm card rounded w-fit">
                <p>{tag}</p>
              </div>
            </AppearOnScroll>
          )}

          <TextColorFillOnScroll
            text={title}
            tag="h2"
            className="md:max-w-8/10 mx-auto text-4xl md:text-6xl 2xl:text-7xl leading-[1.15] font-semibold text-center text-balance"
          />

          {description && (
            <WordByWordReveal
              text={description}
              variant={textAnimation}
              tag="p"
              className="md:max-w-7/10 text-base md:text-lg 2xl:text-xl leading-snug text-center text-balance"
            />
          )}

          {(primaryButton || secondaryButton) && (
            <AppearOnScroll variant="slide-up" delay={0.15}>
              <div className="flex flex-wrap justify-center gap-3 mt-2 md:mt-3">
                {primaryButton && <a href={primaryButton.href} className="flex items-center justify-center h-10 px-6 text-sm rounded-lg cursor-pointer btn-primary bg-primary text-primary-foreground">{primaryButton.text}</a>}
                {secondaryButton && <a href={secondaryButton.href} className="flex items-center justify-center h-10 px-6 text-sm rounded-lg cursor-pointer btn-secondary bg-secondary text-secondary-foreground">{secondaryButton.text}</a>}
              </div>
            </AppearOnScroll>
          )}
        </div>

        <motion.div
          ref={mediaRef}
          style={reduceMotion ? undefined : { scale: mediaScale, y: mediaY }}
          className={`relative overflow-hidden rounded-[var(--radius)] border border-foreground/10 bg-secondary ${mediaAspectClass} will-change-transform`}
        >
          <ParallaxImage src={imageSrc} videoSrc={videoSrc} alt={imageAlt} drift={10} className={imageClassName} />
        </motion.div>
      </div>
    </section>
  );
};

export default AboutTextFill;
