import { useState } from 'react';
import type { ReactNode } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Agent } from "../../data/agents";
import { AVAILABLE_TOOLS, AI_MODELS } from '../../data/agents';
import OverviewTab from './OverviewTab';
import ModelTab from './ModelTab';
import PromptTab from './PromptTab';
import ToolsTab from './ToolsTab';
import WorkflowTab from './WorkflowTab';
import AnalyticsTab from './AnalyticsTab';
import MemoryTab from './MemoryTab';
import KnowledgeTab from './KnowledgeTab';
import LogsTab from './LogsTab';
import RunPanel from '../RunPanel';

interface Props {
  agent: Agent;
  agents: Agent[];
  onUpdate: (agent: Agent) => void;
}

// Four simple tabs instead of ten: the everyday action (Run) comes first,
// all configuration lives under Setup as collapsible sections.
const TABS = [
  { id: 'run', label: 'Run', emoji: '▶', hint: 'Give a task' },
  { id: 'setup', label: 'Setup', emoji: '⚙️', hint: 'Configure' },
  { id: 'stats', label: 'Stats', emoji: '📊', hint: 'Performance' },
  { id: 'logs', label: 'Logs', emoji: '📋', hint: 'History' },
];

type SectionId = 'prompt' | 'model' | 'tools' | 'knowledge' | 'memory' | 'workflow';

