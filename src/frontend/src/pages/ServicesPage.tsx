import { Button } from "@/components/ui/button";
import { useMetaTags } from "@/hooks/useMetaTags";
import { Link } from "@tanstack/react-router";
import { CheckCircle, ChevronRight, Phone } from "lucide-react";

const services = [
  {
    title: "Vacate Cleaning Melbourne",
    subtitle: "Full End-of-Lease Clean",
    description:
      "Our most popular service. We clean your entire rental property from top to bottom — every room, every surface, every corner. Built to pass real estate inspection the first time.",
    image: "/assets/generated/service-bond-cleaning.dim_800x500.jpg",
    alt: "Vacate cleaning Melbourne — complete end of lease clean by professional team",
    href: "/services/vacate-cleaning",
    features: [
      "All rooms cleaned",
      "Kitchen deep clean",
      "Bathroom scrub",
      "Windows & tracks",
      "Skirting boards",
    ],
    price: "From $250",
    badge: "Most Popular",
  },
  {
    title: "Bond Cleaning Melbourne",
    subtitle: "Real Estate Standard Clean",
    description:
      "A professional bond clean tailored to Melbourne real estate agents' strict inspection checklists. Every item ticked off so you get every dollar of your deposit back.",
    image: "/assets/generated/service-bond-cleaning.dim_800x500.jpg",
    alt: "Bond cleaning Melbourne — real estate standard vacate clean with bond back guarantee",
    href: "/services/bond-cleaning",
    features: [
      "Real estate checklist",
      "Bond back guarantee",
      "Free re-clean if needed",
      "Fully insured",
      "All supplies provided",
    ],
    price: "From $250",
    badge: "Bond Back Guarantee",
  },
  {
    title: "Carpet Steam Cleaning Melbourne",
    subtitle: "Hot Water Extraction",
    description:
      "Professional hot water extraction removes deep-down dirt, stains, pet odours, and allergens. Most real estate agents require carpet steam cleaning for bond release.",
    image: "/assets/generated/service-carpet-cleaning.dim_800x500.jpg",
    alt: "Carpet steam cleaning Melbourne — hot water extraction for bond inspection",
    href: "/services/carpet-cleaning",
    features: [
      "Hot water extraction",
      "Stain removal",
      "Pet odour treatment",
      "Allergen removal",
      "Fast-drying method",
    ],
    price: "From $80/room",
    badge: "Required by Most Agents",
  },
  {
    title: "Oven & Kitchen Cleaning Melbourne",
    subtitle: "Deep Degreasing Service",
    description:
      "Kitchens are where bond inspections get failed most often. We deep-clean your oven, rangehood, stovetop, benchtops, and cupboards so your kitchen looks brand new.",
    image: "/assets/generated/service-oven-cleaning.dim_800x500.jpg",
    alt: "Oven and kitchen cleaning Melbourne — deep degrease for bond inspection",
    href: "/services/oven-cleaning",
    features: [
      "Oven deep clean",
      "Rangehood filter",
      "Stovetop & burners",
      "Benchtops",
      "Cupboards inside & out",
    ],
    price: "From $60",
    badge: "Most Inspected Area",
  },
  {
    title: "Window Cleaning Melbourne",
    subtitle: "Inside & Outside Streak-Free",
    description:
      "Streak-free windows inside and out. We clean glass, frames, tracks, sills, and fly screens. Clean windows make the whole property look well-maintained.",
    image: "/assets/generated/service-window-cleaning.dim_800x500.jpg",
    alt: "Window cleaning Melbourne — streak-free inside and outside for vacate inspection",
    href: "/services/window-cleaning",
    features: [
      "Inside & outside glass",
      "Window tracks & sills",
      "Fly screen cleaning",
      "Streak-free finish",
      "All heights covered",
    ],
    price: "From $5/window",
    badge: "Streak-Free Guarantee",
  },
  {
    title: "Bathroom & Toilet Cleaning Melbourne",
    subtitle: "Deep Scrub & Sanitise",
    description:
      "We deep-scrub every tile, grout line, mirror, tap, toilet, and shower screen. Mould is removed, lime scale is dissolved, and everything is sanitised to a shine.",
    image: "/assets/generated/service-bathroom-cleaning.dim_800x500.jpg",
    alt: "Bathroom and toilet cleaning Melbourne — deep scrub, grout clean, mould removal for bond",
    href: "/services/bathroom-cleaning",
    features: [
      "Tiles & grout",
      "Mould removal",
      "Toilet deep clean",
      "Shower screens",
      "Mirrors & taps",
    ],
    price: "Included in packages",
    badge: "Mould Removal Included",
  },
];

