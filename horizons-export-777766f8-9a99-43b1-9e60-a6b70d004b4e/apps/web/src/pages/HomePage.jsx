import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight, PhoneCall, Clock, UserRound, CalendarCheck, Database, Filter, Languages,
  BarChart3, Repeat, PhoneMissed, Timer, RefreshCw, Headphones, CalendarClock, TrendingUp,
  LifeBuoy, Stethoscope, Smile, Home, Wrench, Car, UtensilsCrossed, Briefcase, ShoppingCart,
  ShieldCheck, Eye, KeyRound, ArrowLeftRight, SlidersHorizontal, ScrollText, Workflow, Check,
} from 'lucide-react';
import Reveal from '@/components/Reveal';
import CountUp from '@/components/CountUp';
import Seo from '@/components/Seo';
import VoicePulse, { StateChip } from '@/components/VoicePulse';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const Section = ({ id, children, className = '' }) => (
  <section id={id} className={`relative mx-auto w-full max-w-[80rem] px-5 py-20 sm:py-28 lg:px-10 ${className}`}>
    {children}
  </section>
);

const Eyebrow = ({ children }) => (
  <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#22D3EE]">{children}</p>
);

const H2 = ({ children, className = '' }) => (
  <h2 className={`font-display text-[34px] leading-[1.05] sm:text-[46px] lg:text-[54px] ${className}`}>{children}</h2>
);

const CTAs = ({ full = false }) => (
  <div className={`flex flex-col gap-3 sm:flex-row ${full ? '' : 'sm:items-center'}`}>
    <a href="#demo" className="group inline-flex items-center justify-center gap-2 rounded-full grad-primary px-6 py-3.5 text-sm font-semibold text-[#07121F] transition-transform hover:-translate-y-0.5 active:scale-[0.98]">
      Talk to an AI Agent <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
    </a>
    <Link to="/contact" className="group inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-6 py-3.5 text-sm font-semibold text-[#F5F7FA] transition-colors hover:bg-white/[0.07]">
      Build My AI Agent <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
    </Link>
  </div>
);

const CAPABILITIES = [
  { icon: Clock, label: '24/7 Availability' }, { icon: UserRound, label: 'Human Handoff' },
  { icon: CalendarCheck, label: 'Calendar Booking' }, { icon: Database, label: 'CRM Integration' },
  { icon: Filter, label: 'Lead Qualification' }, { icon: Languages, label: 'Multilingual' },
  { icon: BarChart3, label: 'Call Analytics' }, { icon: Repeat, label: 'Automated Follow-Up' },
];

const AGENTS = [
  { key: 'receptionist', name: 'AI Receptionist', state: 'listening', desc: 'Answers calls, handles FAQs, captures information and routes callers.', more: ['Greets every caller instantly', 'Captures name, reason and callback details', 'Routes to the right person or department'] },
  { key: 'setter', name: 'AI Appointment Setter', state: 'connected', desc: 'Checks availability and books appointments directly into connected calendars.', more: ['Reads availability in real time', 'Confirms and reschedules bookings', 'Sends details back to your systems'] },
  { key: 'sales', name: 'AI Sales Agent', state: 'speaking', desc: 'Qualifies leads, answers common objections and schedules sales conversations.', more: ['Runs your qualification script', 'Handles common objections', 'Books the next conversation'] },
  { key: 'support', name: 'AI Customer Support', state: 'thinking', desc: 'Handles common customer questions and routine support requests.', more: ['Answers from your knowledge base', 'Resolves routine requests', 'Escalates anything sensitive'] },
];

