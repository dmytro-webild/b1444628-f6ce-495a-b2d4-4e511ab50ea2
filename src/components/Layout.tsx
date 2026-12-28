import { Outlet } from "react-router-dom";
import { motion, useScroll, useSpring } from "motion/react";
import NavbarFullscreenStatic from "@/components/navbars/NavbarFullscreenStatic";
import FooterBasic from "@/components/sections/footer/FooterBasic";
import { CEFABEX_INFO, CEFABEX_MEDIA, CEFABEX_SERVICE_NAMES } from "@/data/cefabex";

export default function Layout() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 30,
    restDelta: 0.001,
  });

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
            { name: "Home", href: "/#hero" },
            { name: "About Us", href: "/#about" },
            { name: "Founder", href: "/#founder" },
            { name: "Our Services", href: "/services" },
            { name: "Projects", href: "/#projects" },
            { name: "Achievements", href: "/#achievements" },
            { name: "Our Team", href: "/#team" },
            { name: "Contact Us", href: "/#contact" },
          ]}
          ctaButton={{
            text: "Contact Us",
            href: "/#contact",
          }}
        />
      </header>
      <main className="flex-grow">
        <Outlet />
      </main>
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
              title: "Navigation",
              items: [
                { label: "Home", href: "/#hero" },
                { label: "About Us", href: "/#about" },
                { label: "Founder", href: "/#founder" },
                { label: "Our Services", href: "/services" },
                { label: "Projects", href: "/#projects" },
                { label: "Achievements", href: "/#achievements" },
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
                { label: "Wedding Website", href: "/#projects-list" },
                { label: "Ecommerce Website", href: "/#projects-list" },
                { label: "Fashion Website", href: "/#projects-list" },
                { label: "Queue-Free", href: "/#projects-list" },
                { label: "IoT Rover", href: "/#projects-list" },
                { label: "Smart Stick", href: "/#projects-list" },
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
                { label: CEFABEX_INFO.location, href: "/#contact" },
              ],
            },
          ]}
          leftText={`© 2026 ${CEFABEX_INFO.name}. All rights reserved.`}
          rightText={`${CEFABEX_INFO.tagline} · ${CEFABEX_INFO.location}`}
        />
      </footer>
    </div>
  );
}
