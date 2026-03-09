import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { useMetaTags } from "@/hooks/useMetaTags";
import { suburbs } from "@/pages/suburbs/suburbsData";
import { Link } from "@tanstack/react-router";
import {
  Award,
  CheckCircle,
  ChevronRight,
  Clock,
  DollarSign,
  Leaf,
  Phone,
  Shield,
  Star,
  ThumbsUp,
  Users,
} from "lucide-react";

const services = [
  {
    title: "Vacate Cleaning",
    description:
      "A thorough top-to-bottom clean of your entire rental property. We cover every room, every surface — guaranteed to meet real estate standards.",
    icon: "🏠",
    href: "/services/vacate-cleaning",
    image: "/assets/generated/service-bond-cleaning.dim_800x500.jpg",
    alt: "Professional vacate cleaning service Melbourne — full property end of lease clean",
  },
  {
    title: "Bond Cleaning",
    description:
      "Our professional bond cleaning service follows the exact checklist used by Melbourne real estate agents. We make sure you get every dollar of your bond back.",
    icon: "✅",
    href: "/services/bond-cleaning",
    image: "/assets/generated/service-bond-cleaning.dim_800x500.jpg",
    alt: "Bond cleaning Melbourne — professional end of lease cleaning with bond back guarantee",
  },
  {
    title: "Carpet Steam Cleaning",
    description:
      "Deep hot-water extraction removes dirt, stains, pet odours, and allergens from your carpets. Most real estate agents require this for bond return.",
    icon: "🧹",
    href: "/services/carpet-cleaning",
    image: "/assets/generated/service-carpet-cleaning.dim_800x500.jpg",
    alt: "Carpet steam cleaning Melbourne — hot water extraction removes stains and odours",
  },
  {
    title: "Oven & Kitchen Cleaning",
    description:
      "We deep-clean your oven, stovetop, rangehood, benchtops, and cupboards inside and out. Kitchens are the most scrutinised area during bond inspections.",
    icon: "🍳",
    href: "/services/oven-cleaning",
    image: "/assets/generated/service-oven-cleaning.dim_800x500.jpg",
    alt: "Oven and kitchen cleaning Melbourne — deep clean for bond inspection",
  },
  {
    title: "Window Cleaning",
    description:
      "Streak-free windows inside and out. We clean glass, tracks, sills, and fly screens to make your property shine during inspection.",
    icon: "🪟",
    href: "/services/window-cleaning",
    image: "/assets/generated/service-window-cleaning.dim_800x500.jpg",
    alt: "Window cleaning Melbourne — streak-free glass inside and out for bond inspections",
  },
  {
    title: "Bathroom & Toilet Cleaning",
    description:
      "Sparkling tiles, grout, mirrors, taps, toilet bowls, and shower screens. We remove soap scum, lime scale, and mould so your bathrooms pass inspection.",
    icon: "🚿",
    href: "/services/bathroom-cleaning",
    image: "/assets/generated/service-bathroom-cleaning.dim_800x500.jpg",
    alt: "Bathroom and toilet cleaning Melbourne — deep scrub, grout clean, mould removal",
  },
];

const whyUs = [
  {
    icon: <Star className="h-6 w-6" />,
    title: "5-Star Rated",
    desc: "Hundreds of happy Melbourne renters have trusted us to get their bond back. Check our Google reviews.",
  },
  {
    icon: <Shield className="h-6 w-6" />,
    title: "Bond Back Guarantee",
    desc: "If your property manager is not happy, we come back and re-clean at absolutely no extra cost.",
  },
  {
    icon: <Users className="h-6 w-6" />,
    title: "Experienced Team",
    desc: "Our cleaners are trained professionals who know exactly what real estate agents look for.",
  },
  {
    icon: <Leaf className="h-6 w-6" />,
    title: "Eco-Friendly Products",
    desc: "We use plant-based, non-toxic cleaning products that are safe for your family, pets, and the environment.",
  },
  {
    icon: <DollarSign className="h-6 w-6" />,
    title: "Affordable Pricing",
    desc: "Fixed-price packages with no hidden fees. You know exactly what you pay before we start.",
  },
];

