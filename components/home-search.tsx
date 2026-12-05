"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { Search, Sparkles, Flame, ArrowRight, Shuffle, ArrowUpRight } from "lucide-react";
import { FormEvent, useState, useEffect, useRef, useMemo } from "react";
import { tools } from "@/lib/tools";
import { BrandMark } from "@/components/brand-mark";

const popularTags = [
  { label: "ChatGPT", query: "ChatGPT" },
  { label: "Claude", query: "Claude" },
  { label: "Midjourney", query: "Midjourney" },
  { label: "Cursor", query: "Cursor" },
  { label: "ElevenLabs", query: "ElevenLabs" },
  { label: "Suno", query: "Suno" },
  { label: "Free Tools", query: "Free" },
];

export function HomeSearch() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);

  // Instant live search suggestions
  const suggestions = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return tools
      .filter((t) =>
        `${t.name} ${t.category} ${t.description} ${(t.tags || []).join(" ")}`
          .toLowerCase()
          .includes(q)
      )
      .slice(0, 5);
  }, [query]);

  // Focus search input on '/' shortcut & close on Escape/outside click
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "/" && document.activeElement !== inputRef.current && document.activeElement?.tagName !== "INPUT") {
        e.preventDefault();
        inputRef.current?.focus();
      } else if (e.key === "Escape") {
        setOpen(false);
        inputRef.current?.blur();
      }
    }
    function handleClickOutside(e: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  function search(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setOpen(false);
    if (query.trim()) {
      router.push(`/tools?q=${encodeURIComponent(query.trim())}`);
    } else {
      router.push("/tools");
    }
  }

  function handleTagClick(tagQuery: string) {
    router.push(`/tools?q=${encodeURIComponent(tagQuery)}`);
  }

  function handleSurpriseMe() {
    const randomTool = tools[Math.floor(Math.random() * tools.length)];
    if (randomTool) {
      router.push(`/tools/${randomTool.slug}`);
    }
  }

  return (
    <div ref={wrapperRef} className="w-full max-w-2xl mx-auto mt-8 relative z-30">
      {/* Crisp Pill Search Bar */}
      <form onSubmit={search} className="relative group">
        <div className="glossy-search flex items-center gap-3 pl-5 pr-2 py-2">
          <Search size={18} className="text-[#2563eb] shrink-0 stroke-[2.2]" />

          <input
            ref={inputRef}
            type="text"
            value={query}
            onFocus={() => setOpen(true)}
            onChange={(e) => {
              setQuery(e.target.value);
              setOpen(true);
            }}
            placeholder="Search 200+ AI tools... (Press '/' to focus)"
            aria-label="Search AI tools"
            className="w-full bg-transparent text-sm sm:text-base text-[#111318] placeholder-[#8b92a1] outline-none font-normal"
          />

          <button
            type="submit"
            className="btn-glossy-primary text-xs sm:text-sm py-2.5 px-5 sm:px-6 shrink-0 font-semibold"
          >
            <span>Search</span>
            <ArrowRight size={14} className="stroke-[2.2]" />
          </button>
        </div>

        {/* Instant Live Search Results Dropdown */}
        {open && query.trim().length > 0 && (
          <div className="absolute left-0 right-0 top-full mt-2.5 rounded-2xl bg-white border border-black/[0.08] shadow-[0_20px_50px_rgba(17,19,24,0.14)] overflow-hidden text-left animate-fade-down z-40">
            {suggestions.length > 0 ? (
              <div className="divide-y divide-black/[0.05]">
                {suggestions.map((tool) => (
                  <Link
                    key={tool.slug}
                    href={`/tools/${tool.slug}`}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between gap-3 px-4 py-3 hover:bg-[#f8f5ee] transition-colors group/item"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <BrandMark tool={tool} />
                      <div className="min-w-0">
                        <div className="text-sm font-bold text-[#111318] group-hover/item:text-[#2563eb] truncate transition-colors">
                          {tool.name}
                        </div>
                        <div className="text-[11px] text-[#6b7280] truncate">
                          {tool.category} • {tool.description}
                        </div>
                      </div>
                    </div>
                    <ArrowUpRight size={15} className="text-[#9ca3af] group-hover/item:text-[#2563eb] shrink-0 transition-colors" />
                  </Link>
                ))}
                <button
                  type="submit"
                  className="w-full px-4 py-2.5 text-xs font-semibold text-[#2563eb] bg-[#f8f7f3] hover:bg-blue-50/70 transition-colors flex items-center justify-center gap-1.5"
                >
                  <span>View all results for &ldquo;{query.trim()}&rdquo;</span>
                  <ArrowRight size={13} />
                </button>
              </div>
            ) : (
              <div className="px-4 py-5 text-center text-xs text-[#6b7280]">
                No instant match for &ldquo;{query.trim()}&rdquo;. Press Enter to search full directory.
              </div>
            )}
          </div>
        )}
      </form>

      {/* Trending Tags + Surprise Me */}
      <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-xs">
        <span className="flex items-center gap-1.5 text-[#6b7280] font-mono text-[11px] font-semibold tracking-wider">
          <Flame size={13} className="text-[#f97316]" />
          <span>TRENDING:</span>
        </span>
        {popularTags.map((tag) => (
          <button
            key={tag.label}
            type="button"
            onClick={() => handleTagClick(tag.query)}
            className="glossy-chip py-1 px-3.5 text-[11px]"
          >
            {tag.label}
          </button>
        ))}
        <button
          type="button"
          onClick={handleSurpriseMe}
          className="glossy-chip py-1 px-3.5 text-[11px] inline-flex items-center gap-1.5 text-[#2563eb] border-blue-200 bg-blue-50/70 hover:bg-blue-100/70"
        >
          <Shuffle size={11} />
          <span>Surprise Me</span>
        </button>
      </div>

      <div className="hero-note mt-4 flex items-center justify-center gap-2 text-xs text-[#6b7280]">
        <Sparkles size={13} className="text-[#2563eb]" />
        <span>Handcrafted directory. <strong className="text-[#111318]">Zero bloat, only high-utility tools.</strong></span>
      </div>
    </div>
  );
}