function SetupSection({
  id, emoji, title, summary, open, color, onToggle, children,
}: {
  id: SectionId; emoji: string; title: string; summary: string; open: boolean;
  color: string; onToggle: (id: SectionId) => void; children: ReactNode;
}) {
  return (
    <div
      className="rounded-xl overflow-hidden"
      style={{ background: '#1e2436', border: `1px solid ${open ? color + '55' : '#2a3045'}` }}
    >
      <button
        onClick={() => onToggle(id)}
        aria-expanded={open}
        className="w-full flex items-center gap-3 px-3 py-3 text-left hover:bg-white/5 transition-colors"
      >
        <span className="text-lg w-6 text-center">{emoji}</span>
        <div className="flex-1 min-w-0">
          <div className="text-sm font-semibold text-white">{title}</div>
          <div className="text-xs text-gray-500 truncate">{summary}</div>
        </div>
        <span
          className="text-gray-500 text-xs transition-transform"
          style={{ transform: open ? 'rotate(90deg)' : 'none' }}
        >
          ▶
        </span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="overflow-hidden"
          >
            <div className="p-3 pt-1 border-t" style={{ borderColor: '#2a3045' }}>{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function ConfigPanel({ agent, agents, onUpdate }: Props) {
  const [activeTab, setActiveTab] = useState('run');
  const [openSection, setOpenSection] = useState<SectionId | null>('prompt');
  const toggleSection = (id: SectionId) => setOpenSection(cur => (cur === id ? null : id));

  const availableAgents = agents.filter(a => a.id !== agent.id);

  return (
    <div className="flex flex-col h-full" style={{ background: '#1a1f2e' }}>
      {/* Agent Header */}
      <div
        className="p-4 border-b"
        style={{
          borderColor: '#2a3045',
          background: `linear-gradient(135deg, ${agent.color}15, transparent)`,
        }}
      >
        <div className="flex items-center gap-3">
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
            style={{ background: agent.color + '22', border: `2px solid ${agent.color}55` }}
          >
            {agent.emoji}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <h2 className="font-bold text-white text-base truncate">{agent.name}</h2>
              <span
                className="text-xs px-2 py-0.5 rounded-full font-mono"
                style={{ background: agent.color + '22', color: agent.color }}
              >
                Lv.{agent.level}
              </span>
            </div>
            <div className="text-sm text-gray-400">{agent.role} · {agent.department}</div>
          </div>
          <div className="flex flex-col items-end gap-1">
            <div className="flex items-center gap-1.5">
              <div
                className="w-2 h-2 rounded-full pulse-dot"
                style={{
                  background:
                    agent.status === 'working' ? '#4ade80'
                      : agent.status === 'waiting' ? '#fbbf24'
                        : agent.status === 'error' ? '#f87171'
                          : '#60a5fa',
                }}
              />
              <span
                className="text-xs capitalize"
                style={{
                  color:
                    agent.status === 'working' ? '#4ade80'
                      : agent.status === 'waiting' ? '#fbbf24'
                        : agent.status === 'error' ? '#f87171'
                          : '#60a5fa',
                }}
              >
                {agent.status}
              </span>
            </div>
            <div className="text-xs text-gray-500">${agent.costToday.toFixed(2)} today</div>
          </div>
        </div>

        {/* Quick stats */}
        <div className="grid grid-cols-3 gap-2 mt-3">
          {[
            { label: 'Productivity', value: `${agent.productivity}%`, color: '#4ade80' },
            { label: 'Accuracy', value: `${agent.accuracy}%`, color: '#60a5fa' },
            { label: 'Tasks', value: agent.tasksCompleted.toString(), color: '#a855f7' },
          ].map(s => (
            <div
              key={s.label}
              className="rounded-lg p-2 text-center"
              style={{ background: '#252d45' }}
            >
              <div className="font-bold text-sm" style={{ color: s.color }}>{s.value}</div>
              <div className="text-xs text-gray-500">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Tabs */}
      <div className="grid grid-cols-4 border-b" style={{ borderColor: '#2a3045' }}>
        {TABS.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            title={tab.hint}
            className="flex flex-col items-center gap-0.5 py-2 text-xs transition-all"
            style={{
              color: activeTab === tab.id ? 'white' : '#6b7280',
              borderBottom: activeTab === tab.id ? `2px solid ${agent.color}` : '2px solid transparent',
              background: activeTab === tab.id ? agent.color + '11' : 'transparent',
            }}
          >
            <span className="text-sm">{tab.emoji}</span>
            <span className="font-medium">{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="flex-1 overflow-y-auto p-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.15 }}
          >
            {activeTab === 'run' && <RunPanel agent={agent} onStatusChange={onUpdate} />}
            {activeTab === 'setup' && (
              <div className="space-y-2">
                <div className="text-xs text-gray-500 mb-1">
                  Tap a section to edit. Start with <span className="text-gray-300">Instructions</span> — that's what this agent does.
                </div>
                <SetupSection id="prompt" emoji="✍️" title="Instructions" color={agent.color}
                  summary={agent.prompt} open={openSection === 'prompt'} onToggle={toggleSection}>
                  <PromptTab agent={agent} onUpdate={onUpdate} />
                </SetupSection>
                <SetupSection id="model" emoji="🧠" title="AI Model" color={agent.color}
                  summary={`${agent.model} · creativity ${agent.temperature}`} open={openSection === 'model'} onToggle={toggleSection}>
                  <ModelTab agent={agent} models={AI_MODELS} onUpdate={onUpdate} />
                </SetupSection>
                <SetupSection id="tools" emoji="🔧" title="Tools" color={agent.color}
                  summary={agent.tools.length ? agent.tools.join(', ') : 'No tools yet'} open={openSection === 'tools'} onToggle={toggleSection}>
                  <ToolsTab agent={agent} tools={AVAILABLE_TOOLS} onUpdate={onUpdate} />
                </SetupSection>
                <SetupSection id="knowledge" emoji="📚" title="Knowledge files" color={agent.color}
                  summary="Documents this agent can read" open={openSection === 'knowledge'} onToggle={toggleSection}>
                  <KnowledgeTab agent={agent} />
                </SetupSection>
                <SetupSection id="memory" emoji="💾" title="Memory" color={agent.color}
                  summary={agent.memory} open={openSection === 'memory'} onToggle={toggleSection}>
                  <MemoryTab agent={agent} onUpdate={onUpdate} />
                </SetupSection>
                <SetupSection id="workflow" emoji="🔀" title="Hand off to" color={agent.color}
                  summary={
                    agent.connectedTo.length
                      ? agent.connectedTo.map(id => agents.find(a => a.id === id)?.name ?? id).join(', ')
                      : 'Not connected to other agents'
                  }
                  open={openSection === 'workflow'} onToggle={toggleSection}>
                  <WorkflowTab agent={agent} agents={availableAgents} onUpdate={onUpdate} />
                </SetupSection>
              </div>
            )}
            {activeTab === 'stats' && (
              <div className="space-y-6">
                <OverviewTab agent={agent} />
                <AnalyticsTab agent={agent} />
              </div>
            )}
            {activeTab === 'logs' && <LogsTab agent={agent} />}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
