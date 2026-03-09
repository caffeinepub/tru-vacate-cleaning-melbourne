import { Button } from "@/components/ui/button";
import { useMetaTags } from "@/hooks/useMetaTags";
import { Link } from "@tanstack/react-router";
import {
  Award,
  CheckCircle,
  Clock,
  Leaf,
  Phone,
  Shield,
  Star,
  Users,
} from "lucide-react";

const values = [
  {
    icon: <Shield className="h-6 w-6" />,
    title: "Honesty",
    desc: "We tell you what we can and can't do before we start. Our pricing is clear. No hidden fees. No surprises.",
  },
  {
    icon: <Star className="h-6 w-6" />,
    title: "Thoroughness",
    desc: "We don't cut corners. Every area on the real estate checklist gets cleaned. Every time.",
  },
  {
    icon: <Clock className="h-6 w-6" />,
    title: "Punctuality",
    desc: "We show up when we say we will. We finish when we say we will. Your time matters to us.",
  },
  {
    icon: <Users className="h-6 w-6" />,
    title: "Care",
    desc: "We treat your home with respect. We're careful around your belongings and we leave the property better than we found it.",
  },
  {
    icon: <Leaf className="h-6 w-6" />,
    title: "Eco-Friendly",
    desc: "We use plant-based, non-toxic cleaning products wherever possible — safe for your family, your pets, and the environment.",
  },
];

export default function AboutPage() {
  useMetaTags({
    title:
      "About Tru Vacate Cleaning Melbourne | Professional Bond Cleaning Team",
    description:
      "Meet the team at Tru Vacate Cleaning Melbourne. We're a locally owned professional vacate cleaning company helping Melbourne renters get their full bond back since 2013.",
    ogImage:
      "https://truvacatecleaning.com.au/assets/generated/about-team.dim_800x500.jpg",
    canonical: "https://truvacatecleaning.com.au/about",
  });

  return (
    <>
      {/* Header */}
      <section
        className="brand-gradient py-20"
        aria-label="About Tru Vacate Cleaning Melbourne"
      >
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <span className="inline-block text-brand-teal font-display font-bold text-sm tracking-widest uppercase mb-3">
              Our Story
            </span>
            <h1 className="font-display text-5xl font-black text-white mb-5">
              Melbourne's Most Trusted Vacate Cleaning Team
            </h1>
            <p className="text-white/80 text-xl leading-relaxed">
              We're a locally owned Melbourne cleaning company with one mission:
              help renters get their full bond back without the stress.
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section
        className="py-20 bg-background"
        aria-label="Company story and mission"
      >
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <img
                src="/assets/generated/about-team.dim_800x500.jpg"
                alt="Tru Vacate Cleaning Melbourne team — professional, experienced, and dedicated to getting your bond back"
                className="rounded-2xl shadow-brand-lg w-full"
                loading="eager"
                width={800}
                height={500}
              />
            </div>
            <div>
              <span className="inline-block text-brand-teal font-display font-bold text-sm tracking-widest uppercase mb-3">
                Who We Are
              </span>
              <h2 className="font-display text-4xl font-black text-brand-navy-deep mb-6">
                Built by Melburnians, for Melburnians
              </h2>
              <div className="space-y-4 text-foreground/80 leading-relaxed">
                <p>
                  Tru Vacate Cleaning Melbourne started with a simple idea:
                  Melbourne renters deserve a bond cleaning service they can
                  actually trust. One that shows up on time, cleans everything
                  properly, and backs their work with a genuine guarantee.
                </p>
                <p>
                  We've been serving Melbourne renters for over a decade. In
                  that time, we've helped hundreds of families, couples, and
                  individuals get their full bond back — from studios in the CBD
                  to five-bedroom homes in the eastern suburbs.
                </p>
                <p>
                  We know how stressful moving house is. That's why we take the
                  cleaning completely off your hands. You focus on your new
                  place. We make sure your old one is spotless.
                </p>
                <p>
                  Every member of our team is trained to clean to the exact
                  standard that Melbourne real estate agents expect. We follow
                  the same checklist that property managers use at inspections —
                  so we know exactly what needs to be done, and we do it right
                  the first time.
                </p>
              </div>
              <div className="mt-8">
                <Button
                  asChild
                  className="bg-brand-teal hover:bg-brand-teal-dark text-white font-display font-bold px-8 py-5 rounded-xl"
                >
                  <Link to="/contact">Get a Free Quote</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section
        className="py-20 section-alt"
        aria-label="Company values and principles"
      >
        <div className="container mx-auto px-4">
          <div className="text-center mb-14">
            <span className="inline-block text-brand-teal font-display font-bold text-sm tracking-widest uppercase mb-3">
              Our Values
            </span>
            <h2 className="font-display text-4xl font-black text-brand-navy-deep mb-4">
              What We Stand For
            </h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              These aren't just words on a page. These are the principles we
              apply to every single clean we do.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
            {values.map((v) => (
              <div
                key={v.title}
                className="bg-card rounded-2xl p-7 border border-border shadow-brand hover-lift"
              >
                <div className="w-12 h-12 rounded-xl bg-brand-teal/10 flex items-center justify-center text-brand-teal mb-5">
                  {v.icon}
                </div>
                <h3 className="font-display font-bold text-xl text-brand-navy-deep mb-3">
                  {v.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {v.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section
        className="py-20 bg-background"
        aria-label="Certifications and trust badges"
      >
        <div className="container mx-auto px-4">
          <div className="text-center mb-14">
            <span className="inline-block text-brand-teal font-display font-bold text-sm tracking-widest uppercase mb-3">
              Why You Can Trust Us
            </span>
            <h2 className="font-display text-4xl font-black text-brand-navy-deep mb-4">
              Certifications & Credentials
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              {
                icon: <Shield className="h-8 w-8" />,
                label: "Fully Insured",
                sub: "Public liability covered",
              },
              {
                icon: <Award className="h-8 w-8" />,
                label: "5-Star Rated",
                sub: "Google & Facebook",
              },
              {
                icon: <CheckCircle className="h-8 w-8" />,
                label: "Bond Back Guarantee",
                sub: "Free re-clean policy",
              },
              {
                icon: <Users className="h-8 w-8" />,
                label: "Trained Team",
                sub: "Real estate standard",
              },
            ].map((badge) => (
              <div
                key={badge.label}
                className="bg-card rounded-2xl p-6 text-center border border-border shadow-xs"
              >
                <div className="w-16 h-16 rounded-full bg-brand-teal/10 flex items-center justify-center text-brand-teal mx-auto mb-4">
                  {badge.icon}
                </div>
                <h3 className="font-display font-bold text-brand-navy-deep mb-1">
                  {badge.label}
                </h3>
                <p className="text-muted-foreground text-xs">{badge.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-brand-teal" aria-label="Company statistics">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { value: "500+", label: "Properties Cleaned" },
              { value: "100%", label: "Bond Back Rate" },
              { value: "10+", label: "Years in Melbourne" },
              { value: "4.9★", label: "Average Rating" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="font-display text-4xl font-black text-white mb-1">
                  {stat.value}
                </div>
                <div className="text-white/80 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="py-16 section-navy text-center"
        aria-label="Contact Tru Vacate Cleaning"
      >
        <div className="container mx-auto px-4">
          <h2 className="font-display text-4xl font-black text-white mb-5">
            Ready to Get Your Bond Back?
          </h2>
          <p className="text-white/75 text-xl max-w-xl mx-auto mb-8">
            Contact us today for a free, no-obligation quote. We'll have your
            property sparkling clean and ready for inspection.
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
