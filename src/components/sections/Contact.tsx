'use client';

import { useState, type FormEvent } from 'react';
import {
  Check,
  Copy,
  Github,
  Globe,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { CANDIDATE } from '@/data/portfolio';
import SectionHeading from '@/components/ui/SectionHeading';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CANDIDATE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const mailtoSubject = encodeURIComponent(
      formData.subject || `Portfolio Inquiry from ${formData.name || 'Visitor'}`
    );
    const mailtoBody = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    );
    window.location.href = `mailto:${CANDIDATE.email}?subject=${mailtoSubject}&body=${mailtoBody}`;
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section id="contact" className="relative scroll-mt-20 overflow-hidden pb-16 pt-14 lg:pt-16">
      <div className="site-container">
        <SectionHeading
          eyebrow="06 // DIRECT COMMUNICATION"
          titleLead="LET'S BUILD"
          titleAccent="SOMETHING GREAT."
          subtitle="OPEN TO FULL-STACK, BACKEND & SOFTWARE ENGINEERING OPPORTUNITIES"
        />

        <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="cine-glass-light flex flex-col justify-between rounded-3xl p-5 backdrop-blur-sm sm:p-8 lg:col-span-5">
            <div>
              <div className="mb-6 flex items-center justify-between border-b border-white/15 pb-4 font-mono text-xs text-zinc-300">
                <span>COMMS // DIRECT ACCESS</span>
                <span className="flex items-center gap-1.5 text-[#e0002a]">
                  <span className="h-2 w-2 rounded-full bg-[#e0002a] animate-pulse" />
                  ONLINE
                </span>
              </div>

              <h3 className="font-syne text-xl font-bold text-[#f5f5f5]">
                Ready for impact from day one.
              </h3>
              <p className="mt-3 text-xs leading-relaxed text-zinc-300 sm:text-sm">
                Reach out for Junior Software Developer, Full Stack Developer, or Backend
                engineering roles and collaborative projects.
              </p>

              <div className="mt-6 rounded-2xl border border-white/15 bg-[#030303]/65 p-4">
                <div className="font-mono text-[10px] uppercase tracking-widest text-zinc-400">
                  EMAIL
                </div>
                <div className="mt-1.5 flex items-center justify-between gap-2">
                  <a
                    href={`mailto:${CANDIDATE.email}`}
                    className="min-w-0 break-words font-mono text-[11px] text-[#f5f5f5] hover:text-[#e0002a] sm:text-[13px]"
                  >
                    {CANDIDATE.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    data-magnetic
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[#c40024]/55 bg-[#c40024]/18 px-2.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#f5f5f5] transition-all hover:bg-[#c40024]/35"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#e0002a]" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-[#e0002a]" />
                        Copy
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                <a
                  href={`tel:${CANDIDATE.phone.replace(/\s+/g, '')}`}
                  data-magnetic
                  className="flex items-center gap-3 rounded-2xl border border-white/15 bg-[#030303]/55 p-4 transition-colors hover:border-[#c40024]/65"
                >
                  <Phone className="h-4 w-4 text-[#e0002a]" />
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-widest text-zinc-400">
                      PHONE
                    </div>
                    <div className="font-mono text-xs text-[#f5f5f5]">{CANDIDATE.phone}</div>
                  </div>
                </a>

                <div className="flex items-center gap-3 rounded-2xl border border-white/15 bg-[#030303]/55 p-4">
                  <MapPin className="h-4 w-4 text-[#e0002a]" />
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-widest text-zinc-400">
                      LOCATION
                    </div>
                    <div className="font-mono text-xs text-[#f5f5f5]">
                      {CANDIDATE.contactLocation}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 border-t border-white/15 pt-6">
              <div className="mb-3 font-mono text-[10px] uppercase tracking-widest text-zinc-400">
                EXTERNAL PROFILES
              </div>
              <div className="flex flex-wrap gap-2.5">
                <a
                  href={CANDIDATE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-magnetic
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#030303]/65 px-4 py-2.5 font-mono text-xs font-semibold text-[#f5f5f5] transition-all hover:-translate-y-0.5 hover:border-[#c40024] hover:bg-[#c40024]/20"
                >
                  <Github className="h-4 w-4 text-[#e0002a]" />
                  GitHub
                </a>
                <a
                  href={CANDIDATE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-magnetic
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#030303]/65 px-4 py-2.5 font-mono text-xs font-semibold text-[#f5f5f5] transition-all hover:-translate-y-0.5 hover:border-[#c40024] hover:bg-[#c40024]/20"
                >
                  <Linkedin className="h-4 w-4 text-[#e0002a]" />
                  LinkedIn
                </a>
                <a
                  href={CANDIDATE.previousPortfolio}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-magnetic
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#030303]/65 px-4 py-2.5 font-mono text-xs font-semibold text-[#f5f5f5] transition-all hover:-translate-y-0.5 hover:border-[#c40024] hover:bg-[#c40024]/20"
                >
                  <Globe className="h-4 w-4 text-[#e0002a]" />
                  Portfolio Archive
                </a>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="cine-glass-light relative rounded-3xl p-5 backdrop-blur-sm sm:p-8 lg:col-span-7"
          >
            <div className="mb-6 flex items-center justify-between border-b border-white/15 pb-4 font-mono text-xs text-zinc-300">
              <span className="flex items-center gap-2 text-[#f5f5f5]">
                <Mail className="h-4 w-4 text-[#e0002a]" />
                DISPATCH MESSAGE
              </span>
              <span className="text-[#e0002a]">DIRECT // MAILTO</span>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-2 block font-mono text-[11px] uppercase tracking-widest text-[#f5f5f5]"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Alex Mercer"
                  className="w-full rounded-xl border border-white/15 bg-[#030303]/65 px-4 py-3 text-sm text-[#f5f5f5] placeholder:text-zinc-500 focus:border-[#c40024] focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-2 block font-mono text-[11px] uppercase tracking-widest text-[#f5f5f5]"
                >
                  Your Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="alex@company.com"
                  className="w-full rounded-xl border border-white/15 bg-[#030303]/65 px-4 py-3 text-sm text-[#f5f5f5] placeholder:text-zinc-500 focus:border-[#c40024] focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-subject"
                className="mb-2 block font-mono text-[11px] uppercase tracking-widest text-[#f5f5f5]"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                required
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                placeholder="Full Stack / Junior Software Developer Role"
                className="w-full rounded-xl border border-white/15 bg-[#030303]/65 px-4 py-3 text-sm text-[#f5f5f5] placeholder:text-zinc-500 focus:border-[#c40024] focus:outline-none"
              />
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-message"
                className="mb-2 block font-mono text-[11px] uppercase tracking-widest text-[#f5f5f5]"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={5}
                required
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Tell me about your team, engineering stack, or project timeline..."
                className="w-full resize-none rounded-xl border border-white/15 bg-[#030303]/65 px-4 py-3 text-sm text-[#f5f5f5] placeholder:text-zinc-500 focus:border-[#c40024] focus:outline-none"
              />
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <button
                type="submit"
                data-magnetic
                className="inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-[#c40024] to-[#e0002a] px-7 py-3.5 font-mono text-xs font-extrabold uppercase tracking-[0.2em] text-[#f5f5f5] shadow-[0_0_26px_rgba(196,0,36,0.5)] transition-all hover:-translate-y-0.5 hover:shadow-[0_0_36px_rgba(224,0,42,0.7)]"
              >
                <Send className="h-4 w-4" />
                TRANSMIT MESSAGE
              </button>

              {submitted && (
                <span className="font-mono text-xs text-[#e0002a]">
                  ✓ Opening mail client with formatted payload...
                </span>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
