"use client";

import { FormEvent, useState } from "react";
import { ArrowUpRight, Check, Send } from "lucide-react";

export function SubmitForm() {
  const [sent, setSent] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    url: "",
    category: "",
    price: "Free",
    description: "",
  });

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <div className="glossy-card mx-auto max-w-2xl p-6 sm:p-12 relative overflow-hidden">
      <div className="relative z-10">
        <h2 className="text-2xl sm:text-3xl font-black text-[#111318] tracking-tight">
          Submit an AI Tool
        </h2>
        <p className="mt-1.5 text-xs sm:text-sm text-[#525866] leading-relaxed mb-8">
          Tell us about the tool. We manually review every submission to verify utility, polish, and trustworthiness before featuring it.
        </p>

        {sent ? (
          <div className="rounded-2xl border border-blue-200 bg-blue-50/70 p-8 text-center space-y-4 animate-fade-up">
            <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[#111318] text-white font-black shadow-md">
              <Check size={28} className="stroke-[3]" />
            </div>
            <h3 className="text-xl font-black text-[#111318]">Submission Received!</h3>
            <p className="text-xs sm:text-sm text-[#525866] max-w-md mx-auto leading-relaxed">
              Thank you for contributing to AIFindr! Our curation team will test <span className="text-[#2563eb] font-bold">{formData.name || "the tool"}</span> and feature it if it meets our standards.
            </p>
            <button
              type="button"
              onClick={() => {
                setSent(false);
                setFormData({ name: "", url: "", category: "", price: "Free", description: "" });
              }}
              className="mt-4 btn-glossy-primary text-xs py-2.5 px-5"
            >
              <span>Submit Another Tool</span>
              <ArrowUpRight size={14} />
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="tool-name" className="text-xs font-bold text-[#111318]">
                  Tool Name <span className="text-[#2563eb]">*</span>
                </label>
                <input
                  id="tool-name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Cursor, Suno, Midjourney"
                  className="w-full rounded-xl border border-black/[0.1] bg-[#f8f7f3] px-4 py-3 text-xs text-[#111318] placeholder-[#8b92a1] outline-none focus:border-[#2563eb] focus:bg-white focus:ring-2 focus:ring-blue-500/10 transition-all font-medium"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="tool-url" className="text-xs font-bold text-[#111318]">
                  Website URL <span className="text-[#2563eb]">*</span>
                </label>
                <input
                  id="tool-url"
                  type="url"
                  required
                  value={formData.url}
                  onChange={(e) => setFormData({ ...formData, url: e.target.value })}
                  placeholder="https://example.com"
                  className="w-full rounded-xl border border-black/[0.1] bg-[#f8f7f3] px-4 py-3 text-xs text-[#111318] placeholder-[#8b92a1] outline-none focus:border-[#2563eb] focus:bg-white focus:ring-2 focus:ring-blue-500/10 transition-all font-medium"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="tool-category" className="text-xs font-bold text-[#111318]">
                  Primary Category <span className="text-[#2563eb]">*</span>
                </label>
                <select
                  id="tool-category"
                  required
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full rounded-xl border border-black/[0.1] bg-[#f8f7f3] px-4 py-3 text-xs text-[#111318] outline-none focus:border-[#2563eb] focus:bg-white transition-all cursor-pointer font-medium"
                >
                  <option value="" disabled>Select category</option>
                  {[
                    "AI assistants",
                    "Writing",
                    "Image generation",
                    "Research",
                    "Productivity",
                    "Audio",
                    "Coding",
                    "Video",
                    "Design",
                    "Education",
                    "Automation",
                    "Marketing",
                  ].map((c) => (
                    <option key={c} value={c} className="bg-white">
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="tool-price" className="text-xs font-bold text-[#111318]">
                  Pricing Model
                </label>
                <select
                  id="tool-price"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  className="w-full rounded-xl border border-black/[0.1] bg-[#f8f7f3] px-4 py-3 text-xs text-[#111318] outline-none focus:border-[#2563eb] focus:bg-white transition-all cursor-pointer font-medium"
                >
                  <option value="Free" className="bg-white">Free / Freemium Available</option>
                  <option value="Paid" className="bg-white">Paid Only</option>
                  <option value="Check pricing" className="bg-white">Custom / Contact</option>
                </select>
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="tool-description" className="text-xs font-bold text-[#111318]">
                What makes this tool special? <span className="text-[#2563eb]">*</span>
              </label>
              <textarea
                id="tool-description"
                required
                rows={4}
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Give a brief summary of what this tool achieves, who it's for, and why it stands out..."
                className="w-full rounded-xl border border-black/[0.1] bg-[#f8f7f3] px-4 py-3 text-xs text-[#111318] placeholder-[#8b92a1] outline-none focus:border-[#2563eb] focus:bg-white focus:ring-2 focus:ring-blue-500/10 transition-all resize-y font-medium"
              />
            </div>

            <button
              type="submit"
              className="btn-glossy-primary w-full py-3.5 text-sm font-bold"
            >
              <Send size={16} />
              <span>Submit for Verification</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
