"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import Media from "@/components/kit/Media";

gsap.registerPlugin(ScrollTrigger);

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type CursorPhotoTrailItem = (
  | { imageSrc: string; imageAlt?: string; videoSrc?: never }
  | { videoSrc: string; imageAlt?: string; imageSrc?: never }
) & {
  fit?: "cover" | "contain";
  positionClass?: string;
  bgClass?: string;
  trimBottom?: boolean;
};

interface CursorPhotoTrailProps {
  items?: CursorPhotoTrailItem[];
  className?: string;
  active?: boolean;
  listenOnParent?: boolean;
}

const DEFAULT_ITEMS: CursorPhotoTrailItem[] = [
  { imageSrc: "https://storage.googleapis.com/webild/users/user_3O5kXIYlxvcRU0AG7VqhwAFBLnh/uploaded-1798480860492-c6lxmfx6.png", imageAlt: "Cefabex Innovations emblem logo", fit: "contain", bgClass: "bg-white", trimBottom: true },
  { imageSrc: "https://storage.googleapis.com/webild/users/user_3O5kXIYlxvcRU0AG7VqhwAFBLnh/uploaded-1798480860494-aepl6y9p.jpg", imageAlt: "Fathima Rahna R, Founder & MD", fit: "contain", bgClass: "bg-white" },
  { imageSrc: "https://storage.googleapis.com/webild/users/user_3O5kXIYlxvcRU0AG7VqhwAFBLnh/uploaded-1798480860494-7cqflnmb.jpg", imageAlt: "Cefabex Innovations team", positionClass: "object-top" },
  { imageSrc: "https://storage.googleapis.com/webild/users/user_3O5kXIYlxvcRU0AG7VqhwAFBLnh/uploaded-1798480860495-nswm4qsr.jpg", imageAlt: "District Level Ideation Camp achievement", fit: "contain", bgClass: "bg-white" },
  { imageSrc: "https://storage.googleapis.com/webild/users/user_3O5kXIYlxvcRU0AG7VqhwAFBLnh/uploaded-1798480860495-xor97lf4.jpg", imageAlt: "Cefabex Innovations IoT Expo Rover" },
];

