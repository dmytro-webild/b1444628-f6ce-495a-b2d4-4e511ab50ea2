import PageHeroWebGL from "@/components/effects/PageHeroWebGL";
import NextPagePortal from "@/components/effects/NextPagePortal";
import ContactParallaxCard from "@/components/sections/contact/ContactParallaxCard";
import ContactStrip from "@/components/sections/contact/ContactStrip";
import { CEFABEX_INFO, CEFABEX_MEDIA } from "@/data/cefabex";

const CONTACT_DETAILS = [
  {
    label: "Phone",
    value: CEFABEX_INFO.phoneDisplay,
    href: CEFABEX_INFO.phoneHref,
  },
  {
    label: "Email",
    value: CEFABEX_INFO.email,
    href: CEFABEX_INFO.emailHref,
  },
  {
    label: "Instagram",
    value: CEFABEX_INFO.instagramHandle,
    href: CEFABEX_INFO.instagramHref,
    external: true,
  },
  {
    label: "Location",
    value: CEFABEX_INFO.location,
  },
];

export default function ContactPage() {
  return (
    <>
      <div
        id="contact-hero"
        data-webild-section="ContactHero"
        data-section="contact-hero"
      >
        <PageHeroWebGL
          variant="aurora"
          badge="Contact Us"
          title="Let's build your next idea together."
          description="Reach Cefabex Innovations in Kanyakumari for websites, apps, IoT & AI solutions, marketing & branding, IEEE project support, or ATS resume building."
          metaChips={[CEFABEX_INFO.phoneDisplay, CEFABEX_INFO.email, CEFABEX_INFO.instagramHandle]}
          minHeightClass="min-h-[58svh]"
        />
      </div>

      <div
        id="contact-strip"
        data-webild-section="ContactStrip"
        data-section="contact-strip"
      >
        <ContactStrip className="pt-14 pb-4" />
      </div>

      <div
        id="contact"
        data-webild-section="ContactParallaxCard"
        data-webild-section-id="ContactParallaxCard-1"
        data-section="contact"
      >
        <ContactParallaxCard
          title="Start a Conversation"
          emblemSrc={CEFABEX_MEDIA.logo.src}
          contactTagline={CEFABEX_INFO.tagline}
          contactHeading="Reach Cefabex Innovations Directly"
          contactDetails={CONTACT_DETAILS}
          inputs={[
            {
              name: "name",
              type: "text",
              placeholder: "Your name",
              required: true,
            },
            {
              name: "email",
              type: "email",
              placeholder: "Your email",
              required: true,
            },
            {
              name: "phone",
              type: "tel",
              placeholder: "Phone number (optional)",
            },
          ]}
          textarea={{
            name: "message",
            placeholder:
              "Tell us about your website, app, IoT/AI, branding, IEEE project, or resume requirement...",
            rows: 4,
            required: true,
          }}
          buttonText="Send Enquiry"
          footerText="Prefer calling or messaging directly? Use the links beside this form."
          footerLink={{
            text: "Our Services",
            href: "/services",
          }}
        />
      </div>

      <NextPagePortal
        items={[
          {
            index: "01",
            label: "Home",
            description: "Return to the main landing experience.",
            href: "/",
          },
          {
            index: "02",
            label: "Our Services",
            description: "Review all six core services and our four-step flow.",
            href: "/services",
          },
          {
            index: "03",
            label: "Galleries",
            description: "Play with the interactive cursor photo trail and milestones.",
            href: "/galleries",
          },
        ]}
      />
    </>
  );
}
