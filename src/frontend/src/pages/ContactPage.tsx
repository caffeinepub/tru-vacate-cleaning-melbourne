import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useMetaTags } from "@/hooks/useMetaTags";
import { useSubmitContactForm } from "@/hooks/useQueries";
import {
  CheckCircle,
  Clock,
  Loader2,
  MessageSquare,
  Phone,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const serviceOptions = [
  { value: "vacate-cleaning", label: "Vacate Cleaning" },
  { value: "bond-cleaning", label: "Bond Cleaning" },
  { value: "carpet-cleaning", label: "Carpet Steam Cleaning" },
  { value: "oven-cleaning", label: "Oven & Kitchen Cleaning" },
  { value: "window-cleaning", label: "Window Cleaning" },
  { value: "bathroom-cleaning", label: "Bathroom & Toilet Cleaning" },
  { value: "full-package", label: "Full Package (All Services)" },
  { value: "other", label: "Other / Not Sure" },
];

export default function ContactPage() {
  useMetaTags({
    title: "Contact Tru Vacate Cleaning Melbourne | Free Quote | 0488 841 883",
    description:
      "Get a free vacate cleaning quote in Melbourne. Contact Tru Vacate Cleaning online, by phone 0488 841 883, or on WhatsApp. Fast response, flexible scheduling.",
    canonical: "https://truvacatecleaning.com.au/contact",
  });

  const { mutateAsync: submitForm, isPending } = useSubmitContactForm();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    serviceType: "",
    message: "",
    preferredDate: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleServiceChange = (value: string) => {
    setFormData((prev) => ({ ...prev, serviceType: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const { name, email, phone, serviceType, message, preferredDate } =
      formData;

    if (!name || !email || !phone || !serviceType || !message) {
      toast.error("Please fill in all required fields.");
      return;
    }

    const fullMessage = preferredDate
      ? `${message}\n\nPreferred Date: ${preferredDate}`
      : message;

    try {
      // Submit to backend canister
      await submitForm({
        name,
        email,
        phone,
        message: fullMessage,
        serviceType,
      });

      // Also open mailto so customer's email sends to us from their account
      const subject = encodeURIComponent(
        `Vacate Cleaning Quote Request — ${serviceType}`,
      );
      const body = encodeURIComponent(
        `Name: ${name}\nPhone: ${phone}\nService: ${serviceType}\nPreferred Date: ${preferredDate || "Flexible"}\n\nMessage:\n${message}`,
      );
      // Use hidden email — encoded to prevent email scraping
      const dest = atob("aHVtcHR5ZHVtcHR5Ym9uZGNsZWFuaW5nQGdtYWlsLmNvbQ==");
      window.open(`mailto:${dest}?subject=${subject}&body=${body}`, "_blank");

      setSubmitted(true);
      toast.success(
        "Your request has been sent! We'll get back to you within a few hours.",
      );
    } catch {
      toast.error("Something went wrong. Please call us on 0488 841 883.");
    }
  };

  return (
    <>
      {/* Header */}
      <section
        className="brand-gradient py-20"
        aria-label="Contact Tru Vacate Cleaning Melbourne"
      >
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <span className="inline-block text-brand-teal font-display font-bold text-sm tracking-widest uppercase mb-3">
              Get in Touch
            </span>
            <h1 className="font-display text-5xl font-black text-white mb-5">
              Get a Free Quote Today
            </h1>
            <p className="text-white/80 text-xl leading-relaxed">
              Fill in the form below and we'll get back to you within a few
              hours. Or call us right now on{" "}
              <a
                href="tel:0488841883"
                className="text-brand-teal font-bold hover:underline"
              >
                0488 841 883
              </a>
              .
            </p>
          </div>
        </div>
      </section>

      {/* Main Contact Section */}
      <section
        className="py-20 bg-background"
        aria-label="Contact form and information"
      >
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Form */}
            <div className="lg:col-span-2">
              {submitted ? (
                <div
                  data-ocid="contact.form.success_state"
                  className="bg-brand-teal/10 border border-brand-teal/30 rounded-2xl p-10 text-center"
                >
                  <CheckCircle className="h-16 w-16 text-brand-teal mx-auto mb-5" />
                  <h2 className="font-display text-3xl font-black text-brand-navy-deep mb-4">
                    Request Sent!
                  </h2>
                  <p className="text-foreground/80 text-lg leading-relaxed mb-6">
                    Thank you, <strong>{formData.name}</strong>! We've received
                    your request and we'll get back to you within a few hours.
                    Check your email for confirmation.
                  </p>
                  <p className="text-muted-foreground mb-8">
                    Need to speak to us right now? Call us on{" "}
                    <a
                      href="tel:0488841883"
                      className="text-brand-teal font-bold"
                    >
                      0488 841 883
                    </a>
                    .
                  </p>
                  <Button
                    onClick={() => setSubmitted(false)}
                    variant="outline"
                    className="border-brand-teal text-brand-teal hover:bg-brand-teal hover:text-white"
                  >
                    Submit Another Request
                  </Button>
                </div>
              ) : (
                <div className="bg-card rounded-2xl p-8 border border-border shadow-brand">
                  <h2 className="font-display text-2xl font-bold text-brand-navy-deep mb-6">
                    Request Your Free Quote
                  </h2>
                  <form
                    onSubmit={handleSubmit}
                    className="space-y-5"
                    noValidate
                  >
                    <div className="grid md:grid-cols-2 gap-5">
                      <div className="space-y-2">
                        <Label
                          htmlFor="name"
                          className="font-semibold text-brand-navy-deep"
                        >
                          Full Name *
                        </Label>
                        <Input
                          id="name"
                          name="name"
                          type="text"
                          placeholder="Your full name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          autoComplete="name"
                          data-ocid="contact.form.input"
                          className="h-12 border-border focus:ring-brand-teal"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label
                          htmlFor="phone"
                          className="font-semibold text-brand-navy-deep"
                        >
                          Phone Number *
                        </Label>
                        <Input
                          id="phone"
                          name="phone"
                          type="tel"
                          placeholder="04XX XXX XXX"
                          value={formData.phone}
                          onChange={handleChange}
                          required
                          autoComplete="tel"
                          data-ocid="contact.form.phone.input"
                          className="h-12 border-border focus:ring-brand-teal"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label
                        htmlFor="email"
                        className="font-semibold text-brand-navy-deep"
                      >
                        Email Address *
                      </Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="your@email.com.au"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        autoComplete="email"
                        data-ocid="contact.form.email.input"
                        className="h-12 border-border focus:ring-brand-teal"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label
                        htmlFor="service-type"
                        className="font-semibold text-brand-navy-deep"
                      >
                        Service Required *
                      </Label>
                      <Select
                        onValueChange={handleServiceChange}
                        value={formData.serviceType}
                      >
                        <SelectTrigger
                          id="service-type"
                          data-ocid="contact.form.service.select"
                          className="h-12 border-border focus:ring-brand-teal"
                        >
                          <SelectValue placeholder="Select a service..." />
                        </SelectTrigger>
                        <SelectContent>
                          {serviceOptions.map((opt) => (
                            <SelectItem key={opt.value} value={opt.value}>
                              {opt.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label
                        htmlFor="preferredDate"
                        className="font-semibold text-brand-navy-deep"
                      >
                        Preferred Date
                      </Label>
                      <Input
                        id="preferredDate"
                        name="preferredDate"
                        type="date"
                        value={formData.preferredDate}
                        onChange={handleChange}
                        className="h-12 border-border focus:ring-brand-teal"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label
                        htmlFor="message"
                        className="font-semibold text-brand-navy-deep"
                      >
                        Your Message *
                      </Label>
                      <Textarea
                        id="message"
                        name="message"
                        placeholder="Tell us about your property — number of bedrooms, location, special requirements..."
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={5}
                        data-ocid="contact.form.message.textarea"
                        className="border-border focus:ring-brand-teal resize-none"
                      />
                    </div>

                    <Button
                      type="submit"
                      size="lg"
                      disabled={isPending}
                      data-ocid="contact.form.submit_button"
                      className="w-full bg-brand-teal hover:bg-brand-teal-dark text-white font-display font-bold py-6 text-base rounded-xl"
                    >
                      {isPending ? (
                        <>
                          <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                          Sending...
                        </>
                      ) : (
                        "Send My Free Quote Request"
                      )}
                    </Button>

                    <p className="text-xs text-muted-foreground text-center">
                      By submitting this form, you agree to receive a response
                      via email or phone. We respond within a few hours during
                      business hours (Mon–Sat 7am–7pm).
                    </p>
                  </form>
                </div>
              )}
            </div>

            {/* Contact Info Sidebar */}
            <aside className="space-y-6">
              {/* Phone */}
              <div className="bg-card rounded-2xl p-6 border border-border shadow-brand">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-brand-teal/10 flex items-center justify-center text-brand-teal">
                    <Phone className="h-5 w-5" />
                  </div>
                  <h3 className="font-display font-bold text-brand-navy-deep">
                    Call Us Direct
                  </h3>
                </div>
                <a
                  href="tel:0488841883"
                  className="block text-2xl font-display font-black text-brand-teal hover:text-brand-teal-dark transition-colors mb-2"
                >
                  0488 841 883
                </a>
                <p className="text-muted-foreground text-sm">
                  Mon–Sat, 7am–7pm
                </p>
              </div>

              {/* WhatsApp */}
              <div className="bg-card rounded-2xl p-6 border border-border shadow-brand">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-[#25D366]/10 flex items-center justify-center">
                    <svg
                      viewBox="0 0 24 24"
                      fill="#25D366"
                      className="w-5 h-5"
                      aria-hidden="true"
                    >
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                  </div>
                  <h3 className="font-display font-bold text-brand-navy-deep">
                    WhatsApp Us
                  </h3>
                </div>
                <p className="text-muted-foreground text-sm mb-4">
                  Send us a message on WhatsApp for a fast response. We'll quote
                  you on the spot.
                </p>
                <Button
                  asChild
                  className="w-full bg-[#25D366] hover:bg-[#1da851] text-white font-display font-bold rounded-xl"
                >
                  <a
                    href="https://wa.me/610488841883"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-ocid="whatsapp.button"
                  >
                    Chat on WhatsApp
                  </a>
                </Button>
              </div>

              {/* Business Hours */}
              <div className="bg-card rounded-2xl p-6 border border-border shadow-xs">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-brand-teal/10 flex items-center justify-center text-brand-teal">
                    <Clock className="h-5 w-5" />
                  </div>
                  <h3 className="font-display font-bold text-brand-navy-deep">
                    Business Hours
                  </h3>
                </div>
                <div className="space-y-2 text-sm">
                  {[
                    ["Monday", "7:00am – 7:00pm"],
                    ["Tuesday", "7:00am – 7:00pm"],
                    ["Wednesday", "7:00am – 7:00pm"],
                    ["Thursday", "7:00am – 7:00pm"],
                    ["Friday", "7:00am – 7:00pm"],
                    ["Saturday", "7:00am – 7:00pm"],
                    ["Sunday", "Closed"],
                  ].map(([day, hours]) => (
                    <div key={day} className="flex justify-between">
                      <span className="text-foreground/70">{day}</span>
                      <span
                        className={`font-medium ${hours === "Closed" ? "text-red-500" : "text-brand-navy-deep"}`}
                      >
                        {hours}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Why Choose */}
              <div className="bg-brand-surface rounded-2xl p-6">
                <h3 className="font-display font-bold text-brand-navy-deep mb-4 flex items-center gap-2">
                  <MessageSquare className="h-5 w-5 text-brand-teal" />
                  What Happens Next?
                </h3>
                <ul className="space-y-3">
                  {[
                    "We reply within a few hours",
                    "We give you a fixed price upfront",
                    "We schedule your preferred date",
                    "We clean and you get your bond back",
                  ].map((step, i) => (
                    <li
                      key={step}
                      className="flex items-center gap-3 text-sm text-foreground/80"
                    >
                      <span className="w-6 h-6 rounded-full bg-brand-teal text-white flex items-center justify-center text-xs font-display font-bold flex-shrink-0">
                        {i + 1}
                      </span>
                      {step}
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
