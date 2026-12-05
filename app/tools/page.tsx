import { ToolBrowser } from "@/components/tool-browser";
import { Sparkles } from "lucide-react";

export const metadata = {
  title: "Explore AI Tools — AIFindr",
  description: "Browse 200+ hand-picked AI tools by category, pricing, and features.",
};

export default async function ToolsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; category?: string }>;
}) {
  const params = await searchParams;
  const category = params.category || "All tools";

  return (
    <section className="mx-auto max-w-[1200px] px-5 md:px-8 py-12 animate-fade-up">
      {/* Page Heading */}
      <div className="mb-10 text-center">
        <div className="inline-flex items-center justify-center gap-1.5 text-xs font-mono uppercase tracking-widest text-[#2563eb] font-bold mb-2">
          <Sparkles size={13} />
          <span>COMPLETE AI CATALOGUE</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-[#111318] tracking-tight">
          Find your kind of AI.
        </h1>
        <p className="mt-2.5 text-xs sm:text-sm text-[#525866] max-w-xl mx-auto">
          Filter through top-tier AI software. Use pricing filters to uncover free tools or discover professional creative suites.
        </p>
      </div>

      {/* Directory Browser Component */}
      <ToolBrowser initialCategory={category} initialQuery={params.q || ""} />
    </section>
  );
}
