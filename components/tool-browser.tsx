"use client";

import { useMemo, useState, useEffect, useRef } from "react";
import { Search, SlidersHorizontal, X, Bookmark, Sparkles, ArrowUpDown, ChevronLeft, ChevronRight } from "lucide-react";
import { categories } from "@/lib/tools";
import { useTools } from "@/lib/tools-store";
import { ToolCard } from "@/components/tool-card";

export function ToolBrowser({
  initialCategory = "All tools",
  initialQuery = "",
}: {
  initialCategory?: string;
  initialQuery?: string;
}) {
  const { tools: allTools } = useTools();
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState(initialCategory);
  const [price, setPrice] = useState("Any price");
  const [sortBy, setSortBy] = useState("default");
  const [showSavedOnly, setShowSavedOnly] = useState(false);
  const [savedToolSlugs, setSavedToolSlugs] = useState<string[]>([]);
  const sliderRef = useRef<HTMLDivElement>(null);
  const [canSlideLeft, setCanSlideLeft] = useState(false);
  const [canSlideRight, setCanSlideRight] = useState(true);

  const updateSliderArrows = () => {
    const el = sliderRef.current;
    if (!el) return;
    setCanSlideLeft(el.scrollLeft > 8);
    setCanSlideRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);
  };

  useEffect(() => {
    updateSliderArrows();
    window.addEventListener("resize", updateSliderArrows);
    return () => window.removeEventListener("resize", updateSliderArrows);
  }, []);

  const slideCategories = (dir: "left" | "right") => {
    const el = sliderRef.current;
    if (!el) return;
    el.scrollBy({
      left: dir === "left" ? -280 : 280,
      behavior: "smooth",
    });
  };

  // Listen to saved tools changes
  useEffect(() => {
    function loadSaved() {
      try {
        const saved = JSON.parse(localStorage.getItem("aifindr_saved_tools") || "[]");
        setSavedToolSlugs(saved);
      } catch {
        setSavedToolSlugs([]);
      }
    }
    loadSaved();
    window.addEventListener("aifindr_saved_changed", loadSaved);
    return () => window.removeEventListener("aifindr_saved_changed", loadSaved);
  }, []);

  const filtered = useMemo(() => {
    let result = allTools.filter((tool) => {
      const q = query.toLowerCase().trim();
      const matchesQuery =
        !q ||
        `${tool.name} ${tool.category} ${tool.description} ${(tool.tags || []).join(" ")}`
          .toLowerCase()
          .includes(q);

      const matchesCategory = category === "All tools" || tool.category === category;
      const matchesPrice = price === "Any price" || tool.price === price;
      const matchesSaved = !showSavedOnly || savedToolSlugs.includes(tool.slug);

      return matchesQuery && matchesCategory && matchesPrice && matchesSaved;
    });

    if (sortBy === "name") {
      result = [...result].sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === "price-free") {
      result = [...result].sort((a, b) => (a.price === "Free" ? -1 : 1));
    }

    return result;
  }, [query, category, price, showSavedOnly, savedToolSlugs, sortBy]);

  return (
    <div className="w-full">
      {/* Search Bar + Filters Controls */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-3 mb-6">
        {/* Search input */}
        <div className="md:col-span-6 glossy-search flex items-center px-4 py-3">
          <Search size={18} className="text-[#2563eb] shrink-0 mr-3 stroke-[2.2]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search AI tools by name, features, tags..."
            aria-label="Search tools"
            className="w-full bg-transparent text-sm text-[#111318] placeholder-[#8b92a1] outline-none font-medium"
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              className="text-[#6b7280] hover:text-[#111318] p-1 transition-colors"
              aria-label="Clear search"
            >
              <X size={16} />
            </button>
          )}
        </div>

        {/* Price Filter */}
        <div className="md:col-span-3 glossy-card flex items-center px-4 py-3 rounded-full">
          <SlidersHorizontal size={16} className="text-[#2563eb] shrink-0 mr-2.5" />
          <select
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            aria-label="Filter by price"
            className="w-full bg-transparent text-xs text-[#111318] outline-none cursor-pointer font-semibold"
          >
            <option value="Any price" className="bg-white text-[#111318]">All Pricing</option>
            <option value="Free" className="bg-white text-[#111318]">Free / Freemium</option>
            <option value="Paid" className="bg-white text-[#111318]">Paid Plans</option>
            <option value="Check pricing" className="bg-white text-[#111318]">Check Pricing</option>
          </select>
        </div>

        {/* Sort Dropdown */}
        <div className="md:col-span-3 glossy-card flex items-center px-4 py-3 rounded-full">
          <ArrowUpDown size={16} className="text-[#2563eb] shrink-0 mr-2.5" />
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            aria-label="Sort tools"
            className="w-full bg-transparent text-xs text-[#111318] outline-none cursor-pointer font-semibold"
          >
            <option value="default" className="bg-white text-[#111318]">Featured First</option>
            <option value="name" className="bg-white text-[#111318]">Name (A-Z)</option>
            <option value="price-free" className="bg-white text-[#111318]">Free Tools First</option>
          </select>
        </div>
      </div>

      {/* Horizontal Category Slider Bar + Saved Toggle */}
      <div className="relative flex items-center gap-2 mb-6">
        <button
          type="button"
          onClick={() => slideCategories("left")}
          disabled={!canSlideLeft}
          aria-label="Scroll categories left"
          className="h-9 w-9 shrink-0 rounded-full border border-black/[0.08] bg-white flex items-center justify-center text-[#111318] shadow-sm transition-all duration-200 hover:border-[#2563eb]/40 hover:text-[#2563eb] disabled:opacity-30 disabled:cursor-not-allowed"
        >
          <ChevronLeft size={16} />
        </button>

        <div
          ref={sliderRef}
          onScroll={updateSliderArrows}
          className="flex items-center gap-2 overflow-x-auto scroll-smooth py-1 scrollbar-none flex-1"
        >
          {/* Saved Tools Toggle */}
          <button
            type="button"
            onClick={() => setShowSavedOnly(!showSavedOnly)}
            className={`glossy-chip shrink-0 flex items-center gap-1.5 ${
              showSavedOnly ? "glossy-chip-active" : ""
            }`}
          >
            <Bookmark size={13} className={showSavedOnly ? "fill-white" : "fill-none"} />
            <span>Saved ({savedToolSlugs.length})</span>
          </button>

          <div className="h-5 w-[1px] bg-black/10 mx-1 shrink-0" />

          {/* Categories */}
          {categories.map((item) => {
            const isActive = category === item;
            return (
              <button
                key={item}
                type="button"
                onClick={(e) => {
                  setCategory(item);
                  e.currentTarget.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
                }}
                className={`glossy-chip shrink-0 ${isActive ? "glossy-chip-active" : ""}`}
              >
                {item}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => slideCategories("right")}
          disabled={!canSlideRight}
          aria-label="Scroll categories right"
          className="h-9 w-9 shrink-0 rounded-full border border-black/[0.08] bg-white flex items-center justify-center text-[#111318] shadow-sm transition-all duration-200 hover:border-[#2563eb]/40 hover:text-[#2563eb] disabled:opacity-30 disabled:cursor-not-allowed"
        >
          <ChevronRight size={16} />
        </button>
      </div>

      {/* Results Header Status */}
      <div className="flex items-center justify-between text-xs text-[#525866] mb-6 px-1">
        <div className="flex items-center gap-2">
          <span className="font-mono text-[#2563eb] font-bold text-sm">{filtered.length}</span>
          <span className="font-medium">{filtered.length === 1 ? "tool matching" : "tools matching"}</span>
          {(query || category !== "All tools" || price !== "Any price" || showSavedOnly) && (
            <button
              onClick={() => {
                setQuery("");
                setCategory("All tools");
                setPrice("Any price");
                setShowSavedOnly(false);
              }}
              className="text-[#2563eb] underline ml-2 font-semibold hover:opacity-80"
            >
              Reset filters
            </button>
          )}
        </div>
        <div className="flex items-center gap-1.5 text-[11px] text-[#6b7280]">
          <Sparkles size={12} className="text-[#2563eb]" />
          <span>Curated with craft</span>
        </div>
      </div>

      {/* Grid of Tool Cards */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
          {filtered.map((tool, i) => (
            <ToolCard key={tool.slug} tool={tool} index={i} />
          ))}
        </div>
      ) : (
        <div className="glossy-card text-center p-14 sm:p-20">
          <div className="inline-flex p-4 rounded-3xl bg-blue-50 text-[#2563eb] mb-5">
            <Sparkles size={36} />
          </div>
          <h3 className="text-xl font-extrabold text-[#111318] mb-2">No tools matched your criteria</h3>
          <p className="text-xs sm:text-sm text-[#525866] max-w-sm mx-auto mb-6">
            Try adjusting your search terms, changing the category, or clearing your active filters.
          </p>
          <button
            onClick={() => {
              setQuery("");
              setCategory("All tools");
              setPrice("Any price");
              setShowSavedOnly(false);
            }}
            className="btn-glossy-primary"
          >
            Clear All Filters
          </button>
        </div>
      )}
    </div>
  );
}
