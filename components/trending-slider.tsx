"use client";

import { useRef, useState, useEffect } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, ArrowUpRight, Sparkles, Flame } from "lucide-react";
import type { Tool } from "@/lib/tools";
import { BrandMark } from "@/components/brand-mark";

export function TrendingSlider({ items }: { items: Tool[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);

  const updateScrollState = () => {
    const el = trackRef.current;
    if (!el) return;
    setCanLeft(el.scrollLeft > 12);
    setCanRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 12);
    const cardWidth = 316;
    setActiveIndex(Math.min(items.length - 1, Math.round(el.scrollLeft / cardWidth)));
  };

  useEffect(() => {
    updateScrollState();
    window.addEventListener("resize", updateScrollState);
    return () => window.removeEventListener("resize", updateScrollState);
  }, [items.length]);

  const scrollByAmount = (dir: "left" | "right") => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.min(el.clientWidth * 0.85, 640);
    el.scrollBy({
      left: dir === "left" ? -step : step,
      behavior: "smooth",
    });
  };

  return (
    <section className="mx-auto max-w-[1200px] px-5 md:px-8 pt-6 pb-10">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-[#2563eb] mb-1 font-bold">
            <Flame size={13} className="text-[#f97316]" />
            <span>SPOTLIGHT SLIDER • NEW & TRENDING</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111318] tracking-tight">
            Freshly Added & Popular
          </h2>
        </div>

        {/* Slider Controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => scrollByAmount("left")}
            disabled={!canLeft}
            aria-label="Previous tools"
            className="h-10 w-10 rounded-full border border-black/[0.08] bg-white flex items-center justify-center text-[#111318] shadow-sm transition-all duration-200 hover:border-[#2563eb]/40 hover:text-[#2563eb] disabled:opacity-35 disabled:cursor-not-allowed"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            type="button"
            onClick={() => scrollByAmount("right")}
            disabled={!canRight}
            aria-label="Next tools"
            className="h-10 w-10 rounded-full border border-black/[0.08] bg-white flex items-center justify-center text-[#111318] shadow-sm transition-all duration-200 hover:border-[#2563eb]/40 hover:text-[#2563eb] disabled:opacity-35 disabled:cursor-not-allowed"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      {/* Horizontal Smooth Snap Slider */}
      <div
        ref={trackRef}
        onScroll={updateScrollState}
        className="flex gap-4 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-4 pt-1 scrollbar-none"
      >
        {items.map((tool) => {
          const visitUrl = tool.affiliateUrl || tool.website;
          return (
            <div
              key={tool.slug}
              className="glossy-card snap-start shrink-0 w-[290px] sm:w-[310px] p-5 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <Link href={`/tools/${tool.slug}`} className="flex items-center gap-3 min-w-0">
                    <BrandMark tool={tool} />
                    <div className="min-w-0">
                      <h3 className="text-sm font-bold text-[#111318] group-hover:text-[#2563eb] transition-colors truncate">
                        {tool.name}
                      </h3>
                      <span className="text-[10px] font-mono font-semibold text-[#6b7280] uppercase tracking-wider">
                        {tool.category}
                      </span>
                    </div>
                  </Link>
                  <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 border border-blue-200/80 px-2 py-0.5 text-[9px] font-bold text-[#2563eb] shrink-0">
                    <Sparkles size={9} className="fill-[#2563eb]" />
                    <span>HOT</span>
                  </span>
                </div>

                <Link href={`/tools/${tool.slug}`} className="block">
                  <p className="mt-3.5 text-xs text-[#525866] leading-relaxed line-clamp-2">
                    {tool.description}
                  </p>
                </Link>
              </div>

              <div className="mt-4 pt-3.5 border-t border-black/[0.06] flex items-center justify-between">
                <Link
                  href={`/tools/${tool.slug}`}
                  className="text-[11px] font-semibold text-[#525866] hover:text-[#111318] transition-colors"
                >
                  View details
                </Link>
                <a
                  href={visitUrl}
                  target="_blank"
                  rel={tool.affiliateUrl ? "sponsored nofollow noopener noreferrer" : "noopener noreferrer"}
                  className="inline-flex items-center gap-1 rounded-full bg-[#111318] text-white px-3 py-1 text-[11px] font-semibold hover:bg-[#2563eb] transition-colors"
                >
                  <span>Open</span>
                  <ArrowUpRight size={12} />
                </a>
              </div>
            </div>
          );
        })}
      </div>

      {/* Subtle Progress Dots */}
      <div className="mt-2 flex items-center justify-center gap-1.5">
        {items.slice(0, Math.min(items.length, 8)).map((item, idx) => (
          <button
            key={item.slug}
            type="button"
            aria-label={`Slide ${idx + 1}`}
            onClick={() => {
              const el = trackRef.current;
              if (el) el.scrollTo({ left: idx * 316, behavior: "smooth" });
            }}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              activeIndex === idx ? "w-6 bg-[#2563eb]" : "w-1.5 bg-black/15 hover:bg-black/30"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
