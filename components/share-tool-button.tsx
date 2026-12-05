"use client";

import { useState } from "react";
import { Share2, Check } from "lucide-react";

export function ShareToolButton({ name }: { name: string }) {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title: `${name} — AIFindr`, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      try {
        await navigator.clipboard.writeText(url);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch {
        // ignore
      }
    }
  };

  return (
    <button
      type="button"
      onClick={handleShare}
      className="btn-glossy-secondary text-xs sm:text-sm py-3.5 px-5"
      aria-label={`Share ${name}`}
    >
      {copied ? (
        <>
          <Check size={15} className="text-emerald-600 stroke-[2.5]" />
          <span className="text-emerald-700">Copied!</span>
        </>
      ) : (
        <>
          <Share2 size={15} className="stroke-[2.2]" />
          <span>Share</span>
        </>
      )}
    </button>
  );
}
