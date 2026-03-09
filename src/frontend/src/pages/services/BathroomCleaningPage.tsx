import { Button } from "@/components/ui/button";
import { useMetaTags } from "@/hooks/useMetaTags";
import { Link } from "@tanstack/react-router";
import { CheckCircle, Phone, Shield } from "lucide-react";

export default function BathroomCleaningPage() {
  useMetaTags({
    title:
      "Bathroom & Toilet Cleaning Melbourne | Deep Scrub | Tru Vacate Cleaning",
    description:
      "Deep bathroom and toilet cleaning in Melbourne for bond and vacate inspections. We scrub tiles, grout, remove mould, and leave every bathroom sparkling. Call 0488 841 883.",
    ogImage:
      "https://truvacatecleaning.com.au/assets/generated/service-bathroom-cleaning.dim_800x500.jpg",
    canonical: "https://truvacatecleaning.com.au/services/bathroom-cleaning",
  });

  return (
    <>
      <section
        className="brand-gradient py-16"
        aria-label="Bathroom and toilet cleaning Melbourne"
      >
        <div className="container mx-auto px-4">
          <nav
            className="flex items-center gap-2 text-white/60 text-sm mb-6"
            aria-label="Breadcrumb"
          >
            <Link to="/" className="hover:text-white">
              Home
            </Link>
            <span>/</span>
            <Link to="/services" className="hover:text-white">
              Services
            </Link>
            <span>/</span>
            <span className="text-white">
              Bathroom & Toilet Cleaning Melbourne
            </span>
          </nav>
          <div className="max-w-3xl">
            <h1 className="font-display text-5xl font-black text-white mb-4">
              Bathroom & Toilet Cleaning Melbourne
            </h1>
            <p className="text-white/80 text-xl leading-relaxed">
              We deep-scrub every tile, every grout line, and every surface in
              your bathrooms. Mould is removed, lime scale dissolved, and
              everything sanitised to a hotel-level shine.
            </p>
          </div>
        </div>
      </section>

      <section
        className="py-16 bg-background"
        aria-label="Bathroom cleaning service details"
      >
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-8">
              <img
                src="/assets/generated/service-bathroom-cleaning.dim_800x500.jpg"
                alt="Bathroom and toilet cleaning Melbourne — deep scrub, grout cleaning, mould removal for bond inspection"
                className="rounded-2xl w-full object-cover shadow-brand"
                loading="eager"
                width={800}
                height={500}
              />

              <article className="prose prose-slate max-w-none">
                <h2 className="font-display text-3xl font-black text-brand-navy-deep">
                  Deep Bathroom Cleaning for Melbourne Bond Inspections
                </h2>
                <p className="text-foreground/80 leading-relaxed">
                  Bathrooms are one of the top areas where Melbourne renters
                  lose bond money. Soap scum on glass shower screens, mould in
                  grout lines, lime scale on taps, and toilet stains are all
                  common fail points at bond inspections. These issues build up
                  over months and years of use and need professional products
                  and techniques to remove properly.
                </p>
                <p className="text-foreground/80 leading-relaxed">
                  Our bathroom cleaning service doesn't just wipe surfaces — we
                  scrub, descale, degrease, and sanitise every part of your
                  bathroom from ceiling to floor. When we're done, your
                  bathrooms will look cleaner than the day you moved in.
                </p>

                <h2 className="font-display text-3xl font-black text-brand-navy-deep mt-8">
                  What We Clean in Your Bathroom
                </h2>
                <ul className="space-y-2 text-foreground/80">
                  {[
                    "Wall tiles — cleaned, scrubbed, and polished",
                    "Grout lines — deep-cleaned with grout brush and professional tile cleaner",
                    "Shower screen — soap scum and lime scale removed, glass polished streak-free",
                    "Shower floor and walls — scrubbed and sanitised",
                    "Bath — scrubbed inside and out, taps and overflow cleaned",
                    "Toilet — bowl, cistern, seat (top and under), base, and surrounding floor",
                    "Vanity and basin — sanitised, taps descaled, mirror polished",
                    "Exhaust fan — cover removed and cleaned",
                    "Floor tiles and grout — mopped and scrubbed",
                    "Towel rails and accessories — wiped and polished",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle className="h-5 w-5 text-brand-teal mt-0.5 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <h2 className="font-display text-3xl font-black text-brand-navy-deep mt-8">
                  Mould Removal — What You Need to Know
                </h2>
                <p className="text-foreground/80 leading-relaxed">
                  Mould in bathroom grout, silicone seals, and ceiling corners
                  is extremely common in Melbourne rental properties. It's one
                  of the most common items flagged on bond inspection reports.
                  We use professional mould treatment products that kill mould
                  at the root and remove the visible discolouration from tiles,
                  grout, and silicone.
                </p>
                <p className="text-foreground/80 leading-relaxed">
                  Please note that in severe cases where mould has penetrated
                  deeply into grout or silicone, or where silicone has
                  deteriorated, it may need to be replaced. We can advise you on
                  this during the clean and let you know if this applies to your
                  property.
                </p>

                <h2 className="font-display text-3xl font-black text-brand-navy-deep mt-8">
                  What We Use — Professional Products
                </h2>
                <p className="text-foreground/80 leading-relaxed">
                  We use commercial-grade tile cleaners, descalers, mould
                  treatments, and disinfectants that are significantly more
                  effective than supermarket products. All our products are
                  tested and approved for use in Australian residential
                  properties. We bring everything with us — you don't need to
                  supply anything.
                </p>
                <p className="text-foreground/80 leading-relaxed">
                  Every bathroom clean includes a final wipe-down and polish of
                  all chrome and glass surfaces. Our bathroom cleans take
                  between 1–3 hours per bathroom depending on the size and level
                  of buildup. The result is a sparkling, sanitised bathroom that
                  will pass any real estate inspection.
                </p>
              </article>
            </div>

            <aside className="space-y-6">
              <div className="bg-card rounded-2xl p-6 border border-brand-teal/30 shadow-brand">
                <div className="flex items-center gap-3 mb-4">
                  <Shield className="h-6 w-6 text-brand-teal" />
                  <h3 className="font-display font-bold text-brand-navy-deep">
                    Bathroom Pass Guarantee
                  </h3>
                </div>
                <p className="text-muted-foreground text-sm mb-5">
                  If your bathrooms fail the bond inspection, we re-clean for
                  free.
                </p>
                <Button
                  asChild
                  className="w-full bg-brand-teal hover:bg-brand-teal-dark text-white font-display font-bold rounded-xl"
                >
                  <Link to="/contact">Get a Free Quote</Link>
                </Button>
                <a
                  href="tel:0488841883"
                  className="flex items-center justify-center gap-2 mt-3 text-brand-navy-deep font-semibold text-sm hover:text-brand-teal transition-colors"
                >
                  <Phone className="h-4 w-4" /> 0488 841 883
                </a>
              </div>
              <div className="bg-card rounded-2xl p-6 border border-border shadow-xs">
                <h3 className="font-display font-bold text-brand-navy-deep mb-4">
                  Bathroom Deep Clean Includes
                </h3>
                <ul className="space-y-2.5">
                  {[
                    "Tiles & grout scrub",
                    "Mould removal",
                    "Shower screen polish",
                    "Toilet deep clean",
                    "Descale taps & fittings",
                    "Mirror & vanity polish",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-sm text-foreground/80"
                    >
                      <CheckCircle className="h-4 w-4 text-brand-teal flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
