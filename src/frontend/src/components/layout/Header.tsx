import { Button } from "@/components/ui/button";
import { Link, useLocation } from "@tanstack/react-router";
import { Menu, Phone, X } from "lucide-react";
import { useEffect, useState } from "react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // biome-ignore lint/correctness/useExhaustiveDependencies: watching pathname to close mobile menu on navigation
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]); // eslint-disable-line react-hooks/exhaustive-deps

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/services", label: "Services" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ];

  const isActive = (href: string) => {
    if (href === "/") return location.pathname === "/";
    return location.pathname.startsWith(href);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-brand"
          : "bg-white/95 backdrop-blur-md shadow-xs"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 flex-shrink-0">
            <img
              src="/assets/generated/tru-vacate-cleaning-logo-transparent.dim_400x120.png"
              alt="Tru Vacate Cleaning Melbourne - Professional Bond & Vacate Cleaning Services"
              className="h-12 w-auto"
              width={160}
              height={48}
            />
          </Link>

          {/* Desktop Nav */}
          <nav
            className="hidden md:flex items-center gap-8"
            aria-label="Main navigation"
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                data-ocid={`nav.${link.label.toLowerCase()}.link`}
                className={`font-display font-semibold text-[15px] transition-colors duration-200 relative group ${
                  isActive(link.href)
                    ? "text-brand-teal"
                    : "text-brand-navy-deep hover:text-brand-teal"
                }`}
              >
                {link.label}
                <span
                  className={`absolute -bottom-1 left-0 h-0.5 bg-brand-teal transition-all duration-200 ${
                    isActive(link.href) ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="tel:0488841883"
              className="flex items-center gap-2 text-brand-navy-deep hover:text-brand-teal transition-colors font-semibold text-sm"
            >
              <Phone className="h-4 w-4" />
              0488 841 883
            </a>
            <Button
              asChild
              className="bg-brand-teal hover:bg-brand-teal-dark text-white font-display font-bold px-5"
            >
              <Link to="/contact">Get Free Quote</Link>
            </Button>
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            className="md:hidden p-2 text-brand-navy-deep hover:text-brand-teal transition-colors"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Nav */}
        {isOpen && (
          <nav
            className="md:hidden py-4 border-t border-border"
            aria-label="Mobile navigation"
          >
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  data-ocid={`nav.${link.label.toLowerCase()}.link`}
                  className={`px-4 py-3 rounded-lg font-display font-semibold text-base transition-colors ${
                    isActive(link.href)
                      ? "bg-brand-teal/10 text-brand-teal"
                      : "text-brand-navy-deep hover:bg-brand-surface hover:text-brand-teal"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-3 px-4 flex flex-col gap-3">
                <a
                  href="tel:0488841883"
                  className="flex items-center gap-2 text-brand-navy-deep font-semibold"
                >
                  <Phone className="h-4 w-4 text-brand-teal" />
                  0488 841 883
                </a>
                <Button
                  asChild
                  className="bg-brand-teal hover:bg-brand-teal-dark text-white font-display font-bold w-full"
                >
                  <Link to="/contact">Get Free Quote</Link>
                </Button>
              </div>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
