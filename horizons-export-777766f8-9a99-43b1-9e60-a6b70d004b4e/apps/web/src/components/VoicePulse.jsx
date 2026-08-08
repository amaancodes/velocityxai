import React, { useMemo } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export const PULSE_STATES = {
  listening: { label: 'Listening', color: '#22D3EE', speed: 1.1, amp: 0.85 },
  thinking: { label: 'Thinking', color: '#7C5CFF', speed: 0.7, amp: 0.45 },
  speaking: { label: 'Speaking', color: '#4F8CFF', speed: 1.5, amp: 1 },
  connected: { label: 'Connected', color: '#31D49A', speed: 0.9, amp: 0.6 },
  idle: { label: 'Ready', color: '#66717D', speed: 0.5, amp: 0.22 },
};

/**
 * Velocity Voice Pulse — an animated conversational waveform.
 */
export default function VoicePulse({ state = 'speaking', bars = 28, height = 64, className = '' }) {
  const reduce = useReducedMotion();
  const cfg = PULSE_STATES[state] || PULSE_STATES.speaking;

  const seeds = useMemo(
    () => Array.from({ length: bars }, (_, i) => {
      const center = 1 - Math.abs(i - (bars - 1) / 2) / ((bars - 1) / 2);
      return 0.22 + Math.pow(center, 1.4) * 0.78 * (0.65 + ((i * 37) % 10) / 28);
    }),
    [bars]
  );

  return (
    <div
      className={`flex items-center justify-center gap-[3px] ${className}`}
      style={{ height }}
      role="img"
      aria-label={`Voice agent status: ${cfg.label}`}
    >
      {seeds.map((s, i) => {
        const peak = Math.max(4, s * cfg.amp * height);
        return (
          <motion.span
            key={i}
            className="w-[3px] rounded-full"
            style={{
              background: `linear-gradient(180deg, ${cfg.color}, ${cfg.color}55)`,
              boxShadow: `0 0 12px ${cfg.color}40`,
            }}
            initial={{ height: 4 }}
            animate={reduce ? { height: peak * 0.6 } : { height: [peak * 0.25, peak, peak * 0.35] }}
            transition={
              reduce
                ? { duration: 0.2 }
                : {
                    duration: 1.15 / cfg.speed,
                    repeat: Infinity,
                    repeatType: 'mirror',
                    ease: 'easeInOut',
                    delay: (i % 7) * 0.07,
                  }
            }
          />
        );
      })}
    </div>
  );
}

export function StateChip({ state, active = false }) {
  const cfg = PULSE_STATES[state] || PULSE_STATES.idle;
  return (
    <span
      className="inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium transition-colors"
      style={{
        background: active ? `${cfg.color}1A` : 'rgba(245,247,250,0.04)',
        border: `1px solid ${active ? `${cfg.color}59` : 'rgba(245,247,250,0.08)'}`,
        color: active ? cfg.color : '#66717D',
      }}
    >
      <span className="h-1.5 w-1.5 rounded-full" style={{ background: active ? cfg.color : '#66717D' }} />
      {cfg.label}
    </span>
  );
}
