import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Compass, FileCheck2, ShieldCheck } from "lucide-react";
import Hero from "@/components/Hero";
import JsonLd from "@/components/JsonLd";
import { crumbs, pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "About RoseWood Holidays",
  "Learn how RoseWood Holidays approaches calm, transparent luxury travel planning across stays, holidays, cruises, transfers and visa guidance.",
  "/about",
  "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1400&q=80"
);

export default function AboutPage() {
  return (
    <div className="bg-canvas pb-20">
      <JsonLd data={crumbs([["Home", "/"], ["About", "/about"]])} />
      <Hero
        overline="Our Philosophy"
        title="Calm, considered travel planning"
        text="We believe booking a memorable trip should feel like speaking with a thoughtful hotel concierge — never navigating clutter or guesswork."
        image="https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1400&q=80"
      />

      <section className="rw-container grid gap-12 py-16 lg:grid-cols-2 lg:items-center">
        <div className="space-y-4">
          <p className="rw-overline">The RoseWood Way</p>
          <h2 className="rw-h2 text-primary-dark">One desk, seven services, zero noise.</h2>
          <p className="rw-prose text-base leading-relaxed text-text-muted">
            From beachfront suites and multi-city holidays to airport chauffeurs, private excursions, cruises and visa document checklists, RoseWood brings every detail under a single reference so nothing falls between tabs.
          </p>
          <p className="rw-prose text-base leading-relaxed text-text-muted">
            We present base rates, GST and cancellation cutoffs plainly — and we never invent reviews, statistics, discounts or visa approval promises.
          </p>
          <Link href="/contact" className="rw-btn rw-btn-primary mt-4">
            Speak with our desk
            <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
          </Link>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-[24px] bg-sand shadow-[var(--shadow-raised)]">
          <Image
            src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=82"
            alt="Serene resort courtyard"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
      </section>

      <section className="bg-sand py-16">
        <div className="rw-container grid gap-6 md:grid-cols-3">
          {[
            { icon: Compass, title: "Tailored pacing", body: "Itineraries shaped around realistic flight timings, rest days and how you prefer to travel." },
            { icon: ShieldCheck, title: "Privacy & safety first", body: "Hosted payment gateways only; sensitive ID files kept outside public directories." },
            { icon: FileCheck2, title: "Plain honesty", body: "Clear sample labels during preview mode, transparent GST breakdowns and honest visa disclaimers." },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="rounded-2xl border border-border bg-surface p-6">
                <span className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-rose text-primary">
                  <Icon className="h-5 w-5" strokeWidth={1.6} />
                </span>
                <h3 className="font-serif text-2xl font-semibold text-primary-dark">{item.title}</h3>
                <p className="mt-2 text-sm text-text-muted">{item.body}</p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
