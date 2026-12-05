import Link from "next/link";
import { ArrowUpRight, Check, Compass, Shield, Zap } from "lucide-react";
import { Logo } from "@/components/logo";

export const metadata = {
  title: "About AIFindr — Curated for Curious Minds",
  description: "Learn more about AIFindr's mission to curate the best AI tools on the web.",
};

export default function AboutPage() {
  return (
    <section className="mx-auto max-w-[1100px] px-5 md:px-8 py-16 animate-fade-up">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Column: Story */}
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-[#2563eb]">
            <span className="h-2 w-2 rounded-full bg-[#2563eb]" />
            <span>A SMALL NOTE FROM OUR TEAM</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-[#111318] tracking-tight leading-[1.12]">
            For curious minds <br />
            and <em className="font-serif italic font-normal text-[#2563eb]">big ideas.</em>
          </h1>

          <p className="text-sm sm:text-base text-[#525866] leading-relaxed font-normal">
            The artificial intelligence landscape is exploding. Every single morning, hundreds of new algorithms, tools, and wrappers appear online. Finding the tools that actually save hours and elevate your work has become a full-time job.
          </p>

          <p className="text-sm sm:text-base text-[#525866] leading-relaxed font-normal">
            <strong className="text-[#111318] font-bold">AIFindr</strong> is designed to cut through that noise. We cut through the hype cycles and benchmark reality, maintaining a clean, fast, and thoughtful catalogue of high-signal tools.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <Link
              href="/tools"
              className="btn-glossy-primary text-xs sm:text-sm py-3.5 px-7"
            >
              <span>Explore the Directory</span>
              <ArrowUpRight size={16} className="stroke-[2.2]" />
            </Link>
            <a
              href="https://www.linkedin.com/in/abdullah-bajwa-dev/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-glossy-secondary text-xs sm:text-sm py-3.5 px-6"
            >
              <span>Owner LinkedIn</span>
              <ArrowUpRight size={15} className="stroke-[2.2]" />
            </a>
          </div>
        </div>

        {/* Right Column: Values Card */}
        <div className="lg:col-span-5">
          <div className="glossy-card p-8 sm:p-10 relative overflow-hidden">
            <div className="mb-6 animate-float">
              <Logo size="md" showText={false} />
            </div>

            <h2 className="text-2xl font-black text-[#111318] mb-2">
              Made for the making.
            </h2>
            <p className="text-xs text-[#525866] leading-relaxed mb-6 font-normal">
              We believe the best tools get out of your way and let your creativity, code, and vision shine.
            </p>

            <div className="space-y-3.5 pt-5 border-t border-black/[0.07]">
              <div className="flex items-center gap-3.5 text-xs text-[#111318] font-semibold">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-blue-200 bg-blue-50 text-[#2563eb] shrink-0">
                  <Check size={16} className="stroke-[2.5]" />
                </span>
                <span>Useful always beats noisy</span>
              </div>
              <div className="flex items-center gap-3.5 text-xs text-[#111318] font-semibold">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-blue-200 bg-blue-50 text-[#2563eb] shrink-0">
                  <Compass size={16} className="stroke-[2.5]" />
                </span>
                <span>Curiosity is our compass</span>
              </div>
              <div className="flex items-center gap-3.5 text-xs text-[#111318] font-semibold">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-blue-200 bg-blue-50 text-[#2563eb] shrink-0">
                  <Shield size={16} className="stroke-[2.5]" />
                </span>
                <span>Zero spam, thoroughly vetted entries</span>
              </div>
              <div className="flex items-center gap-3.5 text-xs text-[#111318] font-semibold">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-blue-200 bg-blue-50 text-[#2563eb] shrink-0">
                  <Zap size={16} className="stroke-[2.5]" />
                </span>
                <span>Constantly refreshed with breakthroughs</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
