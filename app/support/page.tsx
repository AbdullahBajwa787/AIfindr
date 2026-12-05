"use client";

import { useState } from "react";
import {
  LifeBuoy,
  Mail,
  Send,
  Check,
  ShieldCheck,
  Sparkles,
  HelpCircle,
  ArrowRight,
  Clock,
} from "lucide-react";
import { saveTicket } from "@/lib/tools-store";

const faqs = [
  {
    q: "How can I update my tool's description or logo?",
    a: "You can submit an update request using this form or contact our editorial team directly. Verified tool creators can request instant updates to pricing, features, and branding assets.",
  },
  {
    q: "How long does it take for a submitted tool to appear?",
    a: "Our editorial team tests and reviews each submission manually. Approvals typically take between 24 to 48 hours to ensure top-notch directory quality.",
  },
  {
    q: "Is listing my tool on AIFindr free?",
    a: "Yes! Standard inclusion in our directory is 100% free. We also offer featured 'Editor's Pick' placements for exceptional products.",
  },
  {
    q: "How do I report a broken link or outdated pricing?",
    a: "Select 'Report Broken Link / Outdated Info' in the support form below, provide the tool name, and our team will verify and resolve it within hours.",
  },
];

export default function SupportPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    type: "Tool Update Request",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    saveTicket({
      name: formData.name,
      email: formData.email,
      type: formData.type,
      subject: formData.subject,
      message: formData.message,
    });
    setSubmitted(true);
  };

  return (
    <section className="mx-auto max-w-[1200px] px-5 md:px-8 py-16 animate-fade-up">
      {/* Page Header */}
      <div className="text-center max-w-2xl mx-auto mb-14">
        <div className="inline-flex items-center gap-2 rounded-full border border-black/[0.08] bg-white px-4 py-1.5 text-xs font-mono font-bold uppercase tracking-widest text-[#2563eb] shadow-sm mb-4">
          <LifeBuoy size={14} className="stroke-[2.2]" />
          <span>CONTENT & CREATOR SUPPORT</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-[#111318] tracking-tight">
          How can we help your craft?
        </h1>
        <p className="mt-3 text-sm sm:text-base text-[#525866] leading-relaxed">
          Need to correct a tool listing, update a logo, report a dead link, or discuss partnership opportunities? Reach our dedicated editorial team.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Support Channels & Info */}
        <div className="lg:col-span-5 space-y-5">
          <div className="glossy-card p-6 sm:p-7 space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-50 text-[#2563eb] border border-blue-200">
                <Mail size={20} className="stroke-[2.2]" />
              </div>
              <div>
                <h3 className="text-base font-bold text-[#111318]">Direct Email Support</h3>
                <p className="text-xs text-[#6b7280]">Available 7 days a week</p>
              </div>
            </div>
            <p className="text-xs text-[#525866] leading-relaxed">
              Prefer writing an email? Send inquiries directly to our team and we'll reply within 24 hours.
            </p>
            <a
              href="mailto:aifindrsupport@gmail.com"
              className="inline-flex items-center gap-2 text-xs font-bold font-mono text-[#2563eb] hover:underline"
            >
              <span>aifindrsupport@gmail.com</span>
              <ArrowRight size={13} />
            </a>
          </div>

          <div className="glossy-card p-6 sm:p-7 space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-50 text-[#2563eb] border border-blue-200 font-black text-sm">
                in
              </div>
              <div>
                <h3 className="text-base font-bold text-[#111318]">Owner & Founder</h3>
                <p className="text-xs text-[#6b7280]">Abdullah Bajwa — LinkedIn</p>
              </div>
            </div>
            <p className="text-xs text-[#525866] leading-relaxed">
              Want to connect directly for collaborations, sponsorships, or feedback? Reach out on LinkedIn.
            </p>
            <a
              href="https://www.linkedin.com/in/abdullah-bajwa-dev/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-bold text-[#2563eb] hover:underline"
            >
              <span>linkedin.com/in/abdullah-bajwa-dev</span>
              <ArrowRight size={13} />
            </a>
          </div>

          <div className="glossy-card p-6 sm:p-7 space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-50 text-[#2563eb] border border-blue-200">
                <Clock size={20} className="stroke-[2.2]" />
              </div>
              <div>
                <h3 className="text-base font-bold text-[#111318]">Speedy Response Guarantee</h3>
                <p className="text-xs text-[#6b7280]">Avg. turnaround: 12-24 hours</p>
              </div>
            </div>
            <p className="text-xs text-[#525866] leading-relaxed">
              Tool corrections and editorial updates are treated with high priority to maintain the highest data reliability across our platform.
            </p>
          </div>

          <div className="glossy-card p-6 sm:p-7 space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-50 text-[#2563eb] border border-blue-200">
                <ShieldCheck size={20} className="stroke-[2.2]" />
              </div>
              <div>
                <h3 className="text-base font-bold text-[#111318]">Creator Verification</h3>
                <p className="text-xs text-[#6b7280]">Claim your official profile</p>
              </div>
            </div>
            <p className="text-xs text-[#525866] leading-relaxed">
              Are you the author of an AI tool listed here? Submit a verification request to receive direct editing privileges.
            </p>
          </div>
        </div>

        {/* Support Ticket Form */}
        <div className="lg:col-span-7">
          <div className="glossy-card p-6 sm:p-10 relative">
            <div className="relative z-10">
              <div className="flex items-center gap-2 text-xs font-mono text-[#2563eb] font-bold mb-1">
                <Sparkles size={13} className="fill-[#2563eb]" />
                <span>SUPPORT TICKET SYSTEM</span>
              </div>
              <h2 className="text-2xl font-black text-[#111318] tracking-tight mb-2">
                Send a Message
              </h2>
              <p className="text-xs sm:text-sm text-[#525866] mb-7">
                Fill out the details below. Messages are logged into our internal support desk for swift resolution.
              </p>

              {submitted ? (
                <div className="rounded-2xl border border-blue-200 bg-blue-50/70 p-8 text-center space-y-4 animate-fade-up">
                  <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[#111318] text-white font-black shadow-md">
                    <Check size={28} className="stroke-[3]" />
                  </div>
                  <h3 className="text-xl font-black text-[#111318]">Ticket Submitted Successfully!</h3>
                  <p className="text-xs sm:text-sm text-[#525866] max-w-md mx-auto leading-relaxed">
                    Thank you, <span className="text-[#2563eb] font-bold">{formData.name}</span>. Your support request regarding <span className="text-[#111318] font-bold">{formData.subject}</span> has been routed to our team.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({ name: "", email: "", type: "Tool Update Request", subject: "", message: "" });
                    }}
                    className="mt-4 btn-glossy-primary text-xs py-2.5 px-5"
                  >
                    <span>Send Another Ticket</span>
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-[#111318]">
                        Your Name <span className="text-[#2563eb]">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Abdullah Khan"
                        className="w-full rounded-xl border border-black/[0.1] bg-[#f8f7f3] px-4 py-3 text-xs text-[#111318] placeholder-[#8b92a1] outline-none focus:border-[#2563eb] focus:bg-white focus:ring-2 focus:ring-blue-500/10 transition-all font-medium"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-[#111318]">
                        Email Address <span className="text-[#2563eb]">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="you@company.com"
                        className="w-full rounded-xl border border-black/[0.1] bg-[#f8f7f3] px-4 py-3 text-xs text-[#111318] placeholder-[#8b92a1] outline-none focus:border-[#2563eb] focus:bg-white focus:ring-2 focus:ring-blue-500/10 transition-all font-medium"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-[#111318]">
                        Inquiry Category <span className="text-[#2563eb]">*</span>
                      </label>
                      <select
                        value={formData.type}
                        onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                        className="w-full rounded-xl border border-black/[0.1] bg-[#f8f7f3] px-4 py-3 text-xs text-[#111318] outline-none focus:border-[#2563eb] focus:bg-white transition-all cursor-pointer font-medium"
                      >
                        <option value="Tool Update Request" className="bg-white">Tool Update / Logo Change</option>
                        <option value="Partnership" className="bg-white">Partnership / Featured Placement</option>
                        <option value="Broken Link" className="bg-white">Report Broken Link or Scam</option>
                        <option value="General Inquiry" className="bg-white">General Question / Feedback</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-[#111318]">
                        Subject / Tool Name <span className="text-[#2563eb]">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        placeholder="e.g. Update logo for Perplexity"
                        className="w-full rounded-xl border border-black/[0.1] bg-[#f8f7f3] px-4 py-3 text-xs text-[#111318] placeholder-[#8b92a1] outline-none focus:border-[#2563eb] focus:bg-white focus:ring-2 focus:ring-blue-500/10 transition-all font-medium"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-[#111318]">
                      Message & Details <span className="text-[#2563eb]">*</span>
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Please specify any requested changes, image URLs, or questions in detail..."
                      className="w-full rounded-xl border border-black/[0.1] bg-[#f8f7f3] px-4 py-3 text-xs text-[#111318] placeholder-[#8b92a1] outline-none focus:border-[#2563eb] focus:bg-white focus:ring-2 focus:ring-blue-500/10 transition-all resize-y font-medium"
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn-glossy-primary w-full py-3.5 text-sm font-bold"
                  >
                    <Send size={16} />
                    <span>Submit Ticket</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Frequently Asked Questions */}
      <div className="mt-20 pt-12 border-t border-black/[0.07]">
        <div className="text-center max-w-xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 text-xs font-mono text-[#2563eb] uppercase tracking-wider font-bold mb-1">
            <HelpCircle size={13} />
            <span>KNOWLEDGE BASE</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-[#111318] tracking-tight">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {faqs.map((faq, idx) => (
            <div key={idx} className="glossy-card p-6 space-y-2.5">
              <h3 className="text-base font-bold text-[#111318] flex items-start gap-2">
                <span className="text-[#2563eb] font-mono text-sm">0{idx + 1}.</span>
                <span>{faq.q}</span>
              </h3>
              <p className="text-xs sm:text-sm text-[#525866] leading-relaxed pl-6">
                {faq.a}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
