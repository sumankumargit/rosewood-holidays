import Image from "@/components/ui/TravelImage";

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
        compact ? "min-h-[360px] md:min-h-[440px]" : "min-h-[460px] md:min-h-[580px]"
      }`}
    >
      <Image
        src={image}
        alt={title}
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgb(26_6_14_/_0.86)_0%,rgb(26_6_14_/_0.55)_45%,rgb(26_6_14_/_0.2)_100%)]"
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-3 -z-10 border border-white/12 md:inset-5" />
      <div className="rw-container pb-12 text-white md:pb-16">
        <p className="rw-overline rw-overline-light rw-rise mb-4">{overline}</p>
        <h1 className="rw-h1 max-w-4xl text-balance text-white">{title}</h1>
        <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-[#efe4d8] md:text-base">{text}</p>
        {children && <div className="mt-7">{children}</div>}
      </div>
    </section>
  );
}
