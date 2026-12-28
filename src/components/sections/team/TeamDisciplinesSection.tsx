import { useRef } from "react";
import AppearOnScroll from "@/components/animation/AppearOnScroll";
import WordByWordReveal from "@/components/animation/WordByWordReveal";
import ParallaxImage from "@/components/animation/ParallaxImage";
import PointerTilt from "@/components/kit/PointerTilt";
import Media from "@/components/kit/Media";
import { usePointer } from "@/components/kit/usePointer";

export type TeamDiscipline = {
  role: string;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  imageFit?: "cover" | "contain";
  imageClassName?: string;
  imageBgClass?: string;
  trimBottom?: boolean;
};

type TeamDisciplinesSectionProps = {
  tag?: string;
  title: string;
  description?: string;
  items: TeamDiscipline[];
  primaryButton?: { text: string; href: string };
  textAnimation?: "slide-up" | "fade-blur" | "fade";
};

function TeamCard({ item, index }: { item: TeamDiscipline; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const pointer = usePointer(cardRef);

  return (
    <AppearOnScroll variant="slide-up" delay={index * 0.08} className="h-full">
      <div ref={cardRef} className="h-full">
        <PointerTilt pointer={pointer} depth={0.45} className="h-full">
          <article className="group flex flex-col gap-4 h-full rounded-[var(--radius)] border border-foreground/8 bg-card p-4 transition-colors duration-300 hover:border-accent/50">
            <div className={`relative aspect-[4/3] w-full overflow-hidden rounded-[calc(var(--radius)-4px)] ${item.imageBgClass ?? "bg-secondary"}`}>
              <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.03]">
                {item.imageFit === "contain" ? (
                  <Media
                    src={item.imageSrc}
                    alt={item.imageAlt}
                    loading="lazy"
                    decoding="async"
                    style={item.trimBottom ? { clipPath: "inset(0 0 4.5% 0)" } : undefined}
                    className={`h-full w-full object-contain p-2 ${item.imageClassName ?? ""}`}
                  />
                ) : (
                  <ParallaxImage
                    src={item.imageSrc}
                    alt={item.imageAlt}
                    drift={8}
                    className={item.imageClassName}
                  />
                )}
              </div>
            </div>
            <div className="flex flex-col gap-2 px-1 pb-2 flex-1">
              <p className="text-xs font-mono tracking-[0.04em] uppercase text-foreground/60">
                {item.role}
              </p>
              <h3 className="text-xl md:text-2xl leading-tight font-semibold">
                {item.title}
              </h3>
              <p className="text-sm md:text-base leading-snug text-foreground/75">
                {item.description}
              </p>
            </div>
          </article>
        </PointerTilt>
      </div>
    </AppearOnScroll>
  );
}

const TeamDisciplinesSection = ({
  tag,
  title,
  description,
  items,
  primaryButton,
  textAnimation = "fade",
}: TeamDisciplinesSectionProps) => {
  return (
    <section aria-label="Our team" className="py-20">
      <div className="flex flex-col gap-8 md:gap-10 w-full max-w-6xl px-6 mx-auto">
        <div className="flex flex-col items-center gap-2 text-center">
          {tag && (
            <AppearOnScroll variant="fade">
              <div className="px-3 py-1 mb-1 text-sm card rounded w-fit">
                <p>{tag}</p>
              </div>
            </AppearOnScroll>
          )}

          <WordByWordReveal
            text={title}
            variant={textAnimation}
            tag="h2"
            className="md:max-w-8/10 text-3xl md:text-5xl 2xl:text-6xl leading-[1.15] font-semibold text-center text-balance"
          />

          {description && (
            <WordByWordReveal
              text={description}
              variant={textAnimation}
              tag="p"
              className="md:max-w-7/10 text-base md:text-lg 2xl:text-xl leading-snug text-center text-balance"
            />
          )}

          {primaryButton && (
            <AppearOnScroll variant="slide-up" delay={0.15}>
              <div className="flex flex-wrap justify-center gap-3 mt-2 md:mt-3">
                <a
                  href={primaryButton.href}
                  className="flex items-center justify-center h-10 px-6 text-sm rounded-lg cursor-pointer btn-primary bg-primary text-primary-foreground"
                >
                  {primaryButton.text}
                </a>
              </div>
            </AppearOnScroll>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {items.map((item, index) => (
            <TeamCard key={item.title} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamDisciplinesSection;
