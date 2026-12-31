import Image from "@/components/ui/TravelImage";

type HeroProps = {
  title: string;
  text: string;
  image: string;
  overline?: string;
};

export default function Hero({ title, text, image, overline = "RoseWood Collection" }: HeroProps) {
  return (
    <section className="relative isolate flex min-h-[340px] items-end overflow-hidden bg-primary-dark pt-[88px] md:min-h-[420px]">
      <Image
        src={image}
        alt={title}
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover object-center opacity-80"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-t from-primary-dark/90 via-primary-dark/45 to-primary-dark/25"
      />
      <div className="rw-container py-12 md:py-16 text-white">
        <p className="rw-overline rw-overline-light mb-2.5">{overline}</p>
        <h1 className="rw-h1 max-w-3xl text-white">{title}</h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#f3eee7]">{text}</p>
      </div>
    </section>
  );
}
