import { Button } from "@/components/ui/button";
import { useMetaTags } from "@/hooks/useMetaTags";
import { Link } from "@tanstack/react-router";
import { CheckCircle, Phone, Shield } from "lucide-react";

export default function CarpetCleaningPage() {
  useMetaTags({
    title:
      "Carpet Steam Cleaning Melbourne | Hot Water Extraction | Tru Vacate Cleaning",
    description:
      "Professional carpet steam cleaning in Melbourne using hot water extraction. Removes stains, pet odours, and allergens. Required by most real estate agents. Call 0488 841 883.",
    ogImage:
      "https://truvacatecleaning.com.au/assets/generated/service-carpet-cleaning.dim_800x500.jpg",
    canonical: "https://truvacatecleaning.com.au/services/carpet-cleaning",
  });

  return (
    <>
      <section
        className="brand-gradient py-16"
        aria-label="Carpet steam cleaning Melbourne"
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
            <span className="text-white">Carpet Steam Cleaning Melbourne</span>
          </nav>
          <div className="max-w-3xl">
            <h1 className="font-display text-5xl font-black text-white mb-4">
              Carpet Steam Cleaning Melbourne
            </h1>
            <p className="text-white/80 text-xl leading-relaxed">
              Professional hot water extraction carpet cleaning that removes
              deep-set dirt, stains, pet odours, and allergens. Trusted by
              Melbourne real estate agents.
            </p>
          </div>
        </div>
      </section>

      <section
        className="py-16 bg-background"
        aria-label="Carpet cleaning service details"
      >
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-8">
              <img
                src="/assets/generated/service-carpet-cleaning.dim_800x500.jpg"
                alt="Carpet steam cleaning Melbourne — hot water extraction removes stains, pet odours and allergens for bond inspection"
                className="rounded-2xl w-full object-cover shadow-brand"
                loading="eager"
                width={800}
                height={500}
              />

              <article className="prose prose-slate max-w-none">
                <h2 className="font-display text-3xl font-black text-brand-navy-deep">
                  Professional Carpet Steam Cleaning in Melbourne
                </h2>
                <p className="text-foreground/80 leading-relaxed">
                  Carpet steam cleaning (also called hot water extraction) is
                  the most effective method for deep-cleaning carpets in rental
                  properties. It's not the same as vacuuming or using a
                  supermarket carpet spray. Hot water extraction pushes hot
                  water and cleaning solution deep into the carpet fibres, then
                  extracts it along with the dirt, stains, and allergens it
                  picks up.
                </p>
                <p className="text-foreground/80 leading-relaxed">
                  In Melbourne, most real estate agents require professional
                  carpet steam cleaning as part of the bond cleaning process. If
                  you try to clean carpets yourself, there's a good chance the
                  agent will flag it at inspection and withhold part of your
                  bond. Our professional steam cleaning service ensures your
                  carpets meet the required standard.
                </p>

                <h2 className="font-display text-3xl font-black text-brand-navy-deep mt-8">
                  The Hot Water Extraction Method — How It Works
                </h2>
                <p className="text-foreground/80 leading-relaxed">
                  Our carpet cleaning process uses truck-mounted or portable hot
                  water extraction equipment. Here's what happens:
                </p>
                <ul className="space-y-2 text-foreground/80">
                  {[
                    "Pre-vacuum — we vacuum the carpet thoroughly to remove loose dirt and debris",
                    "Pre-treatment — we apply a specialised cleaning solution to break down stubborn stains and odours",
                    "Stain spotting — we treat individual stains (coffee, wine, pet accidents, food) with targeted solutions",
                    "Hot water extraction — we inject hot water and detergent deep into the fibres, then extract everything with powerful suction",
                    "Rinse pass — we do a clean rinse pass to remove any remaining detergent residue",
                    "Drying — carpets dry within 2–4 hours, so you can be back in the property quickly",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle className="h-5 w-5 text-brand-teal mt-0.5 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <h2 className="font-display text-3xl font-black text-brand-navy-deep mt-8">
                  Pet Odours, Stains & Allergens
                </h2>
                <p className="text-foreground/80 leading-relaxed">
                  Pet odours are one of the most common reasons Melbourne
                  renters lose part of their bond. Pet urine soaks deep into
                  carpet fibres and the underlay beneath. Regular cleaning
                  products don't reach it. Our hot water extraction with
                  enzyme-based pet odour treatment breaks down the proteins in
                  pet urine and removes the odour at its source.
                </p>
                <p className="text-foreground/80 leading-relaxed">
                  We also remove allergens including dust mites, pollen, and pet
                  dander from deep within the carpet fibres. This makes the
                  property healthier for the next tenant — and it's exactly what
                  real estate agents expect to see.
                </p>

                <h2 className="font-display text-3xl font-black text-brand-navy-deep mt-8">
                  Carpet Cleaning Pricing in Melbourne
                </h2>
                <ul className="space-y-2 text-foreground/80">
                  {[
                    "1 room (up to 15m²): $80–$100",
                    "2 rooms: $130–$160",
                    "3 rooms: $160–$200",
                    "Full house package: ask for a custom quote",
                    "Stairs: $3–$5 per step",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle className="h-4 w-4 text-brand-teal mt-0.5 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-foreground/80 leading-relaxed mt-4">
                  Carpet steam cleaning is included as part of our full bond
                  cleaning packages, or you can book it as a standalone service.
                  We recommend combining it with our vacate cleaning for the
                  best value and a comprehensive bond result.
                </p>
              </article>
            </div>

            <aside className="space-y-6">
              <div className="bg-card rounded-2xl p-6 border border-brand-teal/30 shadow-brand">
                <div className="flex items-center gap-3 mb-4">
                  <Shield className="h-6 w-6 text-brand-teal" />
                  <h3 className="font-display font-bold text-brand-navy-deep">
                    Satisfaction Guarantee
                  </h3>
                </div>
                <p className="text-muted-foreground text-sm mb-5">
                  If your real estate agent isn't happy with the carpets, we
                  come back and re-treat for free.
                </p>
                <Button
                  asChild
                  className="w-full bg-brand-teal hover:bg-brand-teal-dark text-white font-display font-bold rounded-xl"
                >
                  <Link to="/contact">Book Carpet Cleaning</Link>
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
                  Why Steam Cleaning?
                </h3>
                <ul className="space-y-2.5">
                  {[
                    "Required by most real estate agents",
                    "Kills dust mites and bacteria",
                    "Removes pet odours at source",
                    "No harsh chemical residue",
                    "Carpets dry within 4 hours",
                    "Commercial-grade equipment",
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
