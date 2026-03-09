import { Button } from "@/components/ui/button";
import { useMetaTags } from "@/hooks/useMetaTags";
import { Link } from "@tanstack/react-router";
import { CheckCircle, Phone, Shield } from "lucide-react";

export default function VacateCleaningPage() {
  useMetaTags({
    title:
      "Vacate Cleaning Melbourne | End of Lease Cleaning Experts | Tru Vacate",
    description:
      "Professional vacate cleaning in Melbourne. We clean your rental property to real estate standards so you get your full bond back. 100% guarantee. Call 0488 841 883.",
    ogImage:
      "https://truvacatecleaning.com.au/assets/generated/service-bond-cleaning.dim_800x500.jpg",
    canonical: "https://truvacatecleaning.com.au/services/vacate-cleaning",
  });

  return (
    <>
      {/* Header */}
      <section
        className="brand-gradient py-16"
        aria-label="Vacate cleaning Melbourne service"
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
            <span className="text-white">Vacate Cleaning Melbourne</span>
          </nav>
          <div className="max-w-3xl">
            <h1 className="font-display text-5xl font-black text-white mb-4">
              Vacate Cleaning Melbourne
            </h1>
            <p className="text-white/80 text-xl leading-relaxed">
              Melbourne's trusted end-of-lease cleaning service. We clean every
              corner of your rental property so your property manager signs off
              on the first inspection — guaranteed.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section
        className="py-16 bg-background"
        aria-label="Vacate cleaning service details"
      >
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Content */}
            <div className="lg:col-span-2 space-y-8">
              <img
                src="/assets/generated/service-bond-cleaning.dim_800x500.jpg"
                alt="Professional vacate cleaning service Melbourne — end of lease clean by Tru Vacate Cleaning team"
                className="rounded-2xl w-full object-cover shadow-brand"
                loading="eager"
                width={800}
                height={500}
              />

              <article className="prose prose-slate max-w-none">
                <h2 className="font-display text-3xl font-black text-brand-navy-deep">
                  What Is Vacate Cleaning in Melbourne?
                </h2>
                <p className="text-foreground/80 leading-relaxed">
                  Vacate cleaning — also called end of lease cleaning or bond
                  cleaning — is a professional, top-to-bottom clean of your
                  rental property when you move out. It's not the same as a
                  regular weekly clean. It goes much deeper. Every surface,
                  every appliance, every cupboard inside and out.
                </p>
                <p className="text-foreground/80 leading-relaxed">
                  In Victoria, your lease agreement requires you to return the
                  property in the same clean condition it was in when you first
                  moved in. If you don't, your landlord or property manager can
                  use your bond money to hire professional cleaners. That means
                  you lose hundreds or even thousands of dollars of your own
                  money.
                </p>

                <h2 className="font-display text-3xl font-black text-brand-navy-deep mt-8">
                  What Does Our Vacate Clean Include?
                </h2>
                <p className="text-foreground/80 leading-relaxed">
                  Our Melbourne vacate cleaning service covers every area a real
                  estate agent will inspect. We follow the industry-standard
                  real estate checklist so nothing gets missed. Here's what we
                  clean:
                </p>
                <ul className="space-y-2 text-foreground/80">
                  {[
                    "All bedrooms and living areas — vacuumed, mopped, dusted, and wiped",
                    "Kitchen — oven, stovetop, rangehood, benchtops, splashback, cupboards inside and out, sink, taps",
                    "Bathrooms and ensuites — tiles, grout, toilet, bath, shower screens, mirrors, taps",
                    "Laundry — trough, taps, machine area, shelves",
                    "Windows — inside glass, window tracks, sills, and fly screens",
                    "Walls and skirting boards — spot cleaned for marks and scuffs",
                    "Light switches, door handles, and door frames",
                    "Ceiling fans, light fittings, and air conditioning filters",
                    "Garage, balcony, and outdoor areas (on request)",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle className="h-5 w-5 text-brand-teal mt-0.5 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <h2 className="font-display text-3xl font-black text-brand-navy-deep mt-8">
                  Why Choose Tru Vacate Cleaning Melbourne?
                </h2>
                <p className="text-foreground/80 leading-relaxed">
                  We've helped hundreds of Melbourne renters get their full bond
                  back. Our team knows exactly what real estate agents look for
                  — because we've done this hundreds of times in properties
                  across Melbourne CBD, South Yarra, Brunswick, Richmond,
                  Carlton, and beyond.
                </p>
                <p className="text-foreground/80 leading-relaxed">
                  We bring all our own professional-grade cleaning supplies. You
                  don't need to lift a finger. We work around your schedule and
                  can often clean on the same day or the day before your final
                  inspection.
                </p>

                <h2 className="font-display text-3xl font-black text-brand-navy-deep mt-8">
                  Our 100% Bond Back Guarantee
                </h2>
                <p className="text-foreground/80 leading-relaxed">
                  We stand behind our work. If your property manager raises any
                  cleaning issues after our service, we come back and re-clean
                  the affected areas at absolutely no extra cost. That's our
                  bond back guarantee — and we've never had to use it more than
                  once per property.
                </p>

                <h2 className="font-display text-3xl font-black text-brand-navy-deep mt-8">
                  Vacate Cleaning Pricing Guide
                </h2>
                <p className="text-foreground/80 leading-relaxed">
                  Our pricing is fixed and transparent — no hidden fees, no
                  surprise charges when we finish. Here's a general guide:
                </p>
                <ul className="space-y-2 text-foreground/80">
                  {[
                    "1-bedroom unit: $250–$350",
                    "2-bedroom unit or house: $350–$500",
                    "3-bedroom house: $450–$650",
                    "4-bedroom house: $550–$850",
                    "5-bedroom house: $700–$1,000+",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle className="h-4 w-4 text-brand-teal mt-0.5 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-foreground/80 leading-relaxed mt-4">
                  Carpet steam cleaning, oven cleaning, and external window
                  cleaning are optional add-ons. Contact us for a free,
                  no-obligation quote tailored to your specific property.
                </p>
              </article>
            </div>

            {/* Sidebar */}
            <aside className="space-y-6">
              {/* Quote CTA */}
              <div className="bg-card rounded-2xl p-6 border border-brand-teal/30 shadow-brand">
                <div className="flex items-center gap-3 mb-4">
                  <Shield className="h-6 w-6 text-brand-teal" />
                  <h3 className="font-display font-bold text-brand-navy-deep">
                    100% Bond Back Guarantee
                  </h3>
                </div>
                <p className="text-muted-foreground text-sm mb-5">
                  If your property manager isn't happy, we re-clean for free. No
                  questions asked.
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

              {/* Includes */}
              <div className="bg-card rounded-2xl p-6 border border-border shadow-xs">
                <h3 className="font-display font-bold text-brand-navy-deep mb-4">
                  All Packages Include
                </h3>
                <ul className="space-y-2.5">
                  {[
                    "Full real estate checklist",
                    "All cleaning supplies",
                    "Bond back guarantee",
                    "Public liability insurance",
                    "Trained professional cleaners",
                    "Flexible scheduling",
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

              {/* Service areas */}
              <div className="bg-brand-surface rounded-2xl p-6">
                <h3 className="font-display font-bold text-brand-navy-deep mb-3">
                  Service Areas
                </h3>
                <p className="text-muted-foreground text-sm">
                  Melbourne CBD, South Yarra, Richmond, Carlton, Brunswick,
                  Fitzroy, St Kilda, Prahran, Hawthorn, Toorak, Caulfield,
                  Oakleigh, Glen Waverley, and all surrounding suburbs.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
