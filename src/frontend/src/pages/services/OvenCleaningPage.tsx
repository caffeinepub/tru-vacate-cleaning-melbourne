import { Button } from "@/components/ui/button";
import { useMetaTags } from "@/hooks/useMetaTags";
import { Link } from "@tanstack/react-router";
import { CheckCircle, Phone, Shield } from "lucide-react";

export default function OvenCleaningPage() {
  useMetaTags({
    title:
      "Oven & Kitchen Cleaning Melbourne | Deep Degrease | Tru Vacate Cleaning",
    description:
      "Deep oven and kitchen cleaning in Melbourne. We degrease your oven, rangehood, stovetop, and benchtops so your kitchen passes bond inspection. Call 0488 841 883.",
    ogImage:
      "https://truvacatecleaning.com.au/assets/generated/service-oven-cleaning.dim_800x500.jpg",
    canonical: "https://truvacatecleaning.com.au/services/oven-cleaning",
  });

  return (
    <>
      <section
        className="brand-gradient py-16"
        aria-label="Oven and kitchen cleaning Melbourne"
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
              Oven & Kitchen Cleaning Melbourne
            </span>
          </nav>
          <div className="max-w-3xl">
            <h1 className="font-display text-5xl font-black text-white mb-4">
              Oven & Kitchen Cleaning Melbourne
            </h1>
            <p className="text-white/80 text-xl leading-relaxed">
              The kitchen is the number one area where Melbourne renters fail
              their bond inspection. We deep-clean and degrease every part so
              your kitchen looks brand new.
            </p>
          </div>
        </div>
      </section>

      <section
        className="py-16 bg-background"
        aria-label="Oven and kitchen cleaning service details"
      >
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-8">
              <img
                src="/assets/generated/service-oven-cleaning.dim_800x500.jpg"
                alt="Oven and kitchen deep cleaning Melbourne — professional degreasing for bond inspection by Tru Vacate Cleaning"
                className="rounded-2xl w-full object-cover shadow-brand"
                loading="eager"
                width={800}
                height={500}
              />

              <article className="prose prose-slate max-w-none">
                <h2 className="font-display text-3xl font-black text-brand-navy-deep">
                  Why Kitchen Cleaning Is Critical for Your Bond
                </h2>
                <p className="text-foreground/80 leading-relaxed">
                  The kitchen is the most scrutinised area during a bond
                  inspection in Melbourne. Property managers and real estate
                  agents check the oven, stovetop, rangehood, benchtops, and
                  inside of every cupboard. Grease, grime, and food residue are
                  the most common reasons Melbourne renters lose money from
                  their bond.
                </p>
                <p className="text-foreground/80 leading-relaxed">
                  A regular kitchen wipe-down is not enough. Years of cooking
                  leave grease baked onto oven walls, burnt residue on stovetop
                  grates, and sticky buildup inside rangehood filters.
                  Professional-grade degreasers and techniques are needed to
                  remove this properly.
                </p>

                <h2 className="font-display text-3xl font-black text-brand-navy-deep mt-8">
                  Our Deep Kitchen Cleaning Process
                </h2>
                <p className="text-foreground/80 leading-relaxed">
                  Our Melbourne kitchen cleaning service uses commercial
                  degreasers and professional techniques to remove even the most
                  stubborn grease and grime. Here's exactly what we clean:
                </p>
                <ul className="space-y-2 text-foreground/80">
                  {[
                    "Oven interior — walls, floor, roof, door glass (inside and out), and racks",
                    "Oven door seals — carefully cleaned without damaging the seal",
                    "Stovetop — burners, grates, and the area between burners",
                    "Rangehood — filters removed and degreased, external surfaces wiped",
                    "Splashback — tiles or glass cleaned and polished",
                    "Benchtops — all surfaces wiped and sanitised",
                    "Sink and taps — descaled and polished",
                    "Cupboard interiors and exteriors — shelves wiped, doors cleaned",
                    "Dishwasher interior (if applicable) — filter cleaned, interior wiped",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle className="h-5 w-5 text-brand-teal mt-0.5 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <h2 className="font-display text-3xl font-black text-brand-navy-deep mt-8">
                  Commercial Degreasing — What We Use
                </h2>
                <p className="text-foreground/80 leading-relaxed">
                  We use professional-grade degreasers and oven cleaners that
                  are significantly stronger and more effective than supermarket
                  products. These are safe for food preparation surfaces but
                  powerful enough to cut through years of baked-on grease. We
                  rinse all surfaces thoroughly after cleaning so there's no
                  chemical residue left behind.
                </p>
                <p className="text-foreground/80 leading-relaxed">
                  Our cleaners are trained to work safely with these products
                  and to protect adjacent surfaces and appliances. Every surface
                  is wiped down with a food-safe finish that leaves your kitchen
                  spotless and hygienic.
                </p>

                <h2 className="font-display text-3xl font-black text-brand-navy-deep mt-8">
                  Pricing and Add-Ons
                </h2>
                <p className="text-foreground/80 leading-relaxed">
                  Oven and kitchen cleaning is included as part of all our full
                  vacate and bond cleaning packages. As a standalone service:
                </p>
                <ul className="space-y-2 text-foreground/80">
                  {[
                    "Oven deep clean (standalone): $60–$100",
                    "Kitchen and oven package: $100–$180",
                    "Rangehood filter: included in kitchen packages",
                    "Stovetop deep clean: included in kitchen packages",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle className="h-4 w-4 text-brand-teal mt-0.5 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </div>

            <aside className="space-y-6">
              <div className="bg-card rounded-2xl p-6 border border-brand-teal/30 shadow-brand">
                <div className="flex items-center gap-3 mb-4">
                  <Shield className="h-6 w-6 text-brand-teal" />
                  <h3 className="font-display font-bold text-brand-navy-deep">
                    Kitchen Pass Guarantee
                  </h3>
                </div>
                <p className="text-muted-foreground text-sm mb-5">
                  If your kitchen fails inspection, we come back and re-clean at
                  no extra cost.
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
                  What We Clean
                </h3>
                <ul className="space-y-2.5">
                  {[
                    "Oven interior & door",
                    "Stovetop & burners",
                    "Rangehood & filter",
                    "Benchtops & sink",
                    "Cupboards inside & out",
                    "Splashback & tiles",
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
