import { Button } from "@/components/ui/button";
import { useMetaTags } from "@/hooks/useMetaTags";
import { Link } from "@tanstack/react-router";
import { CheckCircle, Phone, Shield } from "lucide-react";

export default function WindowCleaningPage() {
  useMetaTags({
    title:
      "Window Cleaning Melbourne | Streak-Free Inside & Out | Tru Vacate Cleaning",
    description:
      "Professional window cleaning in Melbourne for vacate and bond inspections. Streak-free glass inside and out. Tracks, sills, and fly screens included. Call 0488 841 883.",
    ogImage:
      "https://truvacatecleaning.com.au/assets/generated/service-window-cleaning.dim_800x500.jpg",
    canonical: "https://truvacatecleaning.com.au/services/window-cleaning",
  });

  return (
    <>
      <section
        className="brand-gradient py-16"
        aria-label="Window cleaning Melbourne service"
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
            <span className="text-white">Window Cleaning Melbourne</span>
          </nav>
          <div className="max-w-3xl">
            <h1 className="font-display text-5xl font-black text-white mb-4">
              Window Cleaning Melbourne
            </h1>
            <p className="text-white/80 text-xl leading-relaxed">
              Streak-free windows that pass any bond inspection. We clean inside
              and outside glass, tracks, sills, frames, and fly screens — making
              your property shine.
            </p>
          </div>
        </div>
      </section>

      <section
        className="py-16 bg-background"
        aria-label="Window cleaning service details"
      >
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-8">
              <img
                src="/assets/generated/service-window-cleaning.dim_800x500.jpg"
                alt="Window cleaning Melbourne — streak-free inside and outside glass cleaning for vacate and bond inspection"
                className="rounded-2xl w-full object-cover shadow-brand"
                loading="eager"
                width={800}
                height={500}
              />

              <article className="prose prose-slate max-w-none">
                <h2 className="font-display text-3xl font-black text-brand-navy-deep">
                  Professional Window Cleaning for Melbourne Rentals
                </h2>
                <p className="text-foreground/80 leading-relaxed">
                  Clean windows transform the way a property looks. They let in
                  more light, make rooms feel bigger, and signal to your
                  property manager that the property has been cared for. During
                  bond inspections in Melbourne, dirty, streaky, or track-filled
                  windows are a common reason for deductions.
                </p>
                <p className="text-foreground/80 leading-relaxed">
                  Our professional window cleaning service covers every part of
                  your windows — not just the glass. We clean the tracks, sills,
                  frames, and fly screens too. These areas are often overlooked
                  by tenants doing their own cleaning, and they're always on the
                  real estate inspection checklist.
                </p>

                <h2 className="font-display text-3xl font-black text-brand-navy-deep mt-8">
                  What's Included in Our Window Cleaning Service
                </h2>
                <ul className="space-y-2 text-foreground/80">
                  {[
                    "Inside glass — all window panes cleaned streak-free with professional glass cleaner",
                    "Outside glass — external glass cleaned and polished (where accessible)",
                    "Window tracks — all dirt, dust, and debris removed from tracks and channels",
                    "Window sills — wiped clean inside and out",
                    "Window frames — frames cleaned and wiped down",
                    "Fly screens — removed, cleaned, and reinstalled",
                    "Sliding door glass — treated the same as windows",
                    "Mirror surfaces — any large internal mirrors polished streak-free",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle className="h-5 w-5 text-brand-teal mt-0.5 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <h2 className="font-display text-3xl font-black text-brand-navy-deep mt-8">
                  Our Streak-Free Cleaning Method
                </h2>
                <p className="text-foreground/80 leading-relaxed">
                  We use professional-grade squeegees, microfibre cloths, and
                  window cleaning solutions designed to leave glass
                  crystal-clear with no streaks. Unlike supermarket glass sprays
                  that often leave residue, our products evaporate cleanly and
                  leave a streak-free finish that makes glass look brand new.
                </p>
                <p className="text-foreground/80 leading-relaxed">
                  For hard-to-reach windows, we use extension poles so we can
                  safely reach higher windows without ladders where possible.
                  For properties with high or external second-storey windows, we
                  assess each situation and find the safest and most effective
                  solution.
                </p>

                <h2 className="font-display text-3xl font-black text-brand-navy-deep mt-8">
                  Window Cleaning Pricing
                </h2>
                <p className="text-foreground/80 leading-relaxed">
                  Window cleaning is included as part of all our full vacate and
                  bond cleaning packages (internal windows). External window
                  cleaning and fly screens are available as add-ons:
                </p>
                <ul className="space-y-2 text-foreground/80">
                  {[
                    "Internal windows: included in all packages",
                    "External windows: $5–$15 per window",
                    "Fly screens: $5–$8 per screen",
                    "Sliding doors: $15–$25 each (inside and out)",
                    "Full window clean package (internal + external): from $100",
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
                    Streak-Free Guarantee
                  </h3>
                </div>
                <p className="text-muted-foreground text-sm mb-5">
                  If there are any streaks or marks after our clean, we come
                  back and fix it for free.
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
                    "Inside glass",
                    "Outside glass",
                    "Window tracks & channels",
                    "Sills & frames",
                    "Fly screens",
                    "Sliding doors",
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
