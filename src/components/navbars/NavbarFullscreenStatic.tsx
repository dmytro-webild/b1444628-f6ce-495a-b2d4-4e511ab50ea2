"use client";

import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import Media from "@/components/kit/Media";
import { CEFABEX_INFO } from "@/data/cefabex";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

interface NavbarFullscreenStaticProps {
  logo?: string;
  logoImageSrc?: string;
  logoImageAlt?: string;
  navItems?: { name: string; href: string }[];
  ctaButton?: { text: string; href: string };
}

const DEFAULT_NAV_ITEMS = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Projects", href: "/projects" },
  { name: "Galleries", href: "/galleries" },
  { name: "Contact", href: "/contact" },
];
const DEFAULT_CTA = { text: "Contact Us", href: "/contact" };

const isRouteActive = (pathname: string, href: string) => {
  const cleanHref = href.split("#")[0] || "/";
  const normalizedPath = pathname === "/" ? "/" : pathname.replace(/\/+$/, "");
  const normalizedHref = cleanHref === "/" ? "/" : cleanHref.replace(/\/+$/, "");
  return normalizedPath === normalizedHref;
};

const NavbarFullscreenStatic = ({
  logo = "Studio",
  logoImageSrc,
  logoImageAlt = "Brand logo",
  navItems = DEFAULT_NAV_ITEMS,
  ctaButton = DEFAULT_CTA,
}: NavbarFullscreenStaticProps) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && menuOpen) setMenuOpen(false);
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <nav data-section="navbar" className="fixed inset-x-0 top-0 z-1000 pointer-events-none">
      <div
        className={cn(
          "mx-auto mt-3 sm:mt-4 flex items-center justify-between gap-3 w-[calc(100%-1.5rem)] sm:w-[calc(100%-2.5rem)] max-w-6xl px-3 sm:px-4 py-2 rounded-2xl pointer-events-auto transition-all duration-300",
          menuOpen
            ? "bg-transparent border border-transparent shadow-none"
            : scrolled
              ? "bg-foreground/92 text-background border border-white/15 backdrop-blur-xl shadow-[0_12px_40px_-14px_rgb(0_0_0/0.45)]"
              : "bg-black/30 text-white border border-white/15 backdrop-blur-md"
        )}
      >
        <a
          href="/"
          className={cn(
            "inline-flex items-center gap-2.5 text-base sm:text-lg font-medium shrink-0",
            menuOpen ? "text-background" : "text-white"
          )}
        >
          {logoImageSrc && (
            <span className="flex h-9 w-11 items-center justify-center rounded-lg bg-white p-1 shadow-sm shrink-0">
              <Media
                src={logoImageSrc}
                alt={logoImageAlt}
                style={{ clipPath: "inset(0 0 4.5% 0)" }}
                className="h-full w-full object-contain"
              />
            </span>
          )}
          <span className="tracking-tight font-serif">{logo}</span>
        </a>

        {/* Desktop floating glass pill navigation with active spring indicator */}
        {!menuOpen && (
          <div className="hidden lg:flex items-center gap-1 rounded-full bg-white/8 border border-white/12 p-1 backdrop-blur-md">
            {navItems.map((item) => {
              const active = isRouteActive(pathname, item.href);
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative px-3.5 py-1.5 text-xs xl:text-sm rounded-full whitespace-nowrap transition-colors duration-200",
                    active ? "text-foreground" : "text-white/80 hover:text-white"
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={
                        reduceMotion
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 380, damping: 32 }
                      }
                      className="absolute inset-0 rounded-full bg-background shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{item.name}</span>
                </a>
              );
            })}
          </div>
        )}

        <div className="flex items-center gap-2 shrink-0">
          <a
            href={ctaButton.href}
            className="hidden sm:inline-flex items-center justify-center h-9 px-4 text-xs sm:text-sm rounded-xl cursor-pointer bg-accent text-accent-foreground whitespace-nowrap transition-opacity hover:opacity-90"
          >
            {ctaButton.text}
          </a>

          <button
            type="button"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            className={cn(
              "relative flex items-center justify-center size-10 rounded-xl cursor-pointer transition-colors",
              menuOpen
                ? "bg-background text-foreground"
                : "bg-white/15 text-white border border-white/20 hover:bg-white/25"
            )}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span
              className={cn(
                "absolute w-3.5 h-px transition-all duration-300",
                menuOpen ? "bg-foreground rotate-45" : "bg-white -translate-y-1"
              )}
            />
            <span
              className={cn(
                "absolute w-3.5 h-px transition-all duration-300",
                menuOpen ? "bg-foreground -rotate-45" : "bg-white translate-y-1"
              )}
            />
          </button>
        </div>
      </div>

      {/* Fullscreen clip-path drawer menu */}
      <div
        className="fixed inset-0 -z-10 flex flex-col items-center justify-center overflow-y-auto px-6 py-24 bg-foreground pointer-events-auto transition-[clip-path] duration-700 ease-[cubic-bezier(0.9,0,0.1,1)]"
        style={{
          clipPath: menuOpen
            ? "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)"
            : "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",
        }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 size-[28rem] rounded-full bg-accent/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-24 size-[24rem] rounded-full bg-accent/10 blur-3xl"
        />

        <div className="relative flex flex-col items-center w-full max-w-4xl">
          {navItems.map((item, index) => {
            const active = isRouteActive(pathname, item.href);
            return (
              <div key={item.name} className="w-full overflow-hidden">
                <a
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="group flex items-center justify-between gap-4 py-3 md:py-4"
                  style={{
                    transform: menuOpen ? "translateY(0%)" : "translateY(100%)",
                    transition: "transform 0.5s cubic-bezier(0.7, 0, 0.3, 1)",
                    transitionDelay: menuOpen
                      ? `${0.22 + index * 0.04}s`
                      : `${(navItems.length - 1 - index) * 0.03}s`,
                  }}
                >
                  <div className="flex items-baseline gap-4 md:gap-6">
                    <span className="font-mono text-xs md:text-sm text-accent">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={cn(
                        "text-3xl sm:text-4xl md:text-6xl font-serif font-medium group-hover:ml-3 transition-[margin,color] duration-300",
                        active ? "text-accent" : "text-background group-hover:text-accent"
                      )}
                    >
                      {item.name}
                    </span>
                    {active && (
                      <span className="hidden sm:inline-block rounded-full border border-accent/40 bg-accent/15 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-accent">
                        Current
                      </span>
                    )}
                  </div>
                  <ArrowUpRight
                    className="h-7 sm:h-9 md:h-11 w-auto shrink-0 text-background group-hover:text-accent group-hover:rotate-45 transition-all duration-300"
                    strokeWidth={1.5}
                  />
                </a>
                {index < navItems.length - 1 && (
                  <div className="h-px bg-background/15" />
                )}
              </div>
            );
          })}

          <div
            className="mt-10 flex w-full flex-wrap items-center justify-between gap-4 pt-6 border-t border-background/15 text-xs font-mono text-background/60"
            style={{
              opacity: menuOpen ? 1 : 0,
              transition: "opacity 0.45s ease",
              transitionDelay: menuOpen ? "0.45s" : "0s",
            }}
          >
            <span>{CEFABEX_INFO.tagline}</span>
            <span>{CEFABEX_INFO.location}</span>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default NavbarFullscreenStatic;
