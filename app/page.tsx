import Link from "next/link";
import { ArrowRight, ArrowUpRight, Sparkles, Zap, Layers } from "lucide-react";
import { HomeSearch } from "@/components/home-search";
import { ToolCard } from "@/components/tool-card";
import { TrendingSlider } from "@/components/trending-slider";
import { tools, categories } from "@/lib/tools";
import { Logo } from "@/components/logo";

export default function Home() {
  const featured = [
    ...tools.filter((tool) => tool.featured),
    tools.find((tool) => tool.slug === "notion-ai"),
    tools.find((tool) => tool.slug === "claude"),
    tools.find((tool) => tool.slug === "deepseek"),
    tools.find((tool) => tool.slug === "manus"),
    tools.find((tool) => tool.slug === "google-veo"),
  ].filter(Boolean) as typeof tools;

  const sliderSlugs = [
    "manus",
    "google-veo",
    "claude-code",
    "cursor",
    "perplexity",
    "lovable",
    "elevenlabs",
    "suno",
    "cline",
    "deepseek",
    "kimi",
    "google-imagen",
  ];
  const sliderTools = sliderSlugs
    .map((slug) => tools.find((t) => t.slug === slug))
    .filter(Boolean) as typeof tools;

  return (
    <div className="relative overflow-hidden">
      {/* Subtle Ambient Light in Background */}
      <div className="pointer-events-none absolute -top-36 left-1/2 -translate-x-1/2 h-[520px] w-[860px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(37,99,235,0.06)_0%,transparent_70%)] blur-3xl -z-10" />

      {/* Hero Section */}
      <section className="mx-auto max-w-[1200px] px-5 md:px-8 pt-14 pb-20 text-center relative">
        {/* Floating Logo Centerpiece */}
        <div className="mb-7 flex flex-col items-center justify-center animate-fade-down">
          <div className="animate-float">
            <Logo size="hero" showText={false} />
          </div>

          {/* Crisp Pill Badge */}
          <div className="mt-5 inline-flex items-center gap-2.5 rounded-full border border-black/[0.08] bg-white px-4 py-1.5 shadow-[0_2px_10px_rgba(17,19,24,0.05)]">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#2563eb] opacity-60"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#2563eb]"></span>
            </span>
            <span className="text-[11px] font-mono font-bold tracking-widest text-[#374151] uppercase">
              NEXT-GEN AI LAUNCHPAD <span className="text-[#2563eb] font-black">2026</span>
            </span>
          </div>
        </div>

        {/* Hero Headline */}
        <div className="max-w-4xl mx-auto animate-fade-up">
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight text-[#111318] leading-[1.06] mb-6">
            Find your next <br className="hidden sm:inline" />
            <span className="relative inline-block">
              <span className="text-[#2563eb] italic font-serif pr-2 font-normal" style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}>
                favorite
              </span>
              <span className="absolute -bottom-1 left-0 right-1 h-[3px] bg-[#2563eb] rounded-full"></span>
            </span>{" "}
            AI tool.
          </h1>

          <p className="text-sm sm:text-lg text-[#525866] max-w-xl mx-auto leading-relaxed font-normal">
            A little less searching. A lot more making. Discover handpicked, supercharged AI tools engineered for creators, coders, and forward thinkers.
          </p>

          {/* Interactive Search */}
          <HomeSearch />

          {/* Clean Stats Cards */}
          <div className="mt-14 max-w-3xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 pt-6">
            <div className="glossy-card p-4 text-center">
              <div className="text-2xl sm:text-3xl font-black font-mono text-[#2563eb]">
                {tools.length}+
              </div>
              <div className="text-[11px] font-semibold text-[#6b7280] mt-1 uppercase tracking-wider">
                Curated Tools
              </div>
            </div>

            <div className="glossy-card p-4 text-center">
              <div className="text-2xl sm:text-3xl font-black font-mono text-[#111318]">
                {categories.length - 1}
              </div>
              <div className="text-[11px] font-semibold text-[#6b7280] mt-1 uppercase tracking-wider">
                Categories
              </div>
            </div>

            <div className="glossy-card p-4 text-center">
              <div className="text-2xl sm:text-3xl font-black font-mono text-[#2563eb]">
                100%
              </div>
              <div className="text-[11px] font-semibold text-[#6b7280] mt-1 uppercase tracking-wider">
                Free to Explore
              </div>
            </div>

            <div className="glossy-card p-4 text-center">
              <div className="text-2xl sm:text-3xl font-black font-mono text-[#111318]">
                0
              </div>
              <div className="text-[11px] font-semibold text-[#6b7280] mt-1 uppercase tracking-wider">
                Hype, Just Value
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Spotlight Slider */}
      <TrendingSlider items={sliderTools} />

      {/* Featured Picks Section */}
      <section className="mx-auto max-w-[1200px] px-5 md:px-8 py-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-[#2563eb] mb-1 font-bold">
              <Sparkles size={13} className="fill-[#2563eb]" />
              <span>HANDPICKED EXCELLENCE</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111318] tracking-tight">
              Tools worth knowing
            </h2>
          </div>
          <Link
            href="/tools"
            className="inline-flex items-center gap-2 text-xs font-bold text-[#2563eb] hover:text-[#1d4ed8] transition-colors group"
          >
            <span>See all {tools.length} tools</span>
            <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform stroke-[2.2]" />
          </Link>
        </div>

        {/* Featured Tools Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {featured.map((tool, i) => (
            <ToolCard key={tool.slug} tool={tool} index={i} />
          ))}
        </div>

        {/* Category Strip */}
        <div className="glossy-card mt-12 p-6 sm:p-7">
          <div className="text-xs font-mono uppercase text-[#6b7280] font-bold mb-4 flex items-center gap-2">
            <Layers size={14} className="text-[#2563eb]" />
            <span>DISCOVER TOOLS BY INDUSTRY:</span>
          </div>
          <div className="flex flex-wrap gap-2.5">
            {categories.slice(1, 11).map((cat) => (
              <Link
                key={cat}
                href={`/categories#${encodeURIComponent(cat.toLowerCase().replaceAll(" ", "-"))}`}
                className="glossy-chip flex items-center gap-1.5"
              >
                <span>{cat}</span>
                <span className="text-[10px] text-[#9ca3af]">↗</span>
              </Link>
            ))}
            <Link
              href="/categories"
              className="btn-glossy-primary text-xs py-1.5 px-4 font-semibold"
            >
              <span>All Categories</span>
              <ArrowRight size={13} className="stroke-[2.2]" />
            </Link>
          </div>
        </div>
      </section>

      {/* Bottom CTA Section */}
      <section className="mx-auto max-w-[1200px] px-5 md:px-8 my-16">
        <div className="glossy-card relative p-8 sm:p-14 overflow-hidden">
          <div className="pointer-events-none absolute -right-20 -bottom-20 h-72 w-72 rounded-full bg-[#2563eb]/5 blur-3xl animate-pulse-glow" />

          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div className="space-y-3.5 max-w-xl text-left">
              <div className="inline-flex items-center gap-2 text-xs font-mono text-[#2563eb] uppercase tracking-wider font-bold">
                <Zap size={14} className="fill-[#2563eb]" />
                <span>BUILDING SOMETHING REVOLUTIONARY?</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-black text-[#111318] tracking-tight leading-snug">
                Good tools deserve to be found.
              </h2>
              <p className="text-xs sm:text-sm text-[#525866] leading-relaxed">
                Have you launched or uncovered an indispensable AI tool? Submit it to AIFindr and get discovered by thousands of active creators and developers.
              </p>
            </div>

            <div className="shrink-0 flex flex-col sm:flex-row gap-3.5">
              <Link
                href="/submit"
                className="btn-glossy-primary text-xs sm:text-sm py-3.5 px-7"
              >
                <span>Submit Your Tool</span>
                <ArrowUpRight size={16} className="stroke-[2.2]" />
              </Link>
              <Link
                href="/tools"
                className="btn-glossy-secondary text-xs sm:text-sm py-3.5 px-6"
              >
                <span>Browse Catalogue</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
