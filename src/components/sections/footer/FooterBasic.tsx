import AppearOnScroll from "@/components/animation/AppearOnScroll";
import Media from "@/components/kit/Media";

type FooterLink = {
  label: string;
  href?: string;
  external?: boolean;
  onClick?: () => void;
};

type FooterColumn = {
  title: string;
  items: FooterLink[];
};

type FooterBrand = {
  name: string;
  tagline?: string;
  location?: string;
  logoSrc?: string;
  logoAlt?: string;
};

const FooterLinkItem = ({ label, href, external, onClick }: FooterLink) => {
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      onClick={onClick}
      className="text-sm md:text-base hover:opacity-75 transition-opacity cursor-pointer break-all sm:break-normal"
    >
      {label}
    </a>
  );
};

const FooterBasic = ({
  brand,
  columns,
  leftText,
  rightText,
}: {
  brand?: FooterBrand;
  columns: FooterColumn[];
  leftText: string;
  rightText: string;
}) => {
  return (
    <footer
      data-section="footer"
      aria-label="Site footer"
      className="w-full pt-20 pb-10"
    >
      <div className="w-full max-w-6xl px-6 mx-auto">
        <div className="pt-10 border-t border-foreground/15">
          {brand && (
            <AppearOnScroll variant="slide-up" className="mb-10">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 border-b border-foreground/10">
                <a href="/" className="inline-flex items-center gap-3 w-fit">
                  {brand.logoSrc && (
                    <span className="flex h-12 w-14 items-center justify-center rounded-lg border border-foreground/10 bg-white p-1.5 shadow-sm shrink-0">
                      <Media
                        src={brand.logoSrc}
                        alt={brand.logoAlt ?? brand.name}
                        style={{ clipPath: "inset(0 0 4.5% 0)" }}
                        className="h-full w-full object-contain"
                      />
                    </span>
                  )}
                  <div className="flex flex-col">
                    <span className="font-serif text-xl md:text-2xl leading-tight text-foreground">
                      {brand.name}
                    </span>
                    {brand.tagline && (
                      <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-foreground/60">
                        {brand.tagline}
                      </span>
                    )}
                  </div>
                </a>
                {brand.location && (
                  <span className="rounded-full border border-foreground/15 bg-secondary/60 px-3.5 py-1.5 font-mono text-xs text-foreground/75 w-fit">
                    {brand.location}
                  </span>
                )}
              </div>
            </AppearOnScroll>
          )}

          <div className="w-full grid grid-cols-2 md:flex md:flex-wrap md:justify-between gap-x-6 gap-y-10 mb-10">
            {columns.map((column, index) => (
              <AppearOnScroll key={column.title} variant="slide-up" delay={index * 0.08} className="min-w-0 md:w-auto">
                <div className="flex flex-col items-start gap-3">
                  <h3 className="text-sm opacity-50 truncate max-w-full">{column.title}</h3>
                  {column.items.map((item) => (
                    <FooterLinkItem
                      key={item.label}
                      label={item.label}
                      href={item.href}
                      external={item.external}
                      onClick={item.onClick}
                    />
                  ))}
                </div>
              </AppearOnScroll>
            ))}
          </div>

          <div className="w-full h-px bg-foreground/20" />

          <AppearOnScroll variant="fade" delay={0.1}>
            <div className="w-full flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-5">
              <span className="text-sm opacity-60">{leftText}</span>
              <span className="text-sm opacity-60">{rightText}</span>
            </div>
          </AppearOnScroll>
        </div>
      </div>
    </footer>
  );
};

export default FooterBasic;
