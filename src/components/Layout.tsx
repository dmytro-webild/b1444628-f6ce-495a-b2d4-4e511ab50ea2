import { Outlet, useLocation } from "react-router-dom";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import NavbarFullscreenStatic from "@/components/navbars/NavbarFullscreenStatic";
import FooterBasic from "@/components/sections/footer/FooterBasic";
import { CEFABEX_INFO, CEFABEX_MEDIA, CEFABEX_SERVICE_NAMES } from "@/data/cefabex";

export default function Layout() {
  const { pathname } = useLocation();
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 30,
    restDelta: 0.001,
  });

  const isHome = pathname === "/";

  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground">
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="fixed inset-x-0 top-0 z-1002 h-[2px] origin-left bg-accent pointer-events-none"
      />
      <header data-webild-section="Header">
        <NavbarFullscreenStatic
          logo={CEFABEX_INFO.shortName}
          logoImageSrc={CEFABEX_MEDIA.logo.src}
          logoImageAlt={CEFABEX_MEDIA.logo.alt}
          navItems={[
            { name: "Home", href: "/" },
            { name: "About", href: "/about" },
            { name: "Services", href: "/services" },
            { name: "Projects", href: "/projects" },
            { name: "Galleries", href: "/galleries" },
            { name: "Contact", href: "/contact" },
          ]}
          ctaButton={{
            text: "Contact Us",
            href: "/contact",
          }}
        />
      </header>

      <main className="flex-grow">
        <motion.div
          key={pathname}
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <Outlet />
        </motion.div>
      </main>

      {!isHome && (
        <footer data-webild-section="Footer">
          <FooterBasic
            brand={{
              name: CEFABEX_INFO.name,
              tagline: CEFABEX_INFO.tagline,
              location: CEFABEX_INFO.location,
              logoSrc: CEFABEX_MEDIA.logo.src,
              logoAlt: CEFABEX_MEDIA.logo.alt,
            }}
            columns={[
              {
                title: "Pages",
                items: [
                  { label: "Home", href: "/" },
                  { label: "About", href: "/about" },
                  { label: "Our Services", href: "/services" },
                  { label: "Projects", href: "/projects" },
                  { label: "Galleries", href: "/galleries" },
                  { label: "Contact", href: "/contact" },
                ],
              },
              {
                title: "Services",
                items: CEFABEX_SERVICE_NAMES.map((service) => ({
                  label: service,
                  href: "/services#services-catalog",
                })),
              },
              {
                title: "Highlights",
                items: [
                  { label: "Founder Spotlight", href: "/about#founder" },
                  { label: "All Eight Builds", href: "/projects#projects-list" },
                  { label: "Cursor Photo Trail", href: "/galleries#galleries-trail" },
                  { label: "Ideation Camp", href: "/galleries#achievements" },
                  { label: "IoT Expo Rover", href: "/projects#projects" },
                ],
              },
              {
                title: "Contact",
                items: [
                  { label: CEFABEX_INFO.phoneDisplay, href: CEFABEX_INFO.phoneHref },
                  { label: CEFABEX_INFO.email, href: CEFABEX_INFO.emailHref },
                  {
                    label: `Instagram ${CEFABEX_INFO.instagramHandle}`,
                    href: CEFABEX_INFO.instagramHref,
                    external: true,
                  },
                  { label: CEFABEX_INFO.location, href: "/contact" },
                ],
              },
            ]}
            leftText={`© 2026 ${CEFABEX_INFO.name}. All rights reserved.`}
            rightText={`${CEFABEX_INFO.tagline} · ${CEFABEX_INFO.location}`}
          />
        </footer>
      )}
    </div>
  );
}
