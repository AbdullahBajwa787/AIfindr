"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, Sparkles, X, PlusCircle, Compass, Layers, Info, LifeBuoy } from "lucide-react";
import { useState } from "react";
import { Logo } from "@/components/logo";
import { ScrollSmoothness } from "@/components/scroll-smoothness";

const links = [
  { href: "/tools", label: "Explore Tools", icon: Compass },
  { href: "/categories", label: "Categories", icon: Layers },
  { href: "/about", label: "About", icon: Info },
  { href: "/support", label: "Support", icon: LifeBuoy },
];

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="site-wrapper flex min-h-screen flex-col bg-[#f8f5ee] text-[#111318]">
      <ScrollSmoothness />
      {/* Warm Announcement Bar */}
      <aside className="announcement flex items-center justify-center gap-2 px-4 py-2 text-xs font-medium select-none text-center flex-wrap">
        <Sparkles size={13} className="text-[#2563eb] shrink-0" />
        <span className="text-[#374151]">
          Discover <strong className="font-bold text-[#111318]">200+</strong> High-Performance AI Tools — Handcrafted for curious builders.
        </span>
        <Link
          href="/tools"
          className="announcement-link font-semibold text-[#2563eb] hover:underline underline-offset-4 ml-0.5 transition-colors"
        >
          Explore now ↗
        </Link>
      </aside>

      {/* Frosted Cream Sticky Header */}
      <header className="site-header sticky top-0 z-40 w-full">
        <div className="header-inner mx-auto flex h-full max-w-[1200px] items-center justify-between px-5 md:px-8">
          {/* Brand Logo */}
          <Link href="/" className="brand-link group flex items-center" aria-label="AIFindr Homepage">
            <Logo size="sm" />
          </Link>

          {/* Desktop Nav Pill Container (matching screenshot) */}
          <nav
            className="desktop-nav hidden md:flex items-center gap-1 p-1 rounded-full bg-white/90 border border-black/[0.07] shadow-[0_2px_10px_rgba(17,19,24,0.04)] backdrop-blur-md"
            aria-label="Main navigation"
          >
            {links.map((link) => {
              const isActive = pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`nav-link px-4 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isActive
                      ? "bg-[#111318] text-white shadow-sm"
                      : "text-[#525866] hover:text-[#111318] hover:bg-black/[0.04]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Header Action & Mobile Toggle */}
          <div className="flex items-center gap-3">
            <Link
              href="/submit"
              className="btn-glossy-primary hidden sm:inline-flex text-xs py-2 px-4 font-semibold"
            >
              <PlusCircle size={14} className="stroke-[2.2]" />
              <span>Submit Tool</span>
              <ArrowUpRight size={13} className="stroke-[2.2]" />
            </Link>

            <button
              className="menu-button md:hidden flex items-center justify-center p-2 rounded-xl text-[#525866] hover:text-[#111318] hover:bg-black/[0.05] border border-black/[0.08] bg-white transition-colors"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X size={20} className="text-[#111318]" /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {menuOpen && (
          <nav
            className="mobile-nav md:hidden border-b border-black/[0.08] bg-[#f8f5ee]/98 backdrop-blur-2xl px-6 py-6 animate-fade-down"
            aria-label="Mobile navigation"
          >
            <div className="flex flex-col gap-2.5">
              {links.map((link) => {
                const Icon = link.icon;
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className={`flex items-center gap-3 p-3 rounded-2xl text-sm font-semibold transition-all ${
                      isActive
                        ? "bg-[#111318] text-white shadow-sm"
                        : "text-[#525866] hover:text-[#111318] hover:bg-white"
                    }`}
                  >
                    <Icon size={17} className={isActive ? "text-white" : "text-[#6b7280]"} />
                    {link.label}
                  </Link>
                );
              })}
              <div className="pt-3 border-t border-black/[0.08]">
                <Link
                  href="/submit"
                  onClick={() => setMenuOpen(false)}
                  className="btn-glossy-primary w-full py-3 text-xs"
                >
                  <PlusCircle size={15} />
                  <span>Submit a Tool</span>
                  <ArrowUpRight size={14} />
                </Link>
              </div>
            </div>
          </nav>
        )}
      </header>

      {/* Main Content Area */}
      <main className="flex-1">{children}</main>

      {/* Clean Light Footer */}
      <footer className="site-footer mt-24 border-t border-black/[0.07] bg-[#f3efe6] py-16 text-[#525866]">
        <div className="mx-auto max-w-[1200px] px-5 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-black/[0.07]">
            {/* Col 1: Brand Info */}
            <div className="md:col-span-2 space-y-4">
              <Link href="/" className="inline-block" aria-label="AIFindr Homepage">
                <Logo size="md" />
              </Link>
              <p className="max-w-md text-xs leading-relaxed text-[#525866]">
                AIFindr is your curated launchpad for discovering high-leverage artificial intelligence tools. Hand-picked for creators, engineers, writers, and entrepreneurs to spend less time hunting and more time building.
              </p>
              <div className="flex items-center gap-2 text-xs text-[#2563eb] font-semibold">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#2563eb] opacity-60"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#2563eb]"></span>
                </span>
                <span>Continuously updated with verified AI software</span>
              </div>
            </div>

            {/* Col 2: Navigation Links */}
            <div>
              <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#111318] mb-4">Quick Links</h4>
              <ul className="space-y-2.5 text-xs font-medium">
                <li><Link href="/tools" className="hover:text-[#2563eb] transition-colors">All AI Tools</Link></li>
                <li><Link href="/categories" className="hover:text-[#2563eb] transition-colors">Browse Categories</Link></li>
                <li><Link href="/about" className="hover:text-[#2563eb] transition-colors">Our Philosophy</Link></li>
                <li><Link href="/submit" className="hover:text-[#2563eb] transition-colors">Submit Your AI App</Link></li>
                <li><Link href="/support" className="hover:text-[#2563eb] transition-colors">Content & Creator Support</Link></li>
              </ul>
            </div>

            {/* Col 3: Popular Categories */}
            <div>
              <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#111318] mb-4">Connect & Support</h4>
              <ul className="space-y-2.5 text-xs font-medium">
                <li>
                  <a href="mailto:aifindrsupport@gmail.com" className="hover:text-[#2563eb] transition-colors">
                    aifindrsupport@gmail.com
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.linkedin.com/in/abdullah-bajwa-dev/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[#2563eb] transition-colors"
                  >
                    <span>Owner LinkedIn</span>
                    <ArrowUpRight size={12} />
                  </a>
                </li>
                <li><Link href="/tools?q=Writing" className="hover:text-[#2563eb] transition-colors">AI Writing & Copy</Link></li>
                <li><Link href="/tools?q=Coding" className="hover:text-[#2563eb] transition-colors">Developer & Code</Link></li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#6b7280]">
            <p>© 2026 AIFindr. Crafted with care for the curious mind.</p>
            <div className="flex items-center gap-6 font-semibold">
              <span className="flex items-center gap-1.5 text-[#111318]">
                <Sparkles size={13} className="text-[#2563eb]" /> Curated AI Discovery
              </span>
              <a
                href="#top"
                className="hover:text-[#2563eb] transition-colors"
                onClick={(e) => {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
              >
                Back to top ↑
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
