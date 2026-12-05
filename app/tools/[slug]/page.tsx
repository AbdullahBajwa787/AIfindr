import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Sparkles, ShieldCheck, Tag } from "lucide-react";
import { tools } from "@/lib/tools";
import { BrandMark } from "@/components/brand-mark";
import { ToolCard } from "@/components/tool-card";
import { ShareToolButton } from "@/components/share-tool-button";

export function generateStaticParams() {
  return tools.map((tool) => ({ slug: tool.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const tool = tools.find((item) => item.slug === slug);
  return {
    title: tool ? `${tool.name} — AIFindr` : "Tool not found — AIFindr",
    description: tool?.description,
  };
}

export default async function ToolDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const tool = tools.find((item) => item.slug === slug);
  if (!tool) notFound();

  const visitUrl = tool.affiliateUrl || tool.website;
  const relatedTools = tools
    .filter((t) => t.category === tool.category && t.slug !== tool.slug)
    .slice(0, 3);

  return (
    <section className="mx-auto max-w-[1100px] px-5 md:px-8 py-14 animate-fade-up">
      {/* Back link */}
      <Link
        href="/tools"
        className="inline-flex items-center gap-2 text-xs font-bold text-[#525866] hover:text-[#2563eb] mb-8 transition-colors"
      >
        <ArrowLeft size={16} className="stroke-[2.2]" />
        <span>Back to directory</span>
      </Link>

      {/* Hero Detail Article */}
      <article className="glossy-card p-6 sm:p-12 relative overflow-hidden">
        <div className="relative z-10">
          {/* Identity Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-8 border-b border-black/[0.07]">
            <div className="flex items-center gap-5">
              <BrandMark tool={tool} large />
              <div>
                <div className="flex items-center gap-3 flex-wrap">
                  <h1 className="text-2xl sm:text-4xl font-black text-[#111318] tracking-tight">
                    {tool.name}
                  </h1>
                  {tool.featured && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-[10px] font-mono font-bold text-[#2563eb]">
                      <Sparkles size={11} className="fill-[#2563eb]" />
                      <span>EDITOR'S PICK</span>
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-2.5 mt-2.5 text-xs text-[#525866]">
                  <span className="font-mono text-[#2563eb] font-bold uppercase tracking-wider">{tool.category}</span>
                  <span>•</span>
                  <span className="rounded-full border border-black/[0.08] bg-[#f8f7f3] px-3 py-0.5 text-[11px] font-semibold text-[#111318]">
                    {tool.price}
                  </span>
                </div>
              </div>
            </div>

            {/* Visit Action Button + Share */}
            <div className="flex items-center gap-2.5 flex-wrap">
              <ShareToolButton name={tool.name} />
              <a
                href={visitUrl}
                target="_blank"
                rel={tool.affiliateUrl ? "sponsored nofollow noopener noreferrer" : "noopener noreferrer"}
                className="btn-glossy-primary text-xs sm:text-sm py-3.5 px-7"
              >
                <span>Visit {tool.name}</span>
                <ArrowUpRight size={16} className="stroke-[2.2]" />
              </a>
            </div>
          </div>

          {/* Description */}
          <div className="py-8">
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-[#2563eb] mb-3">About this tool</h2>
            <p className="text-base sm:text-lg text-[#111318] leading-relaxed max-w-3xl font-medium">
              {tool.description}
            </p>
          </div>

          {/* Tags */}
          {tool.tags && tool.tags.length > 0 && (
            <div className="pt-2 pb-6">
              <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#6b7280] mb-3 flex items-center gap-1.5">
                <Tag size={13} className="text-[#2563eb]" />
                <span>Tags & Classifications</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {tool.tags.map((tag) => (
                  <Link
                    key={tag}
                    href={`/tools?q=${encodeURIComponent(tag)}`}
                    className="glossy-chip text-xs py-1.5 px-3"
                  >
                    #{tag}
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Affiliate & Disclaimer notes */}
          <div className="mt-6 rounded-2xl border border-black/[0.07] bg-[#f8f7f3] p-4 sm:p-5 text-xs text-[#525866] leading-relaxed flex items-start gap-3">
            <ShieldCheck size={18} className="text-[#2563eb] shrink-0 mt-0.5" />
            <div>
              <span>
                AIFindr is an independent software guide curated for craftsmanship and raw capability. Please verify {tool.name}'s official website for current features and subscription plans.
              </span>
              {tool.affiliateUrl && (
                <span className="block mt-1 text-[#6b7280] font-mono text-[11px]">
                  Transparency: AIFindr may earn a partner commission if you subscribe through this link at no additional cost to you.
                </span>
              )}
            </div>
          </div>
        </div>
      </article>

      {/* Related Tools */}
      {relatedTools.length > 0 && (
        <section className="mt-16">
          <div className="flex items-center justify-between mb-7">
            <h3 className="text-xl font-extrabold text-[#111318]">More tools in {tool.category}</h3>
            <Link
              href={`/tools?category=${encodeURIComponent(tool.category)}`}
              className="text-xs font-bold text-[#2563eb] hover:underline"
            >
              See all in {tool.category} →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {relatedTools.map((t, idx) => (
              <ToolCard key={t.slug} tool={t} index={idx} />
            ))}
          </div>
        </section>
      )}
    </section>
  );
}
