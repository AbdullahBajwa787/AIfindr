"use client";

import Image from "next/image";

interface LogoProps {
  size?: "sm" | "md" | "lg" | "hero";
  showText?: boolean;
  className?: string;
}

export function Logo({ size = "sm", showText = true, className = "" }: LogoProps) {
  const config = {
    sm: { box: "w-9 h-9", img: 36, text: "text-lg", radius: "rounded-[10px]" },
    md: { box: "w-11 h-11", img: 44, text: "text-xl", radius: "rounded-xl" },
    lg: { box: "w-14 h-14", img: 56, text: "text-2xl", radius: "rounded-2xl" },
    hero: { box: "w-16 h-16 sm:w-20 sm:h-20", img: 80, text: "text-4xl", radius: "rounded-[18px]" },
  }[size];

  return (
    <div className={`brand-container inline-flex items-center gap-2.5 select-none ${className}`}>
      {/* Main Squircle Logo */}
      <div
        className={`relative ${config.box} ${config.radius} overflow-hidden flex items-center justify-center transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 shadow-[0_8px_20px_rgba(17,19,24,0.16)]`}
      >
        <Image
          src="/logo.png"
          alt="AIFindr Logo"
          width={config.img}
          height={config.img}
          className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-105"
          priority
        />
      </div>

      {/* Crisp Brand Typography */}
      {showText && (
        <span className={`brand-name ${config.text} font-extrabold tracking-tight flex items-center`}>
          <span className="text-[#111318]">AI</span>
          <span className="text-[#2563eb]">Findr</span>
        </span>
      )}
    </div>
  );
}