const CursorPhotoTrail = ({
  items = DEFAULT_ITEMS,
  className = "",
  active = true,
  listenOnParent = false,
}: CursorPhotoTrailProps) => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const showRef = useRef<((x: number, y: number, fadeDelay: number) => void) | null>(null);
  const hasPlayedIntroRef = useRef(false);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    const target = (listenOnParent && wrapper.parentElement) || wrapper;
    const images = Array.from(wrapper.querySelectorAll<HTMLElement>('[data-trail="item"]'));
    if (!images.length) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let index = 0;
    let fadeTimeout: ReturnType<typeof setTimeout>;

    const hide = (img: HTMLElement, duration = 0.8) =>
      gsap.to(img, { autoAlpha: 0, scale: 0.2, duration, ease: "expo.out" });

    const show = (x: number, y: number, fadeDelay: number) => {
      if (index >= images.length) hide(images[(index - images.length) % images.length]);
      const img = images[index % images.length];
      gsap.set(img, { x: x - img.offsetWidth / 2, y: y - img.offsetHeight / 2, zIndex: index, force3D: true });
      gsap.fromTo(img, { autoAlpha: 0, scale: 0.8 }, { autoAlpha: 1, scale: 1, duration: 0.2, overwrite: true });
      index++;
      clearTimeout(fadeTimeout);
      fadeTimeout = setTimeout(() => images.forEach((image) => hide(image)), fadeDelay);
    };

    showRef.current = show;

    const reset = () => {
      clearTimeout(fadeTimeout);
      images.forEach((img) => {
        gsap.killTweensOf(img);
        gsap.set(img, { autoAlpha: 0, scale: 1 });
      });
    };

    const mm = gsap.matchMedia();

    mm.add("(min-width: 769px)", () => {
      let lastX = 0;
      let lastY = 0;
      let isActive = false;
      const threshold = window.innerWidth / 15;

      function onMove(e: MouseEvent) {
        if (!isActive) return;
        const rect = wrapper!.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        if (x < 0 || y < 0 || x > rect.width || y > rect.height) return;

        if (Math.hypot(x - lastX, y - lastY) > threshold) {
          show(x, y, 420);
          lastX = x;
          lastY = y;
        }
      }

      function onMouseLeave() {
        clearTimeout(fadeTimeout);
        images.forEach((img) => hide(img, 0.5));
        lastX = 0;
        lastY = 0;
      }

      function startTrail() {
        if (isActive) return;
        isActive = true;
        target.addEventListener("mousemove", onMove);
        target.addEventListener("mouseleave", onMouseLeave);
      }

      function stopTrail() {
        if (!isActive) return;
        isActive = false;
        target.removeEventListener("mousemove", onMove);
        target.removeEventListener("mouseleave", onMouseLeave);
        reset();
      }

      const trigger = ScrollTrigger.create({
        trigger: target,
        start: "top bottom",
        end: "bottom top",
        onEnter: startTrail,
        onEnterBack: startTrail,
        onLeave: stopTrail,
        onLeaveBack: stopTrail,
      });

      const initialRect = target.getBoundingClientRect();
      if (initialRect.top < window.innerHeight && initialRect.bottom > 0) {
        startTrail();
      }

      return () => {
        stopTrail();
        trigger.kill();
      };
    });

    mm.add("(max-width: 768px)", () => {
      let lastScrollY = window.scrollY;
      const threshold = 100;

      function onScroll() {
        const rect = wrapper!.getBoundingClientRect();
        if (rect.top > window.innerHeight || rect.bottom < 0) return;

        if (Math.abs(window.scrollY - lastScrollY) > threshold) {
          const img = images[index % images.length];
          const x = Math.random() * (rect.width - img.offsetWidth) + img.offsetWidth / 2;
          const y = Math.random() * (rect.height - img.offsetHeight) + img.offsetHeight / 2;
          show(x, y, 500);
          lastScrollY = window.scrollY;
        }
      }

      window.addEventListener("scroll", onScroll, { passive: true });

      return () => {
        window.removeEventListener("scroll", onScroll);
        reset();
      };
    });

    return () => {
      showRef.current = null;
      mm.revert();
      reset();
    };
  }, [listenOnParent]);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper || !active || hasPlayedIntroRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let introTween: gsap.core.Tween | undefined;

    const intro = ScrollTrigger.create({
      trigger: wrapper,
      start: "top 25%",
      once: true,
      onEnter: () => {
        if (hasPlayedIntroRef.current) return;
        hasPlayedIntroRef.current = true;
        const { width, height } = wrapper.getBoundingClientRect();
        if (width === 0 || height === 0) return;
        const isDesktop = width >= 768;
        const startRatio = isDesktop ? 0.34 : 0.14;
        const spanRatio = isDesktop ? 0.56 : 0.72;
        const step = Math.max(width / 12, 60);
        const path = { t: 0 };
        let lastX = -Infinity;
        introTween = gsap.to(path, {
          t: 1,
          duration: 1.6,
          ease: "power3.inOut",
          onUpdate: () => {
            const x = width * (startRatio + path.t * spanRatio);
            const y = height * (0.52 + Math.sin(path.t * Math.PI * 2) * 0.16);
            if (x - lastX < step) return;
            lastX = x;
            showRef.current?.(x, y, 420);
          },
        });
      },
    });

    return () => {
      intro.kill();
      introTween?.kill();
    };
  }, [active]);

  return (
    <div ref={wrapperRef} className={cn("relative w-full h-full overflow-x-clip", className)}>
      {items.map((item) => {
        const key = item.videoSrc ?? item.imageSrc;
        return (
          <div
            key={key}
            data-trail="item"
            aria-hidden="true"
            className={cn(
              "invisible rounded-[var(--radius)] border border-white/25 shadow-[0_16px_40px_-12px_rgb(0_0_0/0.45)] w-[clamp(9.5rem,16vw,15.5rem)] aspect-[4/3] absolute top-0 left-0 overflow-hidden pointer-events-none will-change-transform",
              item.bgClass ?? "bg-secondary/20"
            )}
          >
            {item.videoSrc ? (
              <video src={item.videoSrc} className="object-cover w-full h-full" autoPlay loop muted playsInline />
            ) : (
              <Media
                src={item.imageSrc}
                alt={item.imageAlt ?? "Cefabex Innovations showcase"}
                style={item.trimBottom ? { clipPath: "inset(0 0 4.5% 0)" } : undefined}
                className={cn(
                  "w-full h-full",
                  item.fit === "contain" ? "object-contain p-1.5" : "object-cover",
                  item.positionClass
                )}
              />
            )}
          </div>
        );
      })}
    </div>
  );
};

export default CursorPhotoTrail;
