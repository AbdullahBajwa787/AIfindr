"use client";

import { ArrowUpRight, Bookmark, Sparkles } from "lucide-react";
import type { Tool } from "@/lib/tools";
import { BrandMark } from "@/components/brand-mark";
import { useState, useEffect } from "react";
import Link from "next/link";

export function ToolCard({ tool, index = 0 }: { tool: Tool; index?: number }) {
  const visitUrl = tool.affiliateUrl || tool.website;
  const [isSaved, setIsSaved] = useState(false);

  // Sync bookmark state with localStorage
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("aifindr_saved_tools") || "[]");
      setIsSaved(saved.includes(tool.slug));
    } catch {
      // ignore
    }
  }, [tool.slug]);

  const toggleSave = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      const saved = JSON.parse(localStorage.getItem("aifindr_saved_tools") || "[]");
      let nextSaved: string[];
      if (saved.includes(tool.slug)) {
        nextSaved = saved.filter((id: string) => id !== tool.slug);
        setIsSaved(false);
      } else {
        nextSaved = [...saved, tool.slug];
        setIsSaved(true);
      }
      localStorage.setItem("aifindr_saved_tools", JSON.stringify(nextSaved));
      window.dispatchEvent(new Event("aifindr_saved_changed"));
    } catch {
      setIsSaved(!isSaved);
    }
  };

  const getPriceBadgeStyle = (price: string) => {
    if (price === "Free") {
      return "border-emerald-200 text-emerald-700 bg-emerald-50";
    }
    if (price === "Paid") {
      return "border-violet-200 text-violet-700 bg-violet-50";
    }
    return "border-blue-200 text-[#2563eb] bg-blue-50/70";
  };

  return (
    <div
      className="glossy-card tool-card-modern animate-fade-up group relative flex flex-col justify-between p-5 sm:p-6"
      style={{ animationDelay: `${Math.min(index, 12) * 28}ms` }}
    >
      {/* Top Header: Icon + Category + Bookmark */}
      <div className="relative z-10">
        <div className="flex items-start justify-between gap-3">
          <Link href={`/tools/${tool.slug}`} className="flex items-center gap-3.5 min-w-0">
            <BrandMark tool={tool} />
            <div className="min-w-0">
              <h3 className="text-base font-bold text-[#111318] group-hover:text-[#2563eb] transition-colors truncate">
                {tool.name}
              </h3>
              <span className="text-[10px] font-mono font-semibold text-[#6b7280] uppercase tracking-wider">
                {tool.category}
              </span>
            </div>
          </Link>

          <div className="flex items-center gap-1.5 shrink-0">
            {tool.featured && (
              <span className="inline-flex items-center gap-1 rounded-full border border-blue-200 bg-blue-50 px-2 py-0.5 text-[9px] font-bold font-mono text-[#2563eb] tracking-wider">
                <Sparkles size={10} className="fill-[#2563eb]" />
                <span>PICK</span>
              </span>
            )}
            <button
              type="button"
              onClick={toggleSave}
              className={`p-1.5 rounded-xl border transition-all duration-200 ${
                isSaved
                  ? "border-[#2563eb] bg-blue-50 text-[#2563eb]"
                  : "border-black/[0.08] bg-[#f8f7f3] text-[#6b7280] hover:text-[#2563eb] hover:border-blue-200 hover:bg-blue-50/60"
              }`}
              title={isSaved ? "Remove from saved" : "Save tool"}
              aria-label={isSaved ? "Remove from saved" : "Save tool"}
            >
              <Bookmark size={14} className={isSaved ? "fill-[#2563eb]" : ""} />
            </button>
          </div>
        </div>

        {/* Description */}
        <Link href={`/tools/${tool.slug}`} className="block">
          <p className="mt-4 text-xs text-[#525866] leading-relaxed line-clamp-3 font-normal">
            {tool.description}
          </p>
        </Link>

        {/* Tags */}
        {tool.tags && tool.tags.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {tool.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-black/[0.06] bg-[#f8f7f3] px-2.5 py-0.5 text-[10px] font-mono text-[#525866]"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Bottom Bar: Price & Visit CTA */}
      <div className="relative z-10 mt-5 pt-4 border-t border-black/[0.06] flex items-center justify-between">
        <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[10px] font-semibold ${getPriceBadgeStyle(tool.price)}`}>
          {tool.price}
        </span>

        <a
          href={visitUrl}
          target="_blank"
          rel={tool.affiliateUrl ? "sponsored nofollow noopener noreferrer" : "noopener noreferrer"}
          className="inline-flex items-center gap-1 text-xs font-bold text-[#111318] hover:text-[#2563eb] transition-colors group/link"
        >
          <span>Visit</span>
          <ArrowUpRight size={14} className="transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
        </a>
      </div>
    </div>
  );
}
