import Image from "next/image";
import { photos } from "@/lib/photos";
import { site, whatsappLink } from "@/lib/site";

import Reveal from "@/components/Reveal";
import PageHeader from "@/components/PageHeader";
import GoogleReviews from "@/components/GoogleReviews";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact Our Kathmandu Chemical Supply Team",
  description: "Contact ESCU on Banshidhar Marg, Kathmandu for chemical pricing, bulk orders and product enquiries. Call, WhatsApp or email our supply team.",
  keywords: ["chemical supplier contact Nepal", "chemical supplier Kathmandu phone", "ESCU contact"],
  path: "/contact",
});

const methods = [
  {
    label: "Call us",
    value: site.phone,
    helper: "Most of our orders still start with a phone call. Ring us and ask.",
    href: `tel:${site.phoneInternational}`,
    action: "Call now",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
        <path
          d="M4.5 4h3l1.5 4-2 1.5a12 12 0 0 0 5.5 5.5L14 13l4 1.5v3a1.5 1.5 0 0 1-1.7 1.5A15.5 15.5 0 0 1 3 6.2 1.5 1.5 0 0 1 4.5 4Z"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    label: "Message on WhatsApp",
    value: site.whatsappDisplay,
    helper: "Quickest for a photo of a label, a quantity, or a quick price check.",
    href: whatsappLink("Hi ESCU, I'd like to ask about your products."),
    action: "Open WhatsApp",
    external: true,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
        <path d="M3.5 20.5 5 16.2A8 8 0 1 1 8 19.2l-4.5 1.3Z" strokeLinejoin="round" />
        <path d="M9 9.5c0 3 2.5 5.5 5.5 5.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    label: "Send an email",
    value: site.email,
    helper: "Best for official documents, spec sheets, and long product lists.",
    href: `mailto:${site.email}`,
    action: "Write to us",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
        <rect x="3" y="5.5" width="18" height="13" rx="2" />
        <path d="m3.8 6.8 8.2 6 8.2-6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

export default function ContactPage() {
  return (
    <div className="bg-paper">
      <PageHeader
        eyebrow="Contact"
        title={<>Talk to a <span className="italic text-amber-bright">real supplier.</span></>}
        sub="No call centre, no ticket number. You reach the same people who pack the order and load the truck."
      />

      <div className="max-w-6xl mx-auto px-5 py-16">
        <section
          aria-labelledby="hiring-notice"
          className="mb-12 flex flex-wrap items-center justify-between gap-5 border border-line border-l-4 border-l-amber bg-cream px-5 py-6 sm:px-8"
        >
          <div>
            <h2 id="hiring-notice" className="font-display text-2xl text-ink">We’re hiring</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Factory workers and delivery workers. Send us your name and the role you’re interested in.
            </p>
          </div>
          <a href={whatsappLink("Hi ESCU, I’d like to apply for a job.\nName: \nRole: ")} className="btn-primary">
            Apply on WhatsApp
          </a>
        </section>

        {/* ── Pick a method ─────────────────────────── */}
        <Reveal>
          <div className="flex items-baseline gap-3 mb-8">
            <h2 className="eyebrow text-amber-deep">Reach us</h2>
            <span className="h-px flex-1 bg-line" />
            <span className="eyebrow text-muted">Whichever is easiest</span>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-20">
          {methods.map((m, i) => (
            <Reveal key={m.label} delay={i * 0.08} className="min-w-0">
              <a
                href={m.href}
                target={m.external ? "_blank" : undefined}
                rel={m.external ? "noopener noreferrer" : undefined}
                className="group flex flex-col h-full bg-cream border border-line frame-ticks text-amber-deep p-7 transition-all hover:border-amber"
              >
                <div className="w-11 h-11 notch-sm bg-amber/10 text-amber-deep grid place-items-center mb-6 transition-colors group-hover:bg-amber group-hover:text-cream">
                  {m.icon}
                </div>
                <h3 className="eyebrow text-muted mb-2">{m.label}</h3>
                <div className="font-display text-xl text-ink leading-snug mb-3 [overflow-wrap:anywhere] group-hover:text-amber-deep transition-colors">
                  {m.value}
                </div>
                <p className="text-muted text-sm leading-relaxed mb-6">{m.helper}</p>
                <span className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-ink">
                  {m.action}

                </span>
              </a>
            </Reveal>
          ))}
        </div>

        {/* ── Find the warehouse ────────────────────── */}
        <Reveal>
          <div className="flex items-baseline gap-3 mb-8">
            <h2 className="eyebrow text-amber-deep">Find us</h2>
            <span className="h-px flex-1 bg-line" />
            <span className="eyebrow text-muted">Kathmandu</span>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-[1fr_1.4fr] gap-8 items-stretch">
          <Reveal>
            <div className="bg-ink text-cream h-full flex flex-col justify-between relative overflow-hidden">
              <div className="relative h-40 shrink-0">
                <Image
                  src={photos.warehouseDispatch}
                  alt="Warehouse storage and dispatch — illustrative photo"
                  fill
                  sizes="(min-width: 768px) 40vw, 100vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-ink/0" />
              </div>
              <div className="absolute inset-0 grid-blueprint opacity-20 pointer-events-none" aria-hidden />
              <div className="relative px-8 pb-8 -mt-6">
                <div className="eyebrow text-amber-bright mb-4">The warehouse</div>
                <p className="font-display text-2xl leading-snug mb-4">{site.address}</p>
                <p className="text-sm text-muted mb-4">Customer visits: Banshidhar Marg. Registered address: {site.registeredAddress}.</p>
                <p className="flex items-center gap-2.5 text-cream/70 text-sm mb-4">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-4 h-4 shrink-0 text-amber-bright">
                    <circle cx="12" cy="12" r="8.5" />
                    <path d="M12 7.5V12l3 1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {site.hours}
                </p>
                <p className="text-cream/55 text-sm leading-relaxed">
                  This is where the stock sits. Collect your order here, or let us
                  load it onto a truck. We deliver to every corner of Nepal.
                </p>
              </div>
              <div className="relative px-8 pb-8 pt-6 border-t border-[var(--ink-line)]">
                <p className="text-cream/45 text-sm leading-relaxed">
                  Supplying businesses and essential operations across Nepal
                  for more than three decades.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="rounded-md overflow-hidden border-2 border-ink h-80 md:h-full min-h-80">
              <iframe
                title="ESCU location map"
                className="w-full h-full min-h-80 grayscale-[0.2] contrast-[1.05]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src={`https://www.google.com/maps/embed?origin=mfe&pb=!1m3!2m1!1s${site.geo.lat},${site.geo.lng}!6i17`}
              />
            </div>
          </Reveal>
        </div>
        <div className="mt-8 border-t border-line pt-6 flex flex-wrap items-center justify-between gap-5">
          <div><h2 className="font-display text-xl text-ink mb-2">Planning a visit?</h2><p className="text-sm text-muted">Call before collecting so we can confirm your order and the pickup point.</p></div>
          <a href={whatsappLink("नमस्ते ESCU, मलाई उत्पादन बारे सोध्नु छ।")} lang="ne" className="btn-secondary">नेपालीमा कुरा गर्नुहोस्</a>
        </div>
      </div>
      <GoogleReviews />
    </div>
  );
}