export default function ServicesPage() {
  useMetaTags({
    title: "Vacate & Bond Cleaning Services Melbourne | Tru Vacate Cleaning",
    description:
      "Full range of vacate and bond cleaning services in Melbourne. Carpet steam cleaning, oven cleaning, window cleaning, and more. Bond back guarantee. Call 0488 841 883.",
    canonical: "https://truvacatecleaning.com.au/services",
  });

  return (
    <>
      {/* Page Header */}
      <section
        className="brand-gradient py-20 text-white"
        aria-label="Services page header"
      >
        <div className="container mx-auto px-4 text-center">
          <span className="inline-block text-brand-teal font-display font-bold text-sm tracking-widest uppercase mb-3">
            What We Offer
          </span>
          <h1 className="font-display text-5xl md:text-6xl font-black text-white mb-5">
            Our Vacate Cleaning Services in Melbourne
          </h1>
          <p className="text-white/80 text-xl max-w-2xl mx-auto">
            Every service we offer is designed to help Melbourne renters pass
            their bond inspection — first time, every time.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section
        className="py-20 bg-background"
        aria-label="All vacate cleaning services"
      >
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, i) => (
              <article
                key={service.title}
                data-ocid={`services.item.${i + 1}`}
                className="bg-card rounded-2xl overflow-hidden border border-border shadow-brand hover-lift group"
              >
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.alt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                    width={800}
                    height={500}
                  />
                  {service.badge && (
                    <span className="absolute top-4 right-4 bg-brand-teal text-white text-xs font-display font-bold px-3 py-1.5 rounded-full">
                      {service.badge}
                    </span>
                  )}
                </div>
                <div className="p-6">
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div>
                      <h2 className="font-display text-xl font-bold text-brand-navy-deep">
                        {service.title}
                      </h2>
                      <p className="text-brand-teal text-sm font-semibold">
                        {service.subtitle}
                      </p>
                    </div>
                    <span className="bg-brand-surface text-brand-navy-deep text-xs font-display font-bold px-3 py-1.5 rounded-lg whitespace-nowrap flex-shrink-0">
                      {service.price}
                    </span>
                  </div>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-5">
                    {service.description}
                  </p>
                  <ul className="space-y-2 mb-5">
                    {service.features.map((f) => (
                      <li
                        key={f}
                        className="flex items-center gap-2 text-sm text-foreground/80"
                      >
                        <CheckCircle className="h-4 w-4 text-brand-teal flex-shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link
                    to={service.href}
                    className="inline-flex items-center gap-1.5 text-brand-teal font-display font-bold text-sm hover:gap-3 transition-all"
                  >
                    Read more <ChevronRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Table */}
      <section
        className="py-20 section-alt"
        aria-label="Bond cleaning pricing guide Melbourne"
      >
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-display text-4xl font-black text-brand-navy-deep mb-4">
              Pricing Guide
            </h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              Fixed prices. No surprises. Here's what you can expect to pay for
              our services.
            </p>
          </div>
          <div className="max-w-3xl mx-auto bg-card rounded-2xl border border-border shadow-brand overflow-hidden">
            <div className="brand-gradient px-7 py-5">
              <h3 className="font-display font-bold text-white text-lg">
                Vacate Cleaning Packages — Melbourne
              </h3>
            </div>
            <div className="divide-y divide-border">
              {[
                { property: "Studio / 1 Bedroom", price: "$250–$350" },
                { property: "2 Bedroom Unit or House", price: "$350–$500" },
                { property: "3 Bedroom House", price: "$450–$650" },
                { property: "4 Bedroom House", price: "$550–$850" },
                { property: "5 Bedroom House", price: "$700–$1,000+" },
              ].map((row) => (
                <div
                  key={row.property}
                  className="flex justify-between items-center px-7 py-4 hover:bg-brand-surface transition-colors"
                >
                  <span className="font-medium text-foreground">
                    {row.property}
                  </span>
                  <span className="font-display font-bold text-brand-teal text-lg">
                    {row.price}
                  </span>
                </div>
              ))}
            </div>
            <div className="px-7 py-5 bg-brand-teal/5 border-t border-brand-teal/20">
              <p className="text-sm text-muted-foreground">
                * Carpet steam cleaning, oven cleaning, and external window
                cleaning may be charged separately. All prices include GST.
                Contact us for an exact quote.
              </p>
            </div>
          </div>
          <div className="text-center mt-10">
            <Button
              asChild
              size="lg"
              className="bg-brand-teal hover:bg-brand-teal-dark text-white font-display font-bold px-10 py-6 rounded-xl"
            >
              <Link to="/contact">Get Your Free Quote</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="py-16 section-navy text-center"
        aria-label="Book vacate cleaning Melbourne"
      >
        <div className="container mx-auto px-4">
          <h2 className="font-display text-4xl font-black text-white mb-5">
            Not Sure Which Service You Need?
          </h2>
          <p className="text-white/75 text-xl max-w-xl mx-auto mb-8">
            Call us or send a WhatsApp message. We'll tell you exactly what you
            need and give you a free quote on the spot.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button
              asChild
              size="lg"
              className="bg-brand-teal hover:bg-brand-teal-dark text-white font-display font-bold px-10 py-5 rounded-xl"
            >
              <Link to="/contact">Get a Free Quote</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white text-white bg-transparent hover:bg-white hover:text-brand-navy-deep font-display font-bold px-10 py-5 rounded-xl"
            >
              <a href="tel:0488841883">
                <Phone className="mr-2 h-4 w-4" /> Call 0488 841 883
              </a>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
