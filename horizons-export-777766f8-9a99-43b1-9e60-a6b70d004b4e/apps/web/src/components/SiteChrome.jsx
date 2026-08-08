import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, PhoneCall } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const NAV = [
  { label: 'Solutions', to: '/#agents' },
  { label: 'Industries', to: '/#industries' },
  { label: 'How It Works', to: '/#how-it-works' },
  { label: 'Pricing', to: '/#pricing' },
  { label: 'Resources', to: '/#faq' },
];

export function Logo({ className = '' }) {
  return (
    <Link to="/" className={`flex items-center gap-2.5 ${className}`} aria-label="VelocityXAI home">
      <span className="relative grid h-8 w-8 place-items-center rounded-[10px] grad-primary">
        <span className="block h-3 w-3 rounded-[3px] bg-[#070A0F]" />
      </span>
      <span className="font-display text-[17px] font-semibold tracking-tight text-[#F5F7FA]">
        Velocity<span className="gradient-text">X</span>AI
      </span>
    </Link>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [location.pathname]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'border-b border-white/[0.07] bg-[#070A0F]/80 backdrop-blur-xl' : 'border-b border-transparent'
      }`}
    >
      <nav className="mx-auto flex h-[68px] max-w-[90rem] items-center justify-between px-5 lg:px-10" aria-label="Main">
        <Logo />
        <ul className="hidden items-center gap-8 lg:flex">
          {NAV.map((n) => (
            <li key={n.label}>
              <a href={n.to.replace('/', '')} className="text-sm text-[#9AA6B2] transition-colors hover:text-[#F5F7FA]">
                {n.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="hidden items-center gap-3 lg:flex">
          <a href="#demo" className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-[#F5F7FA] transition-colors hover:bg-white/[0.07]">
            Talk to an AI Agent
          </a>
          <Link to="/contact" className="rounded-full grad-primary px-4 py-2 text-sm font-medium text-[#07121F] transition-transform hover:-translate-y-px active:scale-[0.98]">
            Get Started
          </Link>
        </div>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
          className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/[0.03] lg:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="border-t border-white/[0.07] bg-[#070A0F]/95 backdrop-blur-xl lg:hidden"
          >
            <ul className="flex flex-col gap-1 px-5 py-4">
              {NAV.map((n) => (
                <li key={n.label}>
                  <a href={n.to.replace('/', '')} onClick={() => setOpen(false)} className="block rounded-xl px-3 py-3 text-base text-[#9AA6B2] hover:bg-white/[0.04] hover:text-[#F5F7FA]">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="flex flex-col gap-3 px-5 pb-6">
              <a href="#demo" onClick={() => setOpen(false)} className="w-full rounded-full border border-white/10 bg-white/[0.03] px-4 py-3.5 text-center text-sm">
                Talk to an AI Agent
              </a>
              <Link to="/contact" className="w-full rounded-full grad-primary px-4 py-3.5 text-center text-sm font-medium text-[#07121F]">
                Get Started
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

const FOOTER = [
  { title: 'Solutions', links: ['AI Receptionist', 'AI Sales Agent', 'AI Appointment Setter', 'AI Customer Support'] },
  { title: 'Company', links: ['About', 'Contact', 'Careers'] },
  { title: 'Resources', links: ['Blog', 'AI Voice Agent Guide', 'FAQs'] },
  { title: 'Legal', links: ['Privacy', 'Terms'] },
];

export function Footer() {
  return (
    <footer className="border-t border-white/[0.07] bg-[#0C1118]">
      <div className="mx-auto grid max-w-[90rem] gap-12 px-5 py-16 lg:grid-cols-[1.4fr_2.6fr] lg:px-10">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#9AA6B2]">Intelligent conversations. Automated.</p>
          <a href="#demo" className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-[#F5F7FA]">
            <PhoneCall className="h-4 w-4 text-[#22D3EE]" /> Talk to an AI Agent
          </a>
        </div>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          {FOOTER.map((col) => (
            <div key={col.title}>
              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#66717D]">{col.title}</h3>
              <ul className="mt-4 space-y-3">
                {col.links.map((l) => (
                  <li key={l}>
                    <Link to="/contact" className="text-sm text-[#9AA6B2] transition-colors hover:text-[#F5F7FA]">{l}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-white/[0.06] px-5 py-6 text-center text-xs text-[#66717D] lg:px-10">
        © {new Date().getFullYear()} VelocityXAI · velocityxai.com
      </div>
    </footer>
  );
}