const INDUSTRIES = [
  { icon: Stethoscope, name: 'Healthcare', desc: 'Appointment scheduling and patient call routing.', flow: 'Inbound call → identify patient → check slots → book → notify staff' },
  { icon: Smile, name: 'Dental Clinics', desc: 'Receptionist automation and appointment booking.', flow: 'Answer → triage → book cleaning → confirm by SMS' },
  { icon: Home, name: 'Real Estate', desc: 'Lead qualification and property inquiries.', flow: 'Inquiry → qualify budget & timing → schedule viewing' },
  { icon: Wrench, name: 'Home Services', desc: 'Lead capture, job qualification and scheduling.', flow: 'Call → capture job details → assign window → dispatch' },
  { icon: Car, name: 'Automotive', desc: 'Service booking and sales lead qualification.', flow: 'Call → vehicle details → service slot → advisor handoff' },
  { icon: UtensilsCrossed, name: 'Restaurants', desc: 'Reservations and customer inquiries.', flow: 'Call → party size & time → reserve → confirm' },
  { icon: Briefcase, name: 'Professional Services', desc: 'Lead qualification and consultation booking.', flow: 'Call → matter type → qualify → book consultation' },
  { icon: ShoppingCart, name: 'E-commerce', desc: 'Order questions and customer support.', flow: 'Call → order lookup → status → resolve or escalate' },
];

const INTEGRATIONS = ['Google Calendar', 'Calendly', 'HubSpot', 'Salesforce', 'Zoho', 'Slack', 'WhatsApp', 'Zapier', 'Make', 'Custom APIs'];

const WHY = [
  { icon: UserRound, title: 'Human-like', desc: 'Natural conversations instead of robotic phone menus.' },
  { icon: Clock, title: 'Always available', desc: '24/7 coverage, including nights, weekends and high-volume periods.' },
  { icon: Workflow, title: 'Action-oriented', desc: 'The AI can perform business tasks, not just answer questions.' },
  { icon: ArrowLeftRight, title: 'Human when needed', desc: 'Complex or sensitive conversations can be transferred to a human team member.' },
];

const SECURITY = [
  { icon: ShieldCheck, t: 'Secure infrastructure' }, { icon: Eye, t: 'Conversation monitoring' },
  { icon: KeyRound, t: 'Access controls' }, { icon: ArrowLeftRight, t: 'Human escalation' },
  { icon: BarChart3, t: 'Call analytics' }, { icon: SlidersHorizontal, t: 'Configurable guardrails' },
  { icon: ScrollText, t: 'Conversation logs' }, { icon: Workflow, t: 'Workflow controls' },
];

const FAQS = [
  ['What is an AI voice agent?', 'An AI voice agent is software that speaks with your callers in natural language. It can answer questions, collect information, complete tasks such as booking, and pass the conversation to a person when needed.'],
  ['Can the AI book appointments?', 'Yes. When connected to a calendar system, the agent can check availability and create bookings during the call.'],
  ['Can it connect to my CRM?', 'The agent is designed to write call outcomes and contact details into connected systems. Connections are configured during implementation.'],
  ['Can the AI transfer calls to humans?', 'Yes. You define the conditions — topic, sentiment, request — and the agent transfers the caller to the right team member.'],
  ['Can it make outbound calls?', 'Outbound follow-up calls can be configured, for example to confirm appointments or re-engage leads, subject to local calling regulations.'],
  ['Can it answer calls 24/7?', 'Yes. The agent does not have opening hours, so nights, weekends and call spikes are covered.'],
  ['Can I customize what the AI says?', 'Fully. Greeting, tone, scripts, qualification questions and escalation rules are all configurable.'],
  ['Can the AI handle multiple languages?', 'Multilingual conversations can be configured based on the languages your customers use.'],
  ['How long does implementation take?', 'It depends on the number of workflows and integrations involved. We scope the timeline with you before starting.'],
  ['How much does an AI voice agent cost?', 'Pricing is custom, based on call volume, integrations and workflow complexity. Talk to us for a quote.'],
  ['Can I test the agent before deploying it?', 'Yes. We build and review your agent with you before it goes live on your phone line.'],
];

