import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AlertCircle } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import { policyPages } from "@/lib/content";
import { crumbs, pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return policyPages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = policyPages.find((p) => p.slug === slug);
  if (!page) return {};
  return pageMeta(page.title, page.summary, `/policies/${slug}`);
}

export default async function PolicyPage({ params }: Props) {
  const { slug } = await params;
  const page = policyPages.find((p) => p.slug === slug);
  if (!page) notFound();

  return (
    <div className="bg-canvas pt-[104px] pb-20">
      <JsonLd data={crumbs([["Home", "/"], [page.title, `/policies/${slug}`]])} />
      <div className="rw-container grid gap-10 lg:grid-cols-[240px_1fr]">
        <aside className="hidden h-fit sticky top-[96px] space-y-2 rounded-2xl border border-border bg-surface p-5 lg:block">
          <p className="rw-overline mb-3">Contents</p>
          {page.sections.map((s) => (
            <a key={s.id} href={`#${s.id}`} className="block py-1 text-xs font-medium text-text-muted hover:text-primary">
              {s.heading}
            </a>
          ))}
          <div className="mt-4 border-t border-border pt-4 space-y-1.5">
            <p className="text-[11px] font-semibold tracking-wider text-gold-text uppercase">All Policies</p>
            {policyPages.map((p) => (
              <Link
                key={p.slug}
                href={`/policies/${p.slug}`}
                className={`block text-xs ${p.slug === slug ? "font-semibold text-primary" : "text-text-muted hover:text-primary"}`}
              >
                {p.title}
              </Link>
            ))}
          </div>
        </aside>

        <article className="rw-prose space-y-8 rounded-[24px] border border-border bg-surface p-7 md:p-10 shadow-[var(--shadow-resting)]">
          <div className="flex items-start gap-3 rounded-2xl border border-warning/30 bg-warning/8 p-4 text-xs text-primary-dark">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-warning" strokeWidth={1.7} />
            <span><strong>{page.updated}.</strong> Replace with counsel-approved text before accepting live customer bookings.</span>
          </div>
          <header>
            <h1 className="rw-h1 text-primary-dark">{page.title}</h1>
            <p className="mt-2 text-base text-text-muted">{page.summary}</p>
          </header>
          <div className="space-y-8">
            {page.sections.map((sec) => (
              <section key={sec.id} id={sec.id} className="scroll-mt-28 space-y-2">
                <h2 className="font-serif text-2xl font-semibold text-primary-dark">{sec.heading}</h2>
                <p className="text-sm leading-relaxed text-text-muted">{sec.body}</p>
              </section>
            ))}
          </div>
        </article>
      </div>
    </div>
  );
}
