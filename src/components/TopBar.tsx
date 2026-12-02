import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Agent } from '../data/agents';

interface Props {
  agents: Agent[];
  activeCount: number;
  totalCost: number;
  onHireAgent: () => void;
  onSelectAgent: (agent: Agent) => void;
  onShowHelp: () => void;
}

export default function TopBar({ agents, activeCount, totalCost, onHireAgent, onSelectAgent, onShowHelp }: Props) {
  const agentCount = agents.length;
  const [bellOpen, setBellOpen] = useState(false);
  const bellRef = useRef<HTMLDivElement>(null);
  const alerts = agents.filter(a => a.status === 'error' || a.status === 'waiting');
  const errorCount = agents.filter(a => a.status === 'error').length;

  useEffect(() => {
    if (!bellOpen) return;
    const close = (e: MouseEvent) => {
      if (bellRef.current && !bellRef.current.contains(e.target as Node)) setBellOpen(false);
    };
    window.addEventListener('mousedown', close);
    return () => window.removeEventListener('mousedown', close);
  }, [bellOpen]);

  return (
    <div
      className="flex items-center px-4 h-12 flex-shrink-0 gap-4"
      style={{ background: '#1a1f2e', borderBottom: '1px solid #2a3045' }}
    >
      {/* Logo */}
      <div className="flex items-center gap-2 flex-shrink-0">
        <div
          className="w-7 h-7 rounded-lg flex items-center justify-center text-sm"
          style={{ background: 'linear-gradient(135deg, #7c3aed, #a855f7)' }}
        >
          🏢
        </div>
        <span className="pixel-font text-xs text-white">AI Office</span>
      </div>

      <div className="w-px h-5 bg-gray-700" />

      {/* Company stats */}
      <div className="flex items-center gap-4 text-xs">
        <div className="flex items-center gap-1.5">
          <div className="w-1.5 h-1.5 rounded-full bg-green-400 pulse-dot" />
          <span className="text-gray-400">
            <span className="text-white font-semibold">{activeCount}</span>/{agentCount} agents active
          </span>
        </div>
        <div className="hidden sm:flex items-center gap-1.5 text-gray-400">
          <span>💰</span>
          <span><span className="text-yellow-400 font-semibold">${totalCost.toFixed(2)}</span> today</span>
        </div>
        <div className="hidden md:flex items-center gap-1.5 text-gray-400">
          <span>⚡</span>
          <span><span className="text-purple-400 font-semibold">1,249</span> tasks/day</span>
        </div>
      </div>

      <div className="flex-1" />

      {/* Right side actions */}
      <div className="flex items-center gap-2">
        {/* Status indicator (honest: reflects agents with errors) */}
        <div
          className="hidden sm:flex items-center gap-1.5 px-2 py-1 rounded-lg text-xs"
          style={{
            background: errorCount ? '#f8717122' : '#4ade8022',
            border: `1px solid ${errorCount ? '#f8717144' : '#4ade8044'}`,
          }}
        >
          <div className={`w-1.5 h-1.5 rounded-full pulse-dot ${errorCount ? 'bg-red-400' : 'bg-green-400'}`} />
          <span className={errorCount ? 'text-red-300' : 'text-green-400'}>
            {errorCount ? `${errorCount} agent${errorCount > 1 ? 's' : ''} need${errorCount > 1 ? '' : 's'} attention` : 'All systems OK'}
          </span>
        </div>

        {/* Help */}
        <button
          onClick={onShowHelp}
          title="How to use"
          aria-label="How to use"
          className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-300 hover:bg-white/5 transition-colors text-sm font-semibold"
          style={{ border: '1px solid #2a3045' }}
        >
          ?
        </button>

        {/* Notification bell */}
        <div className="relative" ref={bellRef}>
          <button
            onClick={() => setBellOpen(o => !o)}
            aria-label={`Notifications (${alerts.length})`}
            className="relative w-8 h-8 rounded-lg flex items-center justify-center hover:bg-white/5 transition-colors"
            style={{ border: '1px solid #2a3045' }}
          >
            <span className="text-sm">🔔</span>
            {alerts.length > 0 && (
              <div
                className="absolute -top-1 -right-1 min-w-4 h-4 px-1 rounded-full text-white flex items-center justify-center font-bold"
                style={{ background: errorCount ? '#ef4444' : '#f59e0b', fontSize: '9px' }}
              >
                {alerts.length}
              </div>
            )}
          </button>
          <AnimatePresence>
            {bellOpen && (
              <motion.div
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                className="absolute right-0 top-10 w-72 rounded-xl overflow-hidden z-40 shadow-2xl"
                style={{ background: '#1e2436', border: '1px solid #2a3045' }}
              >
                <div className="px-3 py-2 text-xs text-gray-400 border-b" style={{ borderColor: '#2a3045' }}>
                  Needs your attention
                </div>
                {alerts.length === 0 ? (
                  <div className="px-3 py-4 text-xs text-gray-500 text-center">Nothing right now 🎉</div>
                ) : (
                  alerts.map(a => (
                    <button
                      key={a.id}
                      onClick={() => { onSelectAgent(a); setBellOpen(false); }}
                      className="w-full flex items-center gap-2 px-3 py-2 text-left hover:bg-white/5 transition-colors"
                    >
                      <span className="text-lg">{a.emoji}</span>
                      <div className="flex-1 min-w-0">
                        <div className="text-xs font-semibold text-white">{a.name}</div>
                        <div className="text-xs truncate" style={{ color: a.status === 'error' ? '#f87171' : '#fbbf24' }}>
                          {a.status === 'error' ? '⚠ ' : '⏳ '}{a.task}
                        </div>
                      </div>
                      <span className="text-xs text-gray-500">Open →</span>
                    </button>
                  ))
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Hire agent button */}
        <motion.button
          onClick={onHireAgent}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-white"
          style={{ background: 'linear-gradient(135deg, #7c3aed, #a855f7)' }}
        >
          <span>+</span>
          <span>Hire Agent</span>
        </motion.button>
      </div>
    </div>
  );
}