function AgentCard({ agent, index }) {
  return (
    <Reveal delay={index * 0.06}>
      <article className="group relative h-full overflow-hidden rounded-3xl surface p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#4F8CFF]/40">
        <div className="pointer-events-none absolute -right-16 -top-20 h-40 w-40 rounded-full bg-[#4F8CFF]/10 blur-3xl transition-opacity duration-300 group-hover:opacity-100 opacity-60" />
        <VoicePulse state={agent.state} bars={22} height={44} className="justify-start" />
        <h3 className="mt-6 font-display text-xl">{agent.name}</h3>
        <p className="mt-2 text-sm leading-relaxed text-[#9AA6B2]">{agent.desc}</p>
        <ul className="mt-5 grid gap-2 text-sm text-[#66717D] transition-colors group-hover:text-[#9AA6B2] lg:max-h-0 lg:overflow-hidden lg:opacity-0 lg:transition-all lg:duration-300 lg:group-hover:max-h-48 lg:group-hover:opacity-100">
          {agent.more.map((m) => (
            <li key={m} className="flex items-start gap-2">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#31D49A]" /> {m}
            </li>
          ))}
        </ul>
      </article>
    </Reveal>
  );
}

const DEMO_AGENTS = ['Receptionist', 'Appointment Setter', 'Sales Agent', 'Customer Support'];

function LiveDemo() {
  const [agent, setAgent] = useState(DEMO_AGENTS[0]);
  const [form, setForm] = useState({ name: '', phone: '' });
  const [status, setStatus] = useState('ready');
  const submitting = status === 'submitting';

  const onSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) return;
    setStatus('submitting');
    window.setTimeout(() => setStatus('requested'), 900);
  };

  return (
    <div className="grid gap-6 rounded-[28px] surface p-6 sm:p-9 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
      <form onSubmit={onSubmit} className="flex flex-col">
        <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#66717D]">Choose an agent</span>
        <div className="mt-3 grid grid-cols-2 gap-2">
          {DEMO_AGENTS.map((a) => (
            <button
              key={a} type="button" onClick={() => setAgent(a)} aria-pressed={agent === a}
              className={`rounded-xl border px-3 py-3 text-sm transition-colors ${
                agent === a ? 'border-[#4F8CFF]/60 bg-[#4F8CFF]/10 text-[#F5F7FA]' : 'border-white/10 bg-white/[0.02] text-[#9AA6B2] hover:bg-white/[0.05]'
              }`}
            >{a}</button>
          ))}
        </div>
        <div className="mt-6 grid gap-4">
          <div className="grid gap-2">
            <label htmlFor="demo-name" className="text-sm text-[#9AA6B2]">Name</label>
            <input id="demo-name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="rounded-xl border border-white/10 bg-[#0C1118] px-4 py-3 text-sm text-[#F5F7FA] placeholder:text-[#66717D]" placeholder="Your name" />
          </div>
          <div className="grid gap-2">
            <label htmlFor="demo-phone" className="text-sm text-[#9AA6B2]">Phone number</label>
            <input id="demo-phone" required type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="rounded-xl border border-white/10 bg-[#0C1118] px-4 py-3 text-sm text-[#F5F7FA] placeholder:text-[#66717D]" placeholder="+1 555 000 0000" />
          </div>
        </div>
        <button type="submit" disabled={submitting}
          className="mt-6 inline-flex items-center justify-center gap-2 rounded-full grad-primary px-6 py-3.5 text-sm font-semibold text-[#07121F] transition-transform hover:-translate-y-0.5 active:scale-[0.98] disabled:opacity-60">
          <PhoneCall className="h-4 w-4" /> {submitting ? 'Sending request…' : 'Call Me'}
        </button>
        <p className="mt-3 text-xs leading-relaxed text-[#66717D]" role="status">
          {status === 'requested'
            ? 'Request received. Live telephony is not connected yet in this demo environment — our team will contact you to schedule your live agent call.'
            : 'Demo request form. No call is placed automatically; telephony connects during implementation.'}
        </p>
      </form>

      <div className="rounded-[22px] border border-white/[0.07] bg-[#0C1118] p-6">
        <div className="flex items-center justify-between">
          <span className="text-sm text-[#9AA6B2]">{agent}</span>
          <span className="rounded-full border border-white/10 px-2.5 py-1 text-[11px] text-[#66717D]">Demo UI</span>
        </div>
        <div className="mt-8 rounded-2xl border border-white/[0.06] bg-[#111821] p-6">
          <VoicePulse state={status === 'requested' ? 'connected' : 'idle'} bars={30} height={72} />
        </div>
        <div className="mt-6 flex flex-wrap gap-2">
          {['idle', 'connected', 'listening', 'thinking', 'speaking'].map((s) => (
            <StateChip key={s} state={s} active={status === 'requested' ? s === 'connected' : s === 'idle'} />
          ))}
        </div>
        <p className="mt-6 text-xs leading-relaxed text-[#66717D]">
          Call states shown are interface states. Ready · Calling · Connected · Listening · Thinking · Speaking · Completed.
        </p>
      </div>
    </div>
  );
}

