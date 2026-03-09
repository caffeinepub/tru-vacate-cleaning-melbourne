import { Link } from "@tanstack/react-router";
import { Clock, Heart, MapPin, Phone } from "lucide-react";

const serviceAreas = [
  "Melbourne CBD",
  "Southbank",
  "St Kilda",
  "Richmond",
  "Brunswick",
  "Fitzroy",
  "Carlton",
  "Collingwood",
  "Prahran",
  "South Yarra",
  "Hawthorn",
  "Toorak",
  "Caulfield",
  "Oakleigh",
  "Glen Waverley",
  "Box Hill",
  "Doncaster",
  "Ringwood",
  "Frankston",
  "Dandenong",
];

const services = [
  { label: "Vacate Cleaning Melbourne", href: "/services/vacate-cleaning" },
  { label: "Bond Cleaning Melbourne", href: "/services/bond-cleaning" },
  { label: "Carpet Steam Cleaning", href: "/services/carpet-cleaning" },
  { label: "Oven & Kitchen Cleaning", href: "/services/oven-cleaning" },
  { label: "Window Cleaning", href: "/services/window-cleaning" },
  { label: "Bathroom & Toilet Cleaning", href: "/services/bathroom-cleaning" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-brand-navy-deep text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <img
              src="/assets/generated/tru-vacate-cleaning-logo-transparent.dim_400x120.png"
              alt="Tru Vacate Cleaning Melbourne logo"
              className="h-10 w-auto mb-4 brightness-0 invert"
              width={133}
              height={40}
            />
            <p className="text-white/75 text-sm leading-relaxed mb-5">
              Melbourne's most trusted vacate cleaning experts. We help you get
              your full bond back — guaranteed.
            </p>
            <div className="flex flex-col gap-3 text-sm">
              <a
                href="tel:0488841883"
                className="flex items-center gap-2 text-white/90 hover:text-brand-teal transition-colors"
              >
                <Phone className="h-4 w-4 text-brand-teal flex-shrink-0" />
                0488 841 883
              </a>
              <div className="flex items-start gap-2 text-white/75">
                <MapPin className="h-4 w-4 text-brand-teal flex-shrink-0 mt-0.5" />
                <span>Serving all Melbourne suburbs</span>
              </div>
              <div className="flex items-center gap-2 text-white/75">
                <Clock className="h-4 w-4 text-brand-teal flex-shrink-0" />
                <span>Mon–Sat 7am–7pm</span>
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-display font-bold text-white text-base mb-5">
              Our Services
            </h3>
            <ul className="flex flex-col gap-2.5">
              {services.map((s) => (
                <li key={s.href}>
                  <Link
                    to={s.href}
                    className="text-white/70 hover:text-brand-teal text-sm transition-colors"
                  >
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display font-bold text-white text-base mb-5">
              Quick Links
            </h3>
            <ul className="flex flex-col gap-2.5">
              <li>
                <Link
                  to="/"
                  className="text-white/70 hover:text-brand-teal text-sm transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/services"
                  className="text-white/70 hover:text-brand-teal text-sm transition-colors"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="text-white/70 hover:text-brand-teal text-sm transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-white/70 hover:text-brand-teal text-sm transition-colors"
                >
                  Contact
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-white/70 hover:text-brand-teal text-sm transition-colors"
                >
                  Get a Free Quote
                </Link>
              </li>
              <li>
                <a
                  href="https://wa.me/610488841883"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/70 hover:text-brand-teal text-sm transition-colors"
                >
                  WhatsApp Us
                </a>
              </li>
            </ul>
          </div>

          {/* Service Areas */}
          <div>
            <h3 className="font-display font-bold text-white text-base mb-5">
              Service Areas
            </h3>
            <div className="flex flex-wrap gap-2">
              {serviceAreas.map((area) => (
                <span
                  key={area}
                  className="text-xs text-white/65 bg-white/10 px-2 py-1 rounded-sm"
                >
                  {area}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-white/50">
            <p>© {year} Tru Vacate Cleaning Melbourne. All rights reserved.</p>
            <p className="flex items-center gap-1">
              Built with{" "}
              <Heart className="h-3.5 w-3.5 text-red-400 fill-red-400 mx-0.5" />{" "}
              using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                  typeof window !== "undefined"
                    ? window.location.hostname
                    : "truvacatecleaning.com.au",
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/60 hover:text-brand-teal transition-colors"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