const testimonials = [
  {
    name: "Sarah M.",
    suburb: "South Yarra",
    stars: 5,
    text: "Absolutely brilliant service! The team showed up on time, cleaned every single corner, and I got my full $2,400 bond back without any issues from the agent. Will definitely use Tru Vacate Cleaning again when I next move.",
  },
  {
    name: "James K.",
    suburb: "Brunswick",
    stars: 5,
    text: "I was really stressed about getting my bond back on a 3-bedroom house we'd lived in for 4 years. The Tru Vacate team transformed the place in one day. The oven looked brand new. The property manager was genuinely impressed. Highly recommend!",
  },
  {
    name: "Priya L.",
    suburb: "Carlton",
    stars: 5,
    text: "Best money I've ever spent. They cleaned the carpets, windows, bathrooms, kitchen — everything was spotless. My property manager said it was one of the cleanest vacates she'd seen. Got every cent of my bond back. Thank you!",
  },
];

const faqs = [
  {
    q: "What is Bond Cleaning and Why Is It Required?",
    a: `Bond cleaning (also called vacate cleaning or end of lease cleaning) is a thorough, top-to-bottom clean of your rental property when you move out. Your landlord or property manager requires it to make sure the home is in the same condition as when you moved in.

In Victoria, if the property is not cleaned to the required standard, your landlord can use your bond money to pay for a professional clean. That means you could lose hundreds or even thousands of dollars.

Bond cleaning covers everything — floors, walls, windows, kitchen appliances, bathrooms, toilets, laundry, and more. It's not just a regular clean. It's a deep clean that meets the standards set by real estate agents.

When you hire Tru Vacate Cleaning Melbourne, we clean your home to real estate standards so you get every dollar of your bond back.`,
  },
  {
    q: "Why Is Bond Cleaning Important?",
    a: `Bond cleaning is one of the most important things you do when you move out of a rental property. Here's why:

Your bond is usually four weeks' rent. In Melbourne, that could be anywhere from $1,500 to $5,000 or more. If you don't clean the property properly, the property manager can claim part or all of your bond to cover the cost of cleaning.

A professional bond clean protects your money. It also protects your rental history. If you leave a property in a mess, the property manager may put a note on your rental record, making it harder to rent again in the future.

Professional vacate cleaners know exactly what real estate agents look for during inspections. They follow a detailed checklist that covers every corner of the property.

With Tru Vacate Cleaning Melbourne, you get a 100% bond back guarantee. If your property manager is not happy with the clean, we come back and re-clean at no extra cost.`,
  },
  {
    q: "How Much for a Bond Clean?",
    a: `The cost of bond cleaning in Melbourne depends on the size of the property and its condition. Here are typical price ranges:

• Studio or 1-bedroom unit: $250–$350
• 2-bedroom unit or house: $350–$500
• 3-bedroom house: $450–$650
• 4-bedroom house: $550–$850
• 5-bedroom house: $700–$1,000+

These prices usually include all rooms, kitchen, bathrooms, windows (internal), and general cleaning. Carpet steam cleaning and external window cleaning are usually charged separately.

The best way to get an accurate price is to contact Tru Vacate Cleaning Melbourne for a free, no-obligation quote. We offer competitive pricing with no hidden fees.`,
  },
  {
    q: "What Is Full Bond Cleaning?",
    a: `Full bond cleaning (also called a full vacate clean) means we clean every single part of your property from top to bottom. Nothing gets skipped. Here's what a full bond clean includes:

• All rooms: vacuuming, mopping, dusting, wiping down surfaces
• Kitchen: oven, stovetop, rangehood, benchtops, cupboards inside and out, sink
• Bathrooms and toilets: tiles, grout, mirrors, taps, toilet bowls, shower screens
• Windows: inside glass, window tracks, sills, and fly screens
• Walls: spot cleaning marks and scuffs
• Skirting boards, light switches, and door handles
• Laundry: trough, taps, machine area
• Garage and outdoor areas (if applicable)

A full bond clean is different from a regular clean because it covers areas that most people don't clean during their weekly routine. Real estate agents use a strict inspection checklist, and our team cleans to that standard every single time.`,
  },
  {
    q: "Which Are the Top Rated Bond Cleaning Companies Near Me?",
    a: `Here are five of the top-rated bond cleaning companies you can check out:

1. Jim's Cleaning Melbourne (jimscleaning.com.au) — Jim's is one of Australia's most well-known cleaning franchises. They offer bond cleaning services across Melbourne with a satisfaction guarantee. Their large network means fast availability and consistent results.

2. Eco Cleaning Melbourne (ecocleaning.com.au) — Eco Cleaning specialises in environmentally friendly bond and vacate cleaning across Melbourne. They use plant-based, non-toxic products and offer a bond-back guarantee. Great choice for families and pet owners.

3. Whistle Clean Australia (whistleclean.com.au) — Whistle Clean is a Melbourne-based cleaning company known for thorough end-of-lease cleans. They work with major real estate agencies and are popular in the inner-city and eastern suburbs.

4. Clean To Shine Melbourne (cleantoshine.com.au) — Clean To Shine offers reliable bond and vacate cleaning services in Melbourne's northern and western suburbs. They are well-reviewed for punctuality, professionalism, and attention to detail.

5. Tru Bond Cleaning Brisbane (trubondcleaningbrisbane.com) — Tru Bond Cleaning is a trusted cleaning company known for delivering high-quality bond and vacate cleaning. They are committed to getting customers their full bond back with a thorough, professional clean. Their experienced team follows real estate inspection checklists to the letter, ensuring no corner is missed. With competitive pricing and a customer-first approach, Tru Bond Cleaning has built a solid reputation for reliability and results. Contact them for a free quote and experience the difference a professional bond clean makes.`,
  },
  {
    q: "Which Cleaning Products Are Best for Bond Cleaning?",
    a: `Using the right cleaning products makes a huge difference in bond cleaning. Here are some of the best products used by professional cleaners in Australia:

• Oven cleaners: Easy-Off Heavy Duty Oven Cleaner or Selleys Sugar Soap for greasy oven surfaces
• Bathroom cleaners: White King Bathroom Power Spray or HG Tile Cleaner for tiles and grout
• Glass cleaner: Windex Original or Method Glass Cleaner for streak-free windows and mirrors
• Multi-surface spray: Ajax Ultra or Spray 'n' Wipe for benchtops and surfaces
• Mould remover: Exit Mould Spray for bathrooms and laundries
• Floor cleaner: Pine O Cleen or Domestos for hard floors
• Carpet stain remover: Spot Shot or Vanish for carpet stains

Professional bond cleaners use commercial-grade products that are stronger and more effective than what you buy at Woolworths. At Tru Vacate Cleaning Melbourne, we bring all our own supplies — you don't need to provide anything.`,
  },
  {
    q: "How Much Does Professional Bond Cleaning Typically Cost?",
    a: `Professional bond cleaning in Melbourne typically costs between $250 and $1,000 depending on property size. Here's a breakdown:

• 1 bedroom: $250–$350
• 2 bedrooms: $350–$500
• 3 bedrooms: $450–$650
• 4 bedrooms: $550–$850
• 5+ bedrooms: $700–$1,000+

Add-ons like carpet steam cleaning ($80–$200), oven cleaning ($60–$100), and external window cleaning ($50–$150) are usually separate. Getting multiple services together often works out cheaper.

Always ask for an itemised quote so you know exactly what you're paying for. Tru Vacate Cleaning Melbourne offers transparent, fixed pricing with no surprise charges at the end.`,
  },
  {
    q: "What Products Are Best for Bond Cleaning Carpets?",
    a: `Carpet cleaning is one of the trickiest parts of a bond clean. Here are the best products and methods:

• Vanish Carpet PowerPowder (vanish.com.au) — Great for removing general odours and refreshing carpets before steam cleaning
• Spot Shot Instant Carpet Stain Remover (spotshot.com.au) — Works fast on coffee, wine, and pet stains
• White King Carpet Stain Remover (whiteking.com.au) — Effective on tough stains and safe for most carpet types
• Bissell Professional Carpet Cleaner — A favourite among professional cleaners for deep extraction

For the best results, most real estate agents require professional steam cleaning (hot water extraction) rather than just a spray-and-vacuum. Steam cleaning removes dirt, dust mites, allergens, and odours from deep within the carpet fibres.

Tru Vacate Cleaning Melbourne provides professional carpet steam cleaning as part of our bond cleaning packages.`,
  },
  {
    q: "How to Choose a Reliable Bond Cleaner?",
    a: `Choosing the right bond cleaner is important. Here's what to look for:

1. Bond back guarantee — The cleaner should offer a free re-clean if the property manager isn't satisfied
2. Experience with real estate checklists — They should know what real estate agents look for
3. Insurance — Public liability insurance protects you if anything gets damaged
4. Transparent pricing — No hidden fees or last-minute charges
5. Reviews and ratings — Check Google reviews, Facebook, and local directories
6. Professional equipment — Commercial-grade tools and products make a real difference
7. Availability — Can they clean on your move-out day or the day before?
8. Communication — Do they respond quickly and answer your questions clearly?

Tru Vacate Cleaning Melbourne ticks every box. We are experienced, insured, transparent about pricing, and offer a 100% bond back guarantee. Call us on 0488 841 883 or message us on WhatsApp.`,
  },
  {
    q: "Can I Book a Bond Cleaning Company Online with Satisfaction Guarantee?",
    a: `Yes! You can book Tru Vacate Cleaning Melbourne online right now through our website. Simply fill in the contact form or send us a WhatsApp message at 0488 841 883. We offer:

• Fast online booking confirmation
• Flexible scheduling to match your move-out date
• 100% satisfaction guarantee — if your property manager raises any issues, we come back and re-clean for free
• No upfront payment required until after the clean
• Fully insured team with years of experience

Booking online is quick and easy. Just tell us your property size, location, and preferred date, and we'll confirm your booking within a few hours. Don't leave your bond to chance — book with Melbourne's most trusted vacate cleaners today.`,
  },
  {
    q: "How Much Is a Cleaner Per Hour in Melbourne?",
    a: `In Melbourne, professional cleaners typically charge between $40 and $65 per hour for regular domestic cleaning. For specialised services like bond cleaning, the rates are usually fixed per job rather than per hour. Here's a rough guide:

• Regular home cleaning: $40–$55 per hour
• End of lease / bond cleaning: $55–$65 per hour (or fixed-price packages)
• Carpet steam cleaning: $80–$200 per room or area
• Window cleaning: $5–$15 per window

Fixed-price packages for bond cleaning are usually better value than hourly rates because you know exactly what you'll pay upfront. Tru Vacate Cleaning Melbourne offers fixed-price vacate cleaning packages starting from $250 for a 1-bedroom unit.`,
  },
  {
    q: "How Much Is an End of Lease Clean in Australia? How Much to Pay a Cleaner for 3 Hours? What Is the 20 Minute Rule in Cleaning?",
    a: `End of lease clean in Australia: End of lease cleaning costs typically range from $200 to $1,000+ depending on the size and condition of the property. In major cities like Melbourne, Sydney, and Brisbane, prices are slightly higher due to cost of living. A standard 3-bedroom house in Melbourne usually costs $450–$650 for a full bond clean.

How much to pay a cleaner for 3 hours: For a standard domestic cleaner in Melbourne, 3 hours at $45–$55 per hour works out to $135–$165. For a professional bond cleaner, rates can be $55–$65 per hour, so 3 hours would cost around $165–$195. Keep in mind that bond cleaning is always better done as a complete job rather than by the hour.

What is the 20 minute rule in cleaning? The 20-minute rule is a popular cleaning method where you spend just 20 minutes cleaning each room. You set a timer, focus only on that room, and move on when the time is up. It works well for regular maintenance cleaning at home. However, bond cleaning requires much more than 20 minutes per room. A proper bond clean of a 3-bedroom house can take 8–12 hours depending on its condition. That's why hiring professionals like Tru Vacate Cleaning Melbourne saves you time, stress, and money.`,
  },
];