function Analytics() {
  const reduce = useReducedMotion();
  const bars = [38, 52, 44, 61, 73, 58, 80, 69, 88, 74, 92, 81];
  const metrics = [
    { label: 'Calls handled', value: 12842 }, { label: 'Leads qualified', value: 2391 },
    { label: 'Appointments booked', value: 847 }, { label: 'Missed calls', value: 0 },
  ];
  return (
    <div className="overflow-hidden rounded-[28px] surface">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.07] px-6 py-4">
        <div className="flex items-center gap-2 text-sm text-[#9AA6B2]"><BarChart3 className="h-4 w-4 text-[#4F8CFF]" /> Conversation Intelligence</div>
        <span className="rounded-full border border-[#FFB547]/30 bg-[#FFB547]/10 px-3 py-1 text-[11px] font-medium text-[#FFB547]">Sample data · illustrative only</span>
      </div>
      <div className="grid gap-px bg-white/[0.06] sm:grid-cols-2 lg:grid-cols-4">
        {metrics.map((m) => (
          <div key={m.label} className="bg-[#111821] px-6 py-6">
            <p className="text-xs uppercase tracking-[0.14em] text-[#66717D]">{m.label}</p>
            <p className="mt-2 font-display text-3xl text-[#F5F7FA]"><CountUp value={m.value} /></p>
          </div>
        ))}
      </div>
      <div className="grid gap-px bg-white/[0.06] lg:grid-cols-[1.6fr_1fr]">
        <div className="bg-[#111821] p-6">
          <p className="text-sm text-[#9AA6B2]">Call volume · last 12 weeks</p>
          <div className="mt-6 flex h-44 items-end gap-2" aria-hidden="true">
            {bars.map((b, i) => (
              <motion.div key={i} initial={{ height: 0 }} whileInView={{ height: `${b}%` }} viewport={{ once: true }}
                transition={{ duration: reduce ? 0 : 0.6, delay: reduce ? 0 : i * 0.04, ease: 'easeOut' }}
                className="flex-1 rounded-t-md grad-primary opacity-80" />
            ))}
          </div>
        </div>
        <div className="bg-[#111821] p-6">
          {[['AI resolution rate', 86, '#31D49A'], ['Appointment conversion', 41, '#4F8CFF'], ['Lead qualification', 63, '#22D3EE'], ['Human transfer rate', 14, '#FFB547']].map(([l, v, c]) => (
            <div key={l} className="mb-5 last:mb-0">
              <div className="flex justify-between text-sm"><span className="text-[#9AA6B2]">{l}</span><span className="font-medium text-[#F5F7FA]">{v}%</span></div>
              <div className="mt-2 h-1.5 rounded-full bg-white/[0.06]">
                <motion.div initial={{ width: 0 }} whileInView={{ width: `${v}%` }} viewport={{ once: true }}
                  transition={{ duration: reduce ? 0 : 0.8, ease: 'easeOut' }} className="h-full rounded-full" style={{ background: c }} />
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-white/[0.07] p-6">
        <p className="text-sm text-[#9AA6B2]">Recent conversations</p>
        <ul className="mt-4 divide-y divide-white/[0.06]">
          {[
            ['Inbound · Receptionist', 'Routed to service desk', '2m 14s', '#4F8CFF'],
            ['Inbound · Appointment Setter', 'Appointment booked', '1m 42s', '#31D49A'],
            ['Outbound · Sales Agent', 'Follow-up scheduled', '3m 06s', '#22D3EE'],
            ['Inbound · Customer Support', 'Transferred to human', '4m 51s', '#FFB547'],
          ].map(([a, o, d, c]) => (
            <li key={o} className="flex flex-wrap items-center justify-between gap-2 py-3 text-sm">
              <span className="text-[#9AA6B2]">{a}</span>
              <span className="font-medium" style={{ color: c }}>{o}</span>
              <span className="font-mono text-xs text-[#66717D]">{d}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function HomePage() {
  const title = 'VelocityXAI — AI Voice Agents That Never Miss a Call';
  const description = 'VelocityXAI builds intelligent AI voice agents that answer calls, qualify leads, book appointments and automate customer conversations 24/7.';

  return (
    <>
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org', '@type': 'Organization', name: 'VelocityXAI',
          url: 'https://velocityxai.com', description,
          slogan: 'Never Miss a Call. Never Lose a Customer.',
        })}</script>
      </Helmet>
      <Seo title={title} description={description} siteName="VelocityXAI" url="https://velocityxai.com" />

      {/* HERO */}
      <section className="relative overflow-hidden pt-[68px]">
        <div className="pointer-events-none absolute inset-0 grid-bg opacity-40 [mask-image:radial-gradient(60%_50%_at_50%_20%,black,transparent)]" />
        <div className="pointer-events-none absolute left-1/2 top-[-10%] h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-[#4F8CFF]/15 blur-[140px]" />
        <div className="relative mx-auto grid min-h-[100dvh] max-w-[80rem] items-center gap-14 px-5 py-20 lg:grid-cols-[1.05fr_1fr] lg:px-10">
          <div>
            <Reveal>
              <Eyebrow>AI Voice Agents for Modern Businesses</Eyebrow>
              <h1 className="font-display text-[42px] leading-[0.98] sm:text-[62px] lg:text-[80px]">
                Never Miss a Call.<br /><span className="gradient-text">Never Lose a Customer.</span>
              </h1>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-xl text-base leading-[1.75] text-[#9AA6B2] sm:text-lg">
                VelocityXAI builds intelligent voice agents that answer calls, qualify leads, book appointments,
                handle customer questions, and follow up automatically — 24/7.
              </p>
            </Reveal>
            <Reveal delay={0.18}><div className="mt-9"><CTAs /></div></Reveal>
          </div>

          <Reveal delay={0.22}>
            <div className="relative rounded-[28px] surface p-6 shadow-[0_40px_120px_-40px_rgba(79,140,255,0.5)]">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-xl grad-secondary"><PhoneCall className="h-4 w-4 text-[#07121F]" /></span>
                  <div>
                    <p className="text-sm font-medium">VelocityXAI Agent</p>
                    <p className="text-xs text-[#66717D]">Live call · 00:47</p>
                  </div>
                </div>
                <StateChip state="connected" active />
              </div>
              <div className="mt-6 rounded-2xl border border-white/[0.06] bg-[#0C1118] p-6">
                <VoicePulse state="speaking" bars={32} height={86} />
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                <StateChip state="listening" active />
                <StateChip state="thinking" />
                <StateChip state="speaking" active />
              </div>
              <div className="mt-5 space-y-3">
                <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] px-4 py-3 text-sm text-[#9AA6B2]">
                  “I'd like to book a check-up next week.”
                </div>
                <div className="rounded-xl border border-[#4F8CFF]/25 bg-[#4F8CFF]/[0.08] px-4 py-3 text-sm text-[#F5F7FA]">
                  “Tuesday at 10:20 is open. Shall I confirm that for you?”
                </div>
              </div>
              <div className="mt-5 flex items-center gap-2 rounded-xl border border-[#31D49A]/25 bg-[#31D49A]/[0.08] px-4 py-3 text-sm text-[#31D49A]">
                <CalendarCheck className="h-4 w-4" /> Appointment booked
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CAPABILITY BAR */}
      <section className="border-y border-white/[0.07] bg-[#0C1118] py-10">
        <p className="text-center text-xs font-semibold uppercase tracking-[0.24em] text-[#66717D]">Built for business conversations</p>
        <div className="mt-7 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
          <div className="flex w-max animate-marquee gap-3 pr-3">
            {[...CAPABILITIES, ...CAPABILITIES].map((c, i) => (
              <span key={i} className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-white/[0.08] bg-white/[0.03] px-5 py-2.5 text-sm text-[#9AA6B2]">
                <c.icon className="h-4 w-4 text-[#4F8CFF]" strokeWidth={1.75} /> {c.label}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* PROBLEM */}
      <Section>
        <Reveal><H2 className="max-w-3xl">Your customers don't call on your schedule.</H2></Reveal>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {[
            { icon: PhoneMissed, t: 'Missed Calls', d: 'Every unanswered call can become a lost customer.', c: '#FF5C6C' },
            { icon: Timer, t: 'Slow Response', d: 'Customers expect immediate answers.', c: '#FFB547' },
            { icon: RefreshCw, t: 'Repetitive Work', d: "Your team shouldn't spend hours answering the same questions.", c: '#4F8CFF' },
          ].map((p, i) => (
            <Reveal key={p.t} delay={i * 0.07}>
              <div className="h-full rounded-3xl surface p-7">
                <span className="grid h-11 w-11 place-items-center rounded-2xl" style={{ background: `${p.c}1A`, border: `1px solid ${p.c}33` }}>
                  <p.icon className="h-5 w-5" style={{ color: p.c }} strokeWidth={1.75} />
                </span>
                <h3 className="mt-5 font-display text-xl">{p.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#9AA6B2]">{p.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.2}>
          <p className="mt-10 font-display text-xl text-[#9AA6B2] sm:text-2xl">
            VelocityXAI handles the conversations <span className="text-[#F5F7FA]">your team shouldn't have to.</span>
          </p>
        </Reveal>
      </Section>

      {/* AGENTS */}
      <Section id="agents">
        <Reveal>
          <Eyebrow>Solutions</Eyebrow>
          <H2 className="max-w-3xl">One AI employee. <span className="gradient-text">Thousands of conversations.</span></H2>
        </Reveal>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {AGENTS.map((a, i) => <AgentCard key={a.key} agent={a} index={i} />)}
        </div>
      </Section>

      {/* LIVE DEMO */}
      <section id="demo" className="relative border-y border-white/[0.07] bg-[#0C1118]">
        <div className="pointer-events-none absolute left-1/2 top-0 h-[300px] w-[700px] -translate-x-1/2 rounded-full bg-[#22D3EE]/10 blur-[130px]" />
        <div className="relative mx-auto max-w-[80rem] px-5 py-20 sm:py-28 lg:px-10">
          <Reveal>
            <Eyebrow>Live AI Demo</Eyebrow>
            <H2>Don't take our word for it. Talk to it.</H2>
            <p className="mt-4 max-w-xl text-[#9AA6B2]">Experience a VelocityXAI voice agent yourself.</p>
          </Reveal>
          <Reveal delay={0.1}><div className="mt-10"><LiveDemo /></div></Reveal>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <Section id="how-it-works">
        <Reveal>
          <Eyebrow>How it works</Eyebrow>
          <H2 className="max-w-3xl">From your phone line to a working AI employee.</H2>
        </Reveal>
        <div className="relative mt-14 grid gap-10 md:grid-cols-3">
          <div className="pointer-events-none absolute left-0 top-6 hidden h-px w-full grad-primary opacity-30 md:block" />
          {[
            { n: '01', t: 'Understand', d: 'We learn your business, customers, workflows and call objectives.', icon: Headphones },
            { n: '02', t: 'Build', d: 'We design and configure your custom AI voice agent.', icon: SlidersHorizontal },
            { n: '03', t: 'Deploy', d: 'Your agent connects to your phone system, calendar, CRM and workflows.', icon: Workflow },
          ].map((s, i) => (
            <Reveal key={s.n} delay={i * 0.1}>
              <div className="relative">
                <span className="relative z-10 grid h-12 w-12 place-items-center rounded-2xl border border-[#4F8CFF]/30 bg-[#111821]">
                  <s.icon className="h-5 w-5 text-[#4F8CFF]" strokeWidth={1.75} />
                </span>
                <p className="mt-6 font-mono text-xs tracking-[0.2em] text-[#66717D]">{s.n}</p>
                <h3 className="mt-2 font-display text-2xl">{s.t}</h3>
                <p className="mt-2 max-w-sm text-sm leading-relaxed text-[#9AA6B2]">{s.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.25}><p className="mt-12 font-display text-2xl gradient-text">Then it starts working.</p></Reveal>
      </Section>

      {/* INTEGRATIONS */}
      <Section id="integrations">
        <Reveal>
          <Eyebrow>Integrations</Eyebrow>
          <H2 className="max-w-2xl">Works with the tools you already use.</H2>
          <p className="mt-4 text-[#9AA6B2]">Connect your existing tools.</p>
        </Reveal>
        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {INTEGRATIONS.map((n, i) => (
            <Reveal key={n} delay={i * 0.03}>
              <div className="flex h-full items-center gap-3 rounded-2xl surface px-4 py-5 transition-colors hover:border-[#22D3EE]/35">
                <span className="h-2 w-2 rounded-full grad-primary" />
                <span className="text-sm text-[#9AA6B2]">{n}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* INDUSTRIES */}
      <section id="industries" className="border-y border-white/[0.07] bg-[#0C1118]">
        <div className="mx-auto max-w-[80rem] px-5 py-20 sm:py-28 lg:px-10">
          <Reveal>
            <Eyebrow>Industries</Eyebrow>
            <H2 className="max-w-3xl">Built for businesses that run on conversations.</H2>
          </Reveal>
          <div className="mt-12 grid gap-px overflow-hidden rounded-3xl border border-white/[0.07] bg-white/[0.06] sm:grid-cols-2 lg:grid-cols-4">
            {INDUSTRIES.map((ind) => (
              <div key={ind.name} className="group bg-[#111821] p-6 transition-colors hover:bg-[#151D27]">
                <ind.icon className="h-6 w-6 text-[#22D3EE]" strokeWidth={1.6} />
                <h3 className="mt-4 font-display text-lg">{ind.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#9AA6B2]">{ind.desc}</p>
                <p className="mt-4 rounded-xl border border-white/[0.06] bg-[#0C1118] px-3 py-2 text-[11px] leading-relaxed text-[#66717D]">{ind.flow}</p>
                <Link to="/contact" className="mt-4 inline-flex items-center gap-1.5 text-sm text-[#4F8CFF] hover:text-[#22D3EE]">
                  Talk to an AI Agent <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ANALYTICS */}
      <Section id="analytics">
        <Reveal>
          <Eyebrow>Analytics</Eyebrow>
          <H2 className="max-w-3xl">Turn conversations into measurable outcomes.</H2>
        </Reveal>
        <Reveal delay={0.1}><div className="mt-10"><Analytics /></div></Reveal>
      </Section>

      {/* WHY */}
      <Section>
        <Reveal><H2 className="max-w-2xl">More than a voice bot.</H2></Reveal>
        <div className="mt-12 grid gap-10 md:grid-cols-2">
          {WHY.map((w, i) => (
            <Reveal key={w.title} delay={i * 0.06}>
              <div className="flex gap-5 border-t border-white/[0.08] pt-6">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl border border-white/[0.08] bg-white/[0.03]">
                  <w.icon className="h-5 w-5 text-[#4F8CFF]" strokeWidth={1.75} />
                </span>
                <div>
                  <h3 className="font-display text-xl">{w.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#9AA6B2]">{w.desc}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* SECURITY */}
      <section className="border-y border-white/[0.07] bg-[#0C1118]">
        <div className="mx-auto max-w-[80rem] px-5 py-20 sm:py-28 lg:px-10">
          <Reveal>
            <Eyebrow>Control</Eyebrow>
            <H2 className="max-w-3xl">AI that works for your business. Built with control in mind.</H2>
          </Reveal>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SECURITY.map((s, i) => (
              <Reveal key={s.t} delay={i * 0.04}>
                <div className="h-full rounded-2xl surface p-6">
                  <s.icon className="h-5 w-5 text-[#31D49A]" strokeWidth={1.7} />
                  <p className="mt-4 text-sm text-[#F5F7FA]">{s.t}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <Section id="pricing">
        <Reveal>
          <Eyebrow>Pricing</Eyebrow>
          <H2 className="max-w-2xl">Custom pricing, built around your call volume.</H2>
          <p className="mt-4 max-w-xl text-[#9AA6B2]">Custom pricing based on call volume, integrations and workflow complexity.</p>
        </Reveal>
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {[
            { t: 'Starter', d: 'For small businesses', cta: 'Talk to Us', f: ['One AI voice agent', 'Inbound call handling', 'Calendar booking', 'Email summaries'] },
            { t: 'Growth', d: 'For growing teams', cta: 'Talk to Us', highlight: true, f: ['Multiple agents', 'CRM + workflow integrations', 'Lead qualification flows', 'Call analytics dashboard'] },
            { t: 'Enterprise', d: 'For high-volume operations', cta: "Let's Build Your System", f: ['High call concurrency', 'Custom API integrations', 'Advanced guardrails & logging', 'Dedicated implementation'] },
          ].map((p, i) => (
            <Reveal key={p.t} delay={i * 0.07}>
              <div className={`flex h-full flex-col rounded-3xl p-8 ${p.highlight ? 'border border-[#4F8CFF]/40 bg-[#151D27]' : 'surface'}`}>
                {p.highlight && <span className="mb-4 w-fit rounded-full grad-primary px-3 py-1 text-[11px] font-semibold text-[#07121F]">Most requested</span>}
                <h3 className="font-display text-2xl">{p.t}</h3>
                <p className="mt-1 text-sm text-[#9AA6B2]">{p.d}</p>
                <p className="mt-6 text-sm text-[#66717D]">Custom pricing</p>
                <ul className="mt-6 grid gap-3 text-sm text-[#9AA6B2]">
                  {p.f.map((f) => <li key={f} className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-[#31D49A]" />{f}</li>)}
                </ul>
                <Link to="/contact" className={`mt-8 inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition-transform hover:-translate-y-0.5 active:scale-[0.98] ${p.highlight ? 'grad-primary text-[#07121F]' : 'border border-white/10 bg-white/[0.03] text-[#F5F7FA]'}`}>
                  {p.cta} <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* FAQ */}
      <Section id="faq">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <Eyebrow>FAQ</Eyebrow>
            <H2>Questions, answered.</H2>
            <div className="mt-6"><LifeBuoy className="h-6 w-6 text-[#66717D]" /></div>
          </Reveal>
          <Reveal delay={0.1}>
            <Accordion type="single" collapsible className="w-full">
              {FAQS.map(([q, a], i) => (
                <AccordionItem key={q} value={`i${i}`} className="border-white/[0.08]">
                  <AccordionTrigger className="text-left font-display text-base hover:no-underline sm:text-lg">{q}</AccordionTrigger>
                  <AccordionContent className="text-sm leading-relaxed text-[#9AA6B2]">{a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Reveal>
        </div>
      </Section>

      {/* FINAL CTA */}
      <section className="relative overflow-hidden border-t border-white/[0.07]">
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#4F8CFF]/12 blur-[140px]" />
        <div className="relative mx-auto max-w-[64rem] px-5 py-24 text-center sm:py-32 lg:px-10">
          <div className="mx-auto mb-10 max-w-2xl opacity-70">
            <VoicePulse state="speaking" bars={44} height={96} />
          </div>
          <Reveal>
            <h2 className="font-display text-[36px] leading-[1.02] sm:text-[56px]">Your next employee doesn't need a desk.</h2>
            <p className="mx-auto mt-5 max-w-xl text-[#9AA6B2]">Give your business an AI voice agent that works around the clock.</p>
            <div className="mt-9 flex justify-center"><CTAs /></div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
