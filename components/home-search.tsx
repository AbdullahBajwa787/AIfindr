"use client";

import { useRouter } from "next/navigation";
import { Search, Sparkles, Flame, ArrowRight } from "lucide-react";
import { FormEvent, useState, useEffect, useRef } from "react";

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
  const inputRef = useRef<HTMLInputElement>(null);

  // Focus search input on '/' shortcut
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "/" && document.activeElement !== inputRef.current && document.activeElement?.tagName !== "INPUT") {
        e.preventDefault();
        inputRef.current?.focus();
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  function search(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/tools?q=${encodeURIComponent(query.trim())}`);
    } else {
      router.push("/tools");
    }
  }

  function handleTagClick(tagQuery: string) {
    router.push(`/tools?q=${encodeURIComponent(tagQuery)}`);
  }

  return (
    <div className="w-full max-w-2xl mx-auto mt-8">
      {/* Crisp Pill Search Bar */}
      <form onSubmit={search} className="relative group">
        <div className="glossy-search flex items-center gap-3 pl-5 pr-2 py-2">
          <Search size={18} className="text-[#2563eb] shrink-0 stroke-[2.2]" />

          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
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
      </form>

      {/* Trending Tags */}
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
      </div>

      <div className="hero-note mt-4 flex items-center justify-center gap-2 text-xs text-[#6b7280]">
        <Sparkles size={13} className="text-[#2563eb]" />
        <span>Handcrafted directory. <strong className="text-[#111318]">Zero bloat, only high-utility tools.</strong></span>
      </div>
    </div>
  );
}
