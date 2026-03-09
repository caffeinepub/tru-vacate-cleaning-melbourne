import { Button } from "@/components/ui/button";
import { useMetaTags } from "@/hooks/useMetaTags";
import { Link } from "@tanstack/react-router";
import { CheckCircle, Phone, Shield } from "lucide-react";

export default function BondCleaningPage() {
  useMetaTags({
    title:
      "Bond Cleaning Melbourne | 100% Bond Back Guarantee | Tru Vacate Cleaning",
    description:
      "Professional bond cleaning in Melbourne. We follow real estate inspection checklists to ensure you get every dollar of your bond back. Free re-clean guarantee. Call 0488 841 883.",
    ogImage:
      "https://truvacatecleaning.com.au/assets/generated/service-bond-cleaning.dim_800x500.jpg",
    canonical: "https://truvacatecleaning.com.au/services/bond-cleaning",
  });

  return (
    <>
      <section
        className="brand-gradient py-16"
        aria-label="Bond cleaning Melbourne service"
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
            <span className="text-white">Bond Cleaning Melbourne</span>
          </nav>
          <div className="max-w-3xl">
            <h1 className="font-display text-5xl font-black text-white mb-4">
              Bond Cleaning Melbourne
            </h1>
            <p className="text-white/80 text-xl leading-relaxed">
              Our professional bond clean follows the exact checklist Melbourne
              real estate agents use at final inspection. We make sure you get
              every cent of your bond back.
            </p>
          </div>
        </div>
      </section>

      <section
        className="py-16 bg-background"
        aria-label="Bond cleaning service details"
      >
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-8">
              <img
                src="/assets/generated/service-bond-cleaning.dim_800x500.jpg"
                alt="Bond cleaning Melbourne — professional end of lease clean with real estate checklist by Tru Vacate Cleaning"
                className="rounded-2xl w-full object-cover shadow-brand"
                loading="eager"
                width={800}
                height={500}
              />

              <article className="prose prose-slate max-w-none">
                <h2 className="font-display text-3xl font-black text-brand-navy-deep">
                  What Is Bond Cleaning?
                </h2>
                <p className="text-foreground/80 leading-relaxed">
                  Bond cleaning (also known as end of lease cleaning or vacate
                  cleaning) is a thorough professional clean of your rental
                  property when you're moving out. It's not a regular home clean
                  — it's a deep, detailed clean designed to meet the exacting
                  standards set by Melbourne real estate agents and property
                  managers.
                </p>
                <p className="text-foreground/80 leading-relaxed">
                  Your bond (usually four weeks' rent) is held by the
                  Residential Tenancies Bond Authority. To get it back, your
                  property must be left in the same clean condition as when you
                  moved in. A professional bond clean ensures exactly that.
                </p>

                <h2 className="font-display text-3xl font-black text-brand-navy-deep mt-8">
                  Our Bond Cleaning Process
                </h2>
                <p className="text-foreground/80 leading-relaxed">
                  Every bond clean we do follows a detailed 50-point checklist
                  aligned with Melbourne real estate standards. We work room by
                  room, area by area, making sure nothing is missed:
                </p>
                <ul className="space-y-2 text-foreground/80">
                  {[
                    "Pre-clean assessment — we review the property and note any areas needing extra attention",
                    "Kitchen deep clean — oven, stovetop, rangehood, benchtops, sink, and all cupboards",
                    "Bathroom and toilet sanitisation — tiles, grout, shower, toilet, mirror, taps",
                    "All rooms — vacuuming, mopping, dusting, wiping all surfaces",
                    "Windows — inside glass, tracks, sills, and fly screens",
                    "Walls and doors — spot cleaning scuffs and marks",
                    "Skirting boards, light switches, power points",
                    "Laundry — trough, machine area, shelving",
                    "Final inspection walkthrough — we check every area before we leave",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle className="h-5 w-5 text-brand-teal mt-0.5 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <h2 className="font-display text-3xl font-black text-brand-navy-deep mt-8">
                  Why Professional Is Better Than DIY
                </h2>
                <p className="text-foreground/80 leading-relaxed">
                  Many tenants try to do the bond clean themselves — and many
                  lose part of their bond because of it. Real estate agents are
                  trained to spot areas that amateur cleaners miss. The oven,
                  the grout lines, the window tracks, the rangehood filter —
                  these are the spots that fail most inspections.
                </p>
                <p className="text-foreground/80 leading-relaxed">
                  Professional bond cleaners bring commercial-grade equipment
                  and products that deliver results you simply can't achieve
                  with supermarket cleaning sprays and a mop. We also know the
                  checklist. We've done this hundreds of times and we know
                  exactly where inspectors look first.
                </p>

                <h2 className="font-display text-3xl font-black text-brand-navy-deep mt-8">
                  How We Ensure You Get Your Bond Back
                </h2>
                <p className="text-foreground/80 leading-relaxed">
                  We back our work with a 100% bond back guarantee. If your
                  property manager issues a cleaning notice after our service,
                  contact us within 72 hours and we'll re-clean the specified
                  areas for free. No cost to you. No hassle. We are fully
                  insured with public liability coverage, so you're protected if
                  anything happens during the clean.
                </p>
                <p className="text-foreground/80 leading-relaxed">
                  Our team is based in Melbourne and serves the entire
                  metropolitan area — from Frankston to Doncaster, and from
                  Sunbury to Dandenong. We offer flexible booking times
                  including weekends, and we can often accommodate last-minute
                  bookings.
                </p>
              </article>
            </div>

            <aside className="space-y-6">
              <div className="bg-card rounded-2xl p-6 border border-brand-teal/30 shadow-brand">
                <div className="flex items-center gap-3 mb-4">
                  <Shield className="h-6 w-6 text-brand-teal" />
                  <h3 className="font-display font-bold text-brand-navy-deep">
                    Bond Back Guarantee
                  </h3>
                </div>
                <p className="text-muted-foreground text-sm mb-5">
                  We'll re-clean for free if your property manager isn't
                  satisfied. That's our promise.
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
                  Pricing Guide
                </h3>
                <ul className="space-y-2.5 text-sm">
                  {[
                    ["1 Bedroom", "$250–$350"],
                    ["2 Bedrooms", "$350–$500"],
                    ["3 Bedrooms", "$450–$650"],
                    ["4 Bedrooms", "$550–$850"],
                    ["5+ Bedrooms", "$700–$1,000+"],
                  ].map(([prop, price]) => (
                    <li key={prop} className="flex justify-between">
                      <span className="text-foreground/70">{prop}</span>
                      <span className="font-display font-bold text-brand-teal">
                        {price}
                      </span>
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