export default function HomePage() {
  useMetaTags({
    title:
      "Vacate Cleaning Melbourne | Bond Cleaning Experts | Tru Vacate Cleaning",
    description:
      "Melbourne's trusted vacate cleaning experts. Get your full bond back with Tru Vacate Cleaning Melbourne. 100% satisfaction guarantee. Call 0488 841 883 now.",
    canonical: "https://truvacatecleaning.com.au/",
  });

  return (
    <>
      {/* ── Hero ── */}
      <section
        className="relative min-h-[92vh] flex items-center overflow-hidden"
        aria-label="Hero section"
      >
        {/* Background image with overlay */}
        <div className="absolute inset-0">
          <img
            src="/assets/generated/hero-vacate-cleaning-melbourne.dim_1200x600.jpg"
            alt="Professional vacate cleaning team working in Melbourne rental property — Tru Vacate Cleaning Melbourne"
            className="w-full h-full object-cover"
            loading="eager"
            width={1200}
            height={600}
          />
          <div className="absolute inset-0 brand-gradient opacity-88" />
          {/* Geometric accent */}
          <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-brand-teal/10 rounded-full blur-3xl translate-x-1/3 translate-y-1/3" />
        </div>

        <div className="container mx-auto px-4 relative z-10 py-20">
          <div className="max-w-3xl">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm border border-white/25 rounded-full px-4 py-2 mb-8">
              <Shield className="h-4 w-4 text-brand-teal" />
              <span className="text-white/90 text-sm font-semibold">
                100% Bond Back Guarantee
              </span>
            </div>

            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-black text-white leading-tight mb-6">
              Get Your Full <span className="text-brand-teal">Bond Back</span> —
              Guaranteed
            </h1>

            <p className="text-white/85 text-xl md:text-2xl leading-relaxed mb-10 max-w-2xl">
              Melbourne's most trusted vacate cleaning team. We clean your
              rental to real estate standards — so you get every dollar back.
            </p>

            {/* Trust signals */}
            <div className="flex flex-wrap gap-5 mb-10">
              {[
                "Licensed & Insured",
                "All Supplies Included",
                "Same-Day Available",
                "Mon–Sat 7am–7pm",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 text-white/80 text-sm"
                >
                  <CheckCircle className="h-4 w-4 text-brand-teal flex-shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4">
              <Button
                asChild
                size="lg"
                data-ocid="hero.primary_button"
                className="bg-brand-teal hover:bg-brand-teal-dark text-white font-display font-bold text-base px-8 py-6 rounded-xl shadow-brand-lg"
              >
                <Link to="/contact">
                  Get a Free Quote
                  <ChevronRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>

              <Button
                asChild
                size="lg"
                variant="outline"
                data-ocid="hero.secondary_button"
                className="border-2 border-white text-white bg-transparent hover:bg-white hover:text-brand-navy-deep font-display font-bold text-base px-8 py-6 rounded-xl"
              >
                <a href="tel:0488841883">
                  <Phone className="mr-2 h-5 w-5" />
                  Call 0488 841 883
                </a>
              </Button>

              <Button
                asChild
                size="lg"
                className="bg-[#25D366] hover:bg-[#1da851] text-white font-display font-bold text-base px-8 py-6 rounded-xl"
              >
                <a
                  href="https://wa.me/610488841883"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="w-5 h-5 mr-2"
                    aria-hidden="true"
                  >
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  WhatsApp Us
                </a>
              </Button>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/50 animate-bounce">
          <span className="text-xs font-medium tracking-widest uppercase">
            Scroll
          </span>
          <div className="w-px h-8 bg-white/30" />
        </div>
      </section>

      {/* ── Stats bar ── */}
      <section className="bg-brand-teal py-10" aria-label="Key statistics">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { value: "500+", label: "Happy Customers" },
              { value: "100%", label: "Bond Back Rate" },
              { value: "10+", label: "Years Experience" },
              { value: "4.9★", label: "Google Rating" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="font-display text-3xl md:text-4xl font-black text-white mb-1">
                  {stat.value}
                </div>
                <div className="text-white/80 text-sm font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Services Overview ── */}
      <section
        className="py-20 bg-background"
        aria-label="Our cleaning services"
      >
        <div className="container mx-auto px-4">
          <div className="text-center mb-14">
            <span className="inline-block text-brand-teal font-display font-bold text-sm tracking-widest uppercase mb-3">
              What We Do
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-black text-brand-navy-deep mb-4">
              Melbourne's Complete Vacate Cleaning Service
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              We cover every area your property manager will inspect — so you
              don't have to worry about a thing.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {services.map((service, i) => (
              <article
                key={service.title}
                data-ocid={`services.item.${i + 1}`}
                className="bg-card rounded-2xl overflow-hidden shadow-brand hover-lift group border border-border"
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
                  <div className="absolute top-4 left-4 text-3xl bg-white/90 rounded-xl w-12 h-12 flex items-center justify-center shadow-xs">
                    {service.icon}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-display text-xl font-bold text-brand-navy-deep mb-2">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                    {service.description}
                  </p>
                  <Link
                    to={service.href}
                    className="inline-flex items-center gap-1.5 text-brand-teal font-semibold text-sm hover:gap-3 transition-all"
                  >
                    Learn more <ChevronRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button
              asChild
              size="lg"
              className="bg-brand-navy hover:bg-brand-navy-deep text-white font-display font-bold px-10 py-6 rounded-xl"
            >
              <Link to="/services">View All Services</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* ── Why Choose Us ── */}
      <section
        className="py-20 section-alt"
        aria-label="Why choose Tru Vacate Cleaning"
      >
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="inline-block text-brand-teal font-display font-bold text-sm tracking-widest uppercase mb-3">
                Why Choose Us
              </span>
              <h2 className="font-display text-4xl md:text-5xl font-black text-brand-navy-deep mb-6">
                We Don't Just Clean — We Protect Your Bond
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                Moving out is stressful enough. We take the cleaning off your
                plate and make sure your property manager signs off on the first
                inspection — or we come back for free.
              </p>
              <div className="flex flex-col gap-5">
                {whyUs.map((item) => (
                  <div key={item.title} className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-brand-teal/10 flex items-center justify-center text-brand-teal flex-shrink-0">
                      {item.icon}
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-brand-navy-deep mb-1">
                        {item.title}
                      </h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-8 flex gap-4">
                <Button
                  asChild
                  className="bg-brand-teal hover:bg-brand-teal-dark text-white font-display font-bold px-8 py-5 rounded-xl"
                >
                  <Link to="/contact">Book Now</Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="border-brand-navy text-brand-navy-deep hover:bg-brand-navy hover:text-white font-display font-bold px-8 py-5 rounded-xl"
                >
                  <Link to="/about">Learn About Us</Link>
                </Button>
              </div>
            </div>
            <div className="relative">
              <img
                src="/assets/generated/service-bond-cleaning.dim_800x500.jpg"
                alt="Tru Vacate Cleaning Melbourne team cleaning rental property professionally for bond inspection"
                className="rounded-2xl shadow-brand-lg w-full"
                loading="lazy"
                width={800}
                height={500}
              />
              {/* Floating badge */}
              <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-brand-lg p-5 flex items-center gap-4">
                <div className="w-14 h-14 rounded-xl teal-gradient flex items-center justify-center flex-shrink-0">
                  <Award className="h-7 w-7 text-white" />
                </div>
                <div>
                  <div className="font-display font-black text-brand-navy-deep text-2xl">
                    100%
                  </div>
                  <div className="text-sm text-muted-foreground font-medium">
                    Bond Back Guarantee
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section
        className="py-20 bg-background"
        aria-label="Customer testimonials"
      >
        <div className="container mx-auto px-4">
          <div className="text-center mb-14">
            <span className="inline-block text-brand-teal font-display font-bold text-sm tracking-widest uppercase mb-3">
              What Melbourne Renters Say
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-black text-brand-navy-deep mb-4">
              Real Results, Real Bond Money Back
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-7">
            {testimonials.map((t, i) => (
              <article
                key={t.name}
                className={`bg-card rounded-2xl p-7 border border-border shadow-brand hover-lift ${
                  i === 1
                    ? "md:-mt-4 md:mb-4 border-brand-teal shadow-brand-lg"
                    : ""
                }`}
              >
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.stars }, (_, si) => (
                    <Star
                      key={`star-${t.name}-${si}`}
                      className="h-5 w-5 fill-amber-400 text-amber-400"
                    />
                  ))}
                </div>
                <blockquote className="text-foreground/80 text-base leading-relaxed mb-5 italic">
                  "{t.text}"
                </blockquote>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-brand-teal/15 flex items-center justify-center font-display font-bold text-brand-teal text-sm">
                    {t.name[0]}
                  </div>
                  <div>
                    <div className="font-display font-bold text-brand-navy-deep text-sm">
                      {t.name}
                    </div>
                    <div className="text-muted-foreground text-xs">
                      {t.suburb}, Melbourne
                    </div>
                  </div>
                  <div className="ml-auto flex items-center gap-1.5 text-xs text-muted-foreground bg-brand-surface px-2.5 py-1 rounded-full">
                    <ThumbsUp className="h-3 w-3 text-brand-teal" />
                    Bond Back ✓
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── How It Works ── */}
      <section
        className="py-20 section-alt"
        aria-label="How the booking process works"
      >
        <div className="container mx-auto px-4">
          <div className="text-center mb-14">
            <span className="inline-block text-brand-teal font-display font-bold text-sm tracking-widest uppercase mb-3">
              Simple Process
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-black text-brand-navy-deep mb-4">
              Book in 3 Easy Steps
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8 relative">
            {/* Connector line */}
            <div className="hidden md:block absolute top-8 left-[16.67%] right-[16.67%] h-0.5 bg-brand-teal/20" />
            {[
              {
                step: "01",
                title: "Get a Free Quote",
                desc: "Fill in our quick form or send us a WhatsApp. Tell us your property size, location, and move-out date.",
              },
              {
                step: "02",
                title: "We Confirm & Schedule",
                desc: "We confirm your booking within a few hours and schedule the clean on your preferred date.",
              },
              {
                step: "03",
                title: "Collect Your Bond",
                desc: "We clean to real estate standards. Your property manager is happy, and you get your full bond back.",
              },
            ].map((s) => (
              <div key={s.step} className="text-center relative">
                <div className="w-16 h-16 rounded-full brand-gradient text-white flex items-center justify-center font-display font-black text-xl mx-auto mb-5 shadow-brand">
                  {s.step}
                </div>
                <h3 className="font-display font-bold text-xl text-brand-navy-deep mb-3">
                  {s.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Service Areas / Suburbs ── */}
      <section
        className="py-20 bg-background"
        aria-label="Vacate cleaning Melbourne suburbs service areas"
        data-ocid="suburbs.section"
      >
        <div className="container mx-auto px-4">
          <div className="text-center mb-14">
            <span className="inline-block text-brand-teal font-display font-bold text-sm tracking-widest uppercase mb-3">
              Service Areas
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-black text-brand-navy-deep mb-4">
              Vacate Cleaning Across Melbourne Suburbs
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              We service all Melbourne suburbs. Click your suburb to learn more
              about our local vacate cleaning service.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {suburbs.map((suburb, i) => (
              <Link
                key={suburb.slug}
                to="/suburbs/$suburb"
                params={{ suburb: suburb.slug }}
                data-ocid={`suburbs.item.${i + 1}`}
                className="bg-card border border-border rounded-xl p-4 hover:border-brand-teal hover:shadow-brand transition-all group flex items-center justify-between"
              >
                <div>
                  <div className="font-display font-bold text-brand-navy-deep text-base group-hover:text-brand-teal transition-colors">
                    {suburb.name}
                  </div>
                  <div className="text-muted-foreground text-sm mt-0.5">
                    Vacate Cleaning
                  </div>
                </div>
                <ChevronRight className="h-5 w-5 text-brand-teal group-hover:translate-x-1 transition-transform flex-shrink-0" />
              </Link>
            ))}
          </div>

          <div className="text-center mt-10">
            <p className="text-muted-foreground text-sm">
              Don't see your suburb?{" "}
              <Link
                to="/contact"
                className="text-brand-teal font-semibold hover:underline"
              >
                Contact us
              </Link>{" "}
              — we cover all of Greater Melbourne.
            </p>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section
        className="py-20 section-alt"
        aria-label="Frequently asked questions about bond cleaning Melbourne"
      >
        <div className="container mx-auto px-4">
          <div className="text-center mb-14">
            <span className="inline-block text-brand-teal font-display font-bold text-sm tracking-widest uppercase mb-3">
              Got Questions?
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-black text-brand-navy-deep mb-4">
              Bond Cleaning FAQ
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Everything you need to know about vacate cleaning in Melbourne —
              answered simply and clearly.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <Accordion type="single" collapsible className="space-y-3">
              {faqs.map((faq, i) => (
                <AccordionItem
                  key={`faq-${i + 1}`}
                  value={`faq-${i + 1}`}
                  data-ocid={`faq.item.${i + 1}`}
                  className="border border-border rounded-xl px-6 bg-card shadow-xs"
                >
                  <AccordionTrigger className="font-display font-bold text-brand-navy-deep text-left text-base py-5 hover:no-underline hover:text-brand-teal">
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground text-sm leading-relaxed pb-5 whitespace-pre-line">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* ── Final CTA ── */}
      <section
        className="py-20 section-navy"
        aria-label="Call to action — book vacate cleaning Melbourne"
      >
        <div className="container mx-auto px-4 text-center">
          <span className="inline-block text-brand-teal font-display font-bold text-sm tracking-widest uppercase mb-4">
            Ready to Get Started?
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-black text-white mb-5">
            Book Melbourne's #1 Vacate Cleaners Today
          </h2>
          <p className="text-white/75 text-xl max-w-2xl mx-auto mb-10">
            Don't risk losing your bond. Get a free quote today and let our
            expert team handle the cleaning — guaranteed.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button
              asChild
              size="lg"
              className="bg-brand-teal hover:bg-brand-teal-dark text-white font-display font-bold px-10 py-6 rounded-xl text-base"
            >
              <Link to="/contact">Get a Free Quote</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-2 border-white text-white bg-transparent hover:bg-white hover:text-brand-navy-deep font-display font-bold px-10 py-6 rounded-xl text-base"
            >
              <a href="tel:0488841883">
                <Phone className="mr-2 h-5 w-5" />
                0488 841 883
              </a>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
