import EnquiryForm from "@/components/EnquiryForm";
import Hero from "@/components/Hero";
import JsonLd from "@/components/JsonLd";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

const image = "https://images.unsplash.com/photo-1528181304800-259b08848526?auto=format&fit=crop&w=1400&q=80";
export const metadata = pageMeta("Contact us", "Send your dates and ideas to RoseWood Holidays for a quote.", "/contact", image);

export default function Contact() {
  return (
    <div className="page-contact">
      <JsonLd data={{ "@context": "https://schema.org", "@type": "ContactPage", name: "Contact us", url: `${site.url}/contact` }} />
      <Hero title="Plan your trip" text="Share your dates and ideas and we will reply with options." image={image} />
      <section className="wrap split">
        <div><h2>Contact us</h2><p>{site.phone}</p><p>{site.email}</p></div>
        <div className="box"><EnquiryForm /></div>
      </section>
    </div>
  );
}
