import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { ArrowRight } from 'lucide-react';
import Reveal from '@/components/Reveal';
import VoicePulse from '@/components/VoicePulse';

export default function ContactPage() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', company: '', message: '' });

  const onSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  const field = 'rounded-xl border border-white/10 bg-[#0C1118] px-4 py-3 text-sm text-[#F5F7FA] placeholder:text-[#66717D]';

  return (
    <>
      <Helmet>
        <title>Build My AI Agent — Contact VelocityXAI</title>
        <meta name="description" content="Tell VelocityXAI about your business and call workflows, and we will design a custom AI voice agent for your phone line." />
      </Helmet>
      <main className="mx-auto grid max-w-[72rem] gap-14 px-5 pb-24 pt-32 lg:grid-cols-2 lg:px-10">
        <Reveal>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#22D3EE]">Get started</p>
          <h1 className="font-display text-[40px] leading-[1.02] sm:text-[54px]">Build my AI agent.</h1>
          <p className="mt-5 max-w-md leading-relaxed text-[#9AA6B2]">
            Tell us about your business and the calls you handle. We will scope the workflows, integrations and
            call volume, then design a custom voice agent for your phone line.
          </p>
          <div className="mt-10 rounded-3xl surface p-6">
            <VoicePulse state="listening" bars={28} height={64} />
            <p className="mt-4 text-center text-xs text-[#66717D]">Velocity Voice Pulse · Listening</p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <form onSubmit={onSubmit} className="grid gap-4 rounded-3xl surface p-7">
            <div className="grid gap-2">
              <label htmlFor="c-name" className="text-sm text-[#9AA6B2]">Name</label>
              <input id="c-name" required className={field} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your name" />
            </div>
            <div className="grid gap-2">
              <label htmlFor="c-email" className="text-sm text-[#9AA6B2]">Work email</label>
              <input id="c-email" type="email" required className={field} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@company.com" />
            </div>
            <div className="grid gap-2">
              <label htmlFor="c-company" className="text-sm text-[#9AA6B2]">Company</label>
              <input id="c-company" className={field} value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} placeholder="Company name" />
            </div>
            <div className="grid gap-2">
              <label htmlFor="c-msg" className="text-sm text-[#9AA6B2]">What should your agent handle?</label>
              <textarea id="c-msg" rows={4} className={field} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Inbound calls, booking, lead qualification…" />
            </div>
            <button type="submit" className="mt-2 inline-flex items-center justify-center gap-2 rounded-full grad-primary px-6 py-3.5 text-sm font-semibold text-[#07121F] transition-transform hover:-translate-y-0.5 active:scale-[0.98]">
              Get Your Custom Quote <ArrowRight className="h-4 w-4" />
            </button>
            <p className="text-xs leading-relaxed text-[#66717D]" role="status">
              {sent
                ? 'Thanks — your details are captured in this interface. Message delivery connects when the backend is enabled.'
                : 'This form is not yet connected to a backend, so submissions are not stored or emailed.'}
            </p>
          </form>
        </Reveal>
      </main>
    </>
  );
}
