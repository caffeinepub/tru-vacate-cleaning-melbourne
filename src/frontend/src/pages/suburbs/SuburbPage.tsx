import { Button } from "@/components/ui/button";
import { useMetaTags } from "@/hooks/useMetaTags";
import { Link, useParams } from "@tanstack/react-router";
import { CheckCircle, ChevronRight, MapPin, Phone, Shield } from "lucide-react";
import { suburbs } from "./suburbsData";

const INCLUDE_ITEMS = [
  "Full real estate checklist",
  "All cleaning supplies",
  "Bond back guarantee",
  "Public liability insurance",
  "Trained professional cleaners",
  "Flexible scheduling",
];

const CLEAN_CHECKLIST = [
  "All bedrooms — vacuumed, mopped, dusted",
  "Kitchen — oven, stovetop, rangehood, cupboards inside & out",
  "Bathrooms & toilets — tiles, grout, mirrors, shower screens",
  "Laundry area — trough, taps, shelves",
  "Windows inside — glass, tracks, sills, fly screens",
  "Skirting boards, door frames & light switches",
  "Ceiling fans & light fittings",
  "Walls — spot-cleaned for marks & scuffs",
];

export default function SuburbPage() {
  const { suburb: slugParam } = useParams({ from: "/suburbs/$suburb" });
  const suburbData = suburbs.find((s) => s.slug === slugParam);

  // Nearby suburb name lookup helper
  const getSuburbName = (slug: string) => {
    const found = suburbs.find((s) => s.slug === slug);
    return found ? found.name : slug;
  };

  // Conditionally call hook — must be at top level, so we handle the not-found case after
  useMetaTags(
    suburbData
      ? {
          title: suburbData.title,
          description: suburbData.metaDescription,
          canonical: suburbData.canonical,
          ogImage:
            "https://truvacatecleaning.com.au/assets/generated/service-bond-cleaning.dim_800x500.jpg",
        }
      : {
          title: "Suburb Not Found | Tru Vacate Cleaning Melbourne",
          description:
            "We couldn't find that suburb page. Please visit our homepage to learn about our vacate cleaning services across Melbourne.",
        },
  );

  if (!suburbData) {
    return (
      <section className="py-24 bg-background text-center">
        <div className="container mx-auto px-4 max-w-xl">
          <h1 className="font-display text-4xl font-black text-brand-navy-deep mb-4">
            Suburb Not Found
          </h1>
          <p className="text-muted-foreground text-lg mb-8">
            Sorry, we couldn't find a page for that suburb. Check out all our
            Melbourne service areas below.
          </p>
          <Button
            asChild
            className="bg-brand-teal hover:bg-brand-teal-dark text-white font-display font-bold px-8 py-5 rounded-xl"
          >
            <Link to="/">Back to Home</Link>
          </Button>
        </div>
      </section>
    );
  }

  return (
    <>
      {/* ── Hero ── */}
      <section
        className="brand-gradient py-16"
        aria-label={`Vacate cleaning ${suburbData.name} service`}
        data-ocid="suburb.hero.section"
      >
        <div className="container mx-auto px-4">
          {/* Breadcrumb */}
          <nav
            className="flex items-center gap-2 text-white/60 text-sm mb-6 flex-wrap"
            aria-label="Breadcrumb"
          >
            <Link
              to="/"
              className="hover:text-white transition-colors"
              data-ocid="suburb.link"
            >
              Home
            </Link>
            <span>/</span>
            <span className="text-white/60">Suburbs</span>
            <span>/</span>
            <span className="text-white">{suburbData.name}</span>
          </nav>

          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm border border-white/25 rounded-full px-4 py-2 mb-6">
              <MapPin className="h-4 w-4 text-brand-teal" />
              <span className="text-white/90 text-sm font-semibold">
                {suburbData.name}, Melbourne
              </span>
            </div>
            <h1 className="font-display text-4xl md:text-5xl font-black text-white mb-4 leading-tight">
              Vacate Cleaning {suburbData.name}
              <span className="block text-brand-teal">
                Tru Vacate Cleaning Melbourne
              </span>
            </h1>
            <p className="text-white/80 text-xl leading-relaxed">
              {suburbData.heroSubtitle}
            </p>
          </div>
        </div>
      </section>

      {/* ── Main Content ── */}
      <section
        className="py-16 bg-background"
        aria-label={`Vacate cleaning service details for ${suburbData.name}`}
        data-ocid="suburb.content.section"
      >
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* ── Content Column ── */}
            <div className="lg:col-span-2 space-y-10">
              {/* Hero Image */}
              <img
                src="/assets/generated/service-bond-cleaning.dim_800x500.jpg"
                alt={`Professional vacate cleaning service in ${suburbData.name} Melbourne — Tru Vacate Cleaning team performing end of lease clean`}
                className="rounded-2xl w-full object-cover shadow-brand"
                loading="eager"
                width={800}
                height={500}
              />

              {/* Content Sections */}
              <article className="space-y-10">
                {suburbData.sections.map((section) => (
                  <div key={section.heading} className="space-y-4">
                    <h2 className="font-display text-2xl md:text-3xl font-black text-brand-navy-deep">
                      {section.heading}
                    </h2>
                    {section.body.map((para) => (
                      <p
                        key={para.slice(0, 40)}
                        className="text-foreground/80 leading-relaxed text-base"
                      >
                        {para}
                      </p>
                    ))}
                  </div>
                ))}
              </article>

              {/* What's Included Checklist */}
              <div className="bg-brand-surface rounded-2xl p-8 border border-brand-teal/20">
                <h2 className="font-display text-2xl font-black text-brand-navy-deep mb-6">
                  What We Clean in Every {suburbData.name} Vacate Clean
                </h2>
                <ul className="grid sm:grid-cols-2 gap-3">
                  {CLEAN_CHECKLIST.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-foreground/80"
                    >
                      <CheckCircle className="h-5 w-5 text-brand-teal mt-0.5 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA Banner */}
              <div className="brand-gradient rounded-2xl p-8 text-center">
                <h2 className="font-display text-2xl font-black text-white mb-3">
                  Ready to Get Your {suburbData.name} Bond Back?
                </h2>
                <p className="text-white/80 mb-6 text-base">
                  Book your professional vacate clean today. We confirm quickly
                  and work around your move-out date.
                </p>
                <div className="flex flex-wrap gap-3 justify-center">
                  <Button
                    asChild
                    className="bg-white text-brand-navy-deep hover:bg-white/90 font-display font-bold px-8 py-5 rounded-xl"
                    data-ocid="suburb.quote.button"
                  >
                    <Link to="/contact">Get a Free Quote</Link>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    className="border-2 border-white text-white bg-transparent hover:bg-white hover:text-brand-navy-deep font-display font-bold px-8 py-5 rounded-xl"
                  >
                    <a href="tel:0488841883">
                      <Phone className="mr-2 h-5 w-5" />
                      0488 841 883
                    </a>
                  </Button>
                </div>
              </div>
            </div>

            {/* ── Sidebar ── */}
            <aside className="space-y-6 lg:sticky lg:top-8 lg:self-start">
              {/* Quote CTA Card */}
              <div className="bg-card rounded-2xl p-6 border border-brand-teal/30 shadow-brand">
                <div className="flex items-center gap-3 mb-4">
                  <Shield className="h-6 w-6 text-brand-teal" />
                  <h3 className="font-display font-bold text-brand-navy-deep">
                    100% Bond Back Guarantee
                  </h3>
                </div>
                <p className="text-muted-foreground text-sm mb-5">
                  If your property manager isn't happy, we re-clean for free. No
                  questions asked. Your bond is safe with us.
                </p>
                <Button
                  asChild
                  className="w-full bg-brand-teal hover:bg-brand-teal-dark text-white font-display font-bold rounded-xl"
                  data-ocid="suburb.quote.button"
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

              {/* All Packages Include */}
              <div className="bg-card rounded-2xl p-6 border border-border shadow-xs">
                <h3 className="font-display font-bold text-brand-navy-deep mb-4">
                  All Packages Include
                </h3>
                <ul className="space-y-2.5">
                  {INCLUDE_ITEMS.map((item) => (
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

              {/* Nearby Suburbs */}
              <div className="bg-brand-surface rounded-2xl p-6">
                <h3 className="font-display font-bold text-brand-navy-deep mb-4">
                  Nearby Suburbs We Service
                </h3>
                <ul className="space-y-2">
                  {suburbData.nearbySuburbs.map((slug, idx) => (
                    <li key={slug}>
                      <Link
                        to="/suburbs/$suburb"
                        params={{ suburb: slug }}
                        className="flex items-center gap-2 text-sm text-brand-teal hover:text-brand-teal-dark font-semibold transition-colors group"
                        data-ocid={`suburb.nearby.link.${idx + 1}`}
                      >
                        <ChevronRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
                        {getSuburbName(slug)} Vacate Cleaning
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* WhatsApp CTA */}
              <div className="rounded-2xl overflow-hidden">
                <a
                  href="https://wa.me/610488841883"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 bg-[#25D366] hover:bg-[#1da851] transition-colors p-5 text-white font-display font-bold"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="w-8 h-8 flex-shrink-0"
                    aria-hidden="true"
                  >
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  <div>
                    <div className="text-base">Chat on WhatsApp</div>
                    <div className="text-white/80 text-xs font-normal">
                      Get a fast quote today
                    </div>
                  </div>
                </a>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
