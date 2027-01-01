import Image from "@/components/ui/TravelImage";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

type HeroProps = {
  title: string;
  text: string;
  image: string;
  overline?: string;
  children?: React.ReactNode;
  compact?: boolean;
};

export default function Hero({ title, text, image, overline = "RoseWood Collection", children, compact = false }: HeroProps) {
  return (
    <section
      className={`relative isolate flex items-end overflow-hidden bg-primary-dark ${
        compact ? "min-h-[420px] md:min-h-[500px]" : "min-h-[540px] md:min-h-[660px]"
      }`}
    >
      <Image
        src={image}
        alt={title}
        fill
        priority
        sizes="100vw"
        className="rw-hero-zoom -z-20 object-cover object-center"
      />
      {/* Neutral ink gradients keep the photograph true-coloured while text stays crisp */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgb(4_17_25_/_0.9)_0%,rgb(4_17_25_/_0.62)_38%,rgb(4_17_25_/_0.12)_72%,rgb(4_17_25_/_0.05)_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(4_17_25_/_0.55)_0%,transparent_28%,rgb(4_17_25_/_0.35)_70%,rgb(4_17_25_/_0.9)_100%)]"
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-3 -z-10 border border-white/10 md:inset-5" />

      <div className="rw-container pb-14 text-white md:pb-20">
        <nav aria-label="Breadcrumb" className="rw-fade-up mb-6 flex items-center gap-2 text-[10.5px] font-semibold tracking-[0.22em] text-white/60 uppercase">
          <Link href="/" className="transition hover:text-glacier">
            Home
          </Link>
          <ChevronRight className="h-3 w-3 text-glacier" strokeWidth={1.8} />
          <span className="text-white/85">{overline}</span>
        </nav>
        <h1 className="rw-h1 max-w-4xl text-balance text-white">{title}</h1>
        <p className="rw-fade-up mt-6 max-w-2xl text-[15px] leading-relaxed text-white/80 md:text-[17px]" style={{ animationDelay: "120ms" }}>
          {text}
        </p>
        {children && <div className="mt-9">{children}</div>}
      </div>
    </section>
  );
}
