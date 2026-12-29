export default function Hero({ title, text, image, tall, children }: { title: string; text: string; image: string; tall?: boolean; children?: React.ReactNode }) {
  return (
    <section className={tall ? "hero tall" : "hero"} style={{ backgroundImage: `linear-gradient(#351d2730, #351d27e0), url("${image}")` }}>
      <div className="wrap"><h1>{title}</h1><p>{text}</p>{children}</div>
    </section>
  );
}
