import Image from "@/components/ui/TravelImage";
import Link from "next/link";
import { ArrowRight, Compass, FileCheck2, ShieldCheck } from "lucide-react";
import Hero from "@/components/Hero";
import JsonLd from "@/components/JsonLd";
import MotionReveal from "@/components/ui/MotionReveal";
import Fly from "@/components/ui/Fly";
import { crumbs, pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "About RoseWood Holidays",
  "Learn how RoseWood Holidays approaches calm, transparent luxury travel planning across stays, holidays, cruises, transfers and visa guidance.",
  "/about",
  "/images/hero/hero-mauritius.webp"
);

const pillars = [
  { icon: Compass, title: "Tailored pacing", body: "Itineraries shaped around realistic flight timings, rest days and how you prefer to travel." },
  { icon: ShieldCheck, title: "Privacy & safety first", body: "Hosted payment gateways only; sensitive ID files kept outside public directories." },
  { icon: FileCheck2, title: "Plain honesty", body: "Clear sample labels during preview mode, transparent GST breakdowns and honest visa disclaimers." },
];

export default function AboutPage() {
  return (
    <div className="bg-canvas pb-24">
      <JsonLd data={crumbs([["Home", "/"], ["About", "/about"]])} />
      <Hero
        overline="Our Philosophy"
        title="Calm, considered travel planning"
        text="We believe booking a memorable trip should feel like speaking with a thoughtful hotel concierge — never navigating clutter or guesswork."
        image="/images/hero/hero-mauritius.webp"
      />

      <section className="rw-container grid items-center gap-14 py-20 lg:grid-cols-12 lg:gap-16 lg:py-28">
        <MotionReveal className="lg:col-span-6">
          <p className="rw-overline mb-5">The RoseWood Way</p>
          <h2 className="rw-h2 text-balance text-primary-dark">
            One desk, seven services, <span className="rw-italic text-ruby">zero noise.</span>
          </h2>
          <p className="rw-prose mt-6 text-base leading-relaxed text-text-muted">
            From beachfront suites and multi-city holidays to airport chauffeurs, private excursions, cruises and visa
            document checklists, RoseWood brings every detail under a single reference so nothing falls between tabs.
          </p>
          <p className="rw-prose mt-4 text-base leading-relaxed text-text-muted">
            We present base rates, GST and cancellation cutoffs plainly — and we never invent reviews, statistics,
            discounts or visa approval promises.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/contact" className="rw-btn rw-btn-primary rw-shine">
              Speak with our desk
              <ArrowRight className="h-4 w-4" strokeWidth={1.7} />
            </Link>
            <Link href="/services" className="rw-btn rw-btn-secondary">
              Explore services
            </Link>
          </div>
        </MotionReveal>

        <div className="relative lg:col-span-6">
          <Fly y={64}>
            <div className="relative aspect-[4/3] overflow-hidden rounded-[30px] bg-sand shadow-[var(--shadow-raised)]">
              <Image
                src="/images/hero/hero-indonesia.webp"
                alt="Terraced rice fields and palms in Bali"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </Fly>
          <Fly y={-110} className="relative z-10 -mt-14 ml-auto mr-4 w-max md:mr-8">
            <div className="rw-card flex items-center gap-4 px-6 py-5">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Compass className="h-5 w-5" strokeWidth={1.6} />
              </span>
              <span>
                <span className="block text-[10px] font-semibold tracking-[0.2em] text-gold-text uppercase">
                  One reference per trip
                </span>
                <span className="mt-1 block font-serif text-[24px] leading-none text-primary-dark">#RWH-XXXX</span>
              </span>
            </div>
          </Fly>
        </div>
      </section>

      <section className="bg-sand py-20 md:py-24">
        <div className="rw-container">
          <MotionReveal>
            <div className="max-w-2xl">
              <p className="rw-overline mb-5">What we hold ourselves to</p>
              <h2 className="rw-h2 text-balance text-primary-dark">
                Three promises, <span className="rw-italic text-ruby">kept quietly.</span>
              </h2>
            </div>
          </MotionReveal>
          <MotionReveal staggerSelector=".rw-about-pillar" className="mt-12">
            <div className="grid gap-6 md:grid-cols-3">
              {pillars.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="rw-about-pillar rw-card p-7 md:p-8">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-gold/60 bg-canvas text-gold-text">
                        <Icon className="h-5 w-5" strokeWidth={1.6} />
                      </span>
                      <span className="font-serif text-[24px] text-primary/30">0{idx + 1}</span>
                    </div>
                    <h3 className="mt-6 font-serif text-[28px] leading-[1.05] text-primary-dark">{item.title}</h3>
                    <p className="mt-3 text-[14.5px] leading-relaxed text-text-muted">{item.body}</p>
                  </div>
                );
              })}
            </div>
          </MotionReveal>
        </div>
      </section>
    </div>
  );
}
