import { useRef, useState } from "react";
import { useScroll, useTransform, useReducedMotion, motion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import Media from "@/components/kit/Media";
import { localMediaSrc } from "@/components/kit/mediaSrc";
import { useSiteForm } from "@/components/kit/submitForm";
import "@/components/kit/videoPlayback";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type ContactDetailItem = {
  label: string;
  value: string;
  href?: string;
  external?: boolean;
};

type ContactParallaxCardProps = {
  title: string;
  inputs: { name: string; type: string; placeholder: string; required?: boolean }[];
  textarea?: { name: string; placeholder: string; rows?: number; required?: boolean };
  buttonText: string;
  footerText: string;
  footerLink?: { text: string; href: string; imageSrc?: string; imageAlt?: string };
  imageSrc?: string;
  imageAlt?: string;
  videoSrc?: string;
  posterSrc?: string;
  emblemSrc?: string;
  contactDetails?: ContactDetailItem[];
  contactHeading?: string;
  contactTagline?: string;
  onSubmit?: (data: Record<string, string>) => void;
  successText?: string;
  sendingText?: string;
  errorText?: string;
};

const ContactParallaxCard = ({
  title,
  imageSrc,
  imageAlt = "",
  videoSrc,
  posterSrc,
  emblemSrc,
  contactDetails,
  contactHeading,
  contactTagline,
  inputs,
  textarea,
  buttonText,
  footerText,
  footerLink,
  onSubmit,
  successText = "Sent, thank you",
  sendingText = "Sending...",
  errorText = "Not sent, please try again",
}: ContactParallaxCardProps) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const [formData, setFormData] = useState<Record<string, string>>(() => {
    const initial: Record<string, string> = {};
    inputs.forEach((input) => {
      initial[input.name] = "";
    });
    if (textarea) {
      initial[textarea.name] = "";
    }
    return initial;
  });
  const form = useSiteForm(() => {
    onSubmit?.(formData);
    const reset: Record<string, string> = {};
    inputs.forEach((input) => {
      reset[input.name] = "";
    });
    if (textarea) {
      reset[textarea.name] = "";
    }
    setFormData(reset);
  });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.08, 1]);

  return (
    <section
      ref={sectionRef}
      aria-label="Contact section"
      className="relative overflow-hidden min-h-[82svh] py-16 md:py-20 my-20 bg-foreground flex items-center"
    >
      <motion.div
        className="absolute inset-0 will-change-transform"
        style={reduceMotion ? undefined : { y: bgY, scale: bgScale }}
      >
        {videoSrc ? (
          <video
            data-webild-media=""
            src={localMediaSrc(videoSrc)}
            poster={localMediaSrc(posterSrc)}
            aria-label={imageAlt || undefined}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            className="absolute inset-0 w-full h-[120%] -top-[10%] object-cover rounded-none"
          />
        ) : imageSrc ? (
          <Media src={imageSrc} alt={imageAlt} loading="lazy" decoding="async" className="absolute inset-0 w-full h-[120%] -top-[10%] object-cover rounded-none" />
        ) : (
          <div className="relative h-full w-full bg-foreground">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 top-0 size-[32rem] rounded-full bg-accent/20 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-24 bottom-0 size-[26rem] rounded-full bg-accent/12 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-[0.06] bg-[radial-gradient(circle,var(--background)_1px,transparent_1.5px)] [background-size:26px_26px]"
            />
            {emblemSrc && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute right-[4%] top-1/2 -translate-y-1/2 hidden lg:flex size-[26rem] items-center justify-center rounded-full border border-white/10 bg-white/[0.04] p-10 opacity-40"
              >
                <div className="flex h-full w-full items-center justify-center rounded-full bg-white/90 p-6">
                  <Media
                    src={emblemSrc}
                    alt=""
                    style={{ clipPath: "inset(0 0 4.5% 0)" }}
                    className="h-full w-full object-contain"
                  />
                </div>
              </div>
            )}
          </div>
        )}
        <div className="absolute inset-0 bg-black/30" />
      </motion.div>

      <div className="relative z-10 w-full px-6">
        <div className="mx-auto flex w-full max-w-6xl flex-col lg:flex-row items-stretch lg:items-center justify-between gap-10">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={reduceMotion ? { duration: 0 } : { duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="w-full lg:w-[54%] rounded-[var(--radius)] border border-white/15 bg-white/10 backdrop-blur-xl p-6 md:p-10"
          >
            <h2 className="mb-6 text-2xl md:text-3xl 2xl:text-4xl font-semibold text-white text-balance">
              {title}
            </h2>

            <form onSubmit={form.onSubmit} className="flex flex-col gap-4">
              {form.honeypot}
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {inputs.map((input, index) => (
                  <input
                    key={input.name}
                    name={input.name}
                    type={input.type}
                    placeholder={input.placeholder}
                    value={formData[input.name] || ""}
                    onChange={(e) => setFormData({ ...formData, [input.name]: e.target.value })}
                    required={input.required}
                    aria-label={input.placeholder}
                    className={cn(
                      "w-full h-13 rounded border border-white/15 bg-white/10 px-5 text-base text-white placeholder:text-white/50 focus:border-accent/60 focus:outline-none",
                      inputs.length % 2 === 1 && index === inputs.length - 1 && "md:col-span-2"
                    )}
                  />
                ))}
              </div>

              {textarea && (
                <textarea
                  name={textarea.name}
                  placeholder={textarea.placeholder}
                  value={formData[textarea.name] || ""}
                  onChange={(e) => setFormData({ ...formData, [textarea.name]: e.target.value })}
                  required={textarea.required}
                  rows={textarea.rows || 4}
                  aria-label={textarea.placeholder}
                  className="w-full resize-none rounded border border-white/15 bg-white/10 px-5 py-3 text-base text-white placeholder:text-white/50 focus:border-accent/60 focus:outline-none"
                />
              )}

              <button
                type="submit"
                disabled={form.sent || form.sending}
                aria-live="polite"
                className="flex items-center justify-center w-full h-13 px-6 text-base font-medium rounded bg-background text-foreground cursor-pointer transition-colors hover:bg-background/90 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {form.sent ? successText : form.sending ? sendingText : form.failed ? errorText : buttonText}
              </button>
            </form>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-6">
              <p className="text-sm md:text-base text-white/80">{footerText}</p>
              {footerLink && (
                <a
                  href={footerLink.href}
                  className={cn(
                    "flex items-center gap-2 rounded-full bg-white/15 backdrop-blur-sm text-sm font-medium text-white whitespace-nowrap transition-colors hover:bg-white/25",
                    footerLink.imageSrc ? "p-1.5 pr-5" : "px-5 py-2.5"
                  )}
                >
                  {footerLink.imageSrc && (
                    <Media src={footerLink.imageSrc} alt={footerLink.imageAlt ?? ""} loading="lazy" decoding="async" className="h-8 w-8 rounded-full object-cover" />
                  )}
                  {footerLink.text}
                </a>
              )}
            </div>
          </motion.div>

          {contactDetails && contactDetails.length > 0 && (
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={reduceMotion ? { duration: 0 } : { duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="w-full lg:w-[40%] flex flex-col gap-5 text-white"
            >
              {contactTagline && (
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
                  {contactTagline}
                </span>
              )}
              {contactHeading && (
                <h3 className="text-2xl md:text-4xl font-semibold leading-tight text-balance">
                  {contactHeading}
                </h3>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3 pt-2">
                {contactDetails.map((item) => {
                  const content = (
                    <div className="flex flex-col gap-1 rounded-[var(--radius)] border border-white/15 bg-black/35 backdrop-blur-md px-5 py-4 transition-colors hover:border-accent/60">
                      <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-white/60">
                        {item.label}
                      </span>
                      <span className="text-base md:text-lg text-white break-all sm:break-normal">
                        {item.value}
                      </span>
                    </div>
                  );
                  return item.href ? (
                    <a
                      key={item.label}
                      href={item.href}
                      target={item.external ? "_blank" : undefined}
                      rel={item.external ? "noopener noreferrer" : undefined}
                      className="block"
                    >
                      {content}
                    </a>
                  ) : (
                    <div key={item.label}>{content}</div>
                  );
                })}
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
};

export default ContactParallaxCard;
