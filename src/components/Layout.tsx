import { Outlet } from "react-router-dom";
import { motion, useScroll, useSpring } from "motion/react";
import NavbarFullscreenStatic from "@/components/navbars/NavbarFullscreenStatic";
import FooterBasic from "@/components/sections/footer/FooterBasic";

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
          logo="CEFABEX"
          navItems={[
            {
              name: "Home",
              href: "/#hero"
            },
            {
              name: "About Us",
              href: "/#about"
            },
            {
              name: "Our Services",
              href: "/services"
            },
            {
              name: "Our Expertise",
              href: "/#expertise"
            },
            {
              name: "Innovation & Solutions",
              href: "/#solutions"
            },
            {
              name: "Our Projects",
              href: "/#projects"
            },
            {
              name: "Our Team",
              href: "/#team"
            },
            {
              name: "Contact Us",
              href: "/#contact"
            }
          ]}
          ctaButton={{
            text: "Contact Us",
            href: "/#contact"
          }}
        />
      </header>
      <main className="flex-grow">
        <Outlet />
      </main>
      <footer data-webild-section="Footer">
        <FooterBasic
          columns={[
            {
              title: "Navigation",
              items: [
                {
                  label: "Home",
                  href: "/#hero"
                },
                {
                  label: "About Us",
                  href: "/#about"
                },
                {
                  label: "Our Services",
                  href: "/services"
                },
                {
                  label: "Our Expertise",
                  href: "/#expertise"
                },
                {
                  label: "Our Projects",
                  href: "/#projects"
                }
              ]
            },
            {
              title: "Solutions",
              items: [
                {
                  label: "Smart Systems",
                  href: "/#solutions"
                },
                {
                  label: "Automation & Robotics",
                  href: "/#solutions"
                },
                {
                  label: "Digital Platforms",
                  href: "/#solutions"
                },
                {
                  label: "Rapid Prototyping",
                  href: "/#solutions"
                }
              ]
            },
            {
              title: "Industries",
              items: [
                {
                  label: "Manufacturing",
                  href: "/#industries"
                },
                {
                  label: "Energy & Mobility",
                  href: "/#industries"
                },
                {
                  label: "Healthcare Tech",
                  href: "/#industries"
                },
                {
                  label: "Smart Infrastructure",
                  href: "/#industries"
                }
              ]
            },
            {
              title: "Company",
              items: [
                {
                  label: "Our Team",
                  href: "/#team"
                },
                {
                  label: "Contact Us",
                  href: "/#contact"
                },
                {
                  label: "Collaboration Enquiry",
                  href: "/#contact"
                }
              ]
            }
          ]}
          leftText="© 2026 Cefabex Innovations. All rights reserved."
          rightText="Engineering & Technology"
        />
      </footer>
    </div>
  );
}
