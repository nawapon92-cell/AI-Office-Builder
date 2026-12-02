import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { INITIAL_AGENTS, WORKFLOW_TEMPLATES } from './data/agents';
import type { Agent } from './data/agents';
import TopBar from './components/TopBar';
import AgentSidebar from './components/AgentSidebar';
import IsometricOffice from './components/IsometricOffice';
import ConfigPanel from './components/ConfigPanel/index';
import HireAgentModal from './components/HireAgentModal';

const STATUS_COLORS: Record<string, string> = {
  working: '#4ade80',
  waiting: '#fbbf24',
  idle: '#60a5fa',
  error: '#f87171',
};

function WorkflowView({
  agents,
  selectedAgent,
  onSelectAgent,
}: {
  agents: Agent[];
  selectedAgent: Agent | null;
  onSelectAgent: (a: Agent) => void;
}) {
  // Build pipelines from the agents' real hand-off connections, so newly hired
  // or deployed agents show up here automatically.
  const targeted = new Set(agents.flatMap(a => a.connectedTo));
  const seen = new Set<string>();
  const chains: string[][] = [];
  const walk = (start: Agent) => {
    const chain: string[] = [];
    let cur: Agent | undefined = start;
    while (cur && !seen.has(cur.id)) {
      seen.add(cur.id);
      chain.push(cur.id);
      const nextId: string | undefined = cur.connectedTo[0];
      cur = nextId ? agents.find(a => a.id === nextId) : undefined;
    }
    if (chain.length) chains.push(chain);
  };
  agents.filter(a => !targeted.has(a.id)).forEach(walk);
  agents.forEach(walk); // any cycles / leftovers

  return (
    <div className="w-full h-full overflow-auto p-8">
      <div className="max-w-4xl mx-auto space-y-12">
        {chains.map((chain, ci) => {
          const chainAgents = chain
            .map(id => agents.find(a => a.id === id))
            .filter(Boolean) as Agent[];
          const first = chainAgents[0];
          const label = chainAgents.length > 1
            ? `${first.department} pipeline · ${chainAgents.length} steps`
            : `${first.department} · works alone`;
          return (
            <div key={ci}>
              <div className="flex items-center gap-3 mb-5">
                <div className="text-xs text-gray-500 uppercase tracking-widest">{label}</div>
                <div className="flex-1 h-px" style={{ background: '#2a3045' }} />
              </div>
              <div className="flex items-center gap-0 flex-wrap">
                {chainAgents.map((agent, i) => (
                  <div key={agent.id} className="flex items-center">
                    <motion.div
                      whileHover={{ y: -4, scale: 1.03 }}
                      onClick={() => onSelectAgent(agent)}
                      className="cursor-pointer rounded-2xl p-3 w-28 text-center"
                      style={{
                        background: selectedAgent?.id === agent.id
                          ? agent.color + '22'
                          : '#1e2436',
                        border: `2px solid ${selectedAgent?.id === agent.id ? agent.color : '#2a3045'}`,
                        boxShadow: selectedAgent?.id === agent.id
                          ? `0 0 20px ${agent.color}33`
                          : 'none',
                        transition: 'all 0.2s ease',
                      }}
                    >
                      <div className="text-3xl mb-2">{agent.emoji}</div>
                      <div className="text-xs font-semibold text-white truncate">
                        {agent.name.split(' ')[0]}
                      </div>
                      <div className="text-xs text-gray-500 truncate">{agent.role.split(' ')[0]}</div>
                      <div className="flex items-center justify-center gap-1 mt-2">
                        <div
                          className="w-1.5 h-1.5 rounded-full pulse-dot"
                          style={{ background: STATUS_COLORS[agent.status] }}
                        />
                        <span className="text-xs capitalize" style={{ color: STATUS_COLORS[agent.status] }}>
                          {agent.status}
                        </span>
                      </div>
                      {agent.status === 'working' && (
                        <div className="mt-2 h-1 rounded-full overflow-hidden" style={{ background: '#2a3045' }}>
                          <motion.div
                            className="h-full rounded-full"
                            style={{ background: agent.color, width: `${agent.progress}%` }}
                          />
                        </div>
                      )}
                    </motion.div>

                    {i < chainAgents.length - 1 && (
                      <div className="flex items-center mx-1">
                        <svg width="36" height="20" viewBox="0 0 44 20">
                          <defs>
                            <marker
                              id={`arr-${ci}-${i}`}
                              viewBox="0 0 10 10"
                              refX="9" refY="5"
                              markerWidth="5" markerHeight="5"
                              orient="auto"
                            >
                              <path d="M 0 0 L 10 5 L 0 10 z" fill={agent.color} opacity="0.7" />
                            </marker>
                          </defs>
                          <line
                            x1="4" y1="10" x2="36" y2="10"
                            stroke={agent.color}
                            strokeWidth="2"
                            strokeOpacity="0.5"
                            strokeDasharray="6,4"
                            className="flow-line"
                            markerEnd={`url(#arr-${ci}-${i})`}
                          />
                        </svg>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function App() {
  const [agents, setAgents] = useState<Agent[]>(INITIAL_AGENTS);
  // Track selection by id so background updates (e.g. a running task) never steal focus
  const [selectedId, setSelectedId] = useState<string | null>(INITIAL_AGENTS[0]?.id ?? null);
  const selectedAgent = agents.find(a => a.id === selectedId) ?? null;
  const setSelectedAgent = (a: Agent) => setSelectedId(a.id);
  const [showHireModal, setShowHireModal] = useState(false);
  const [officeView, setOfficeView] = useState(true);
  const [toast, setToast] = useState<string | null>(null);
  const [showHelp, setShowHelp] = useState(() => {
    try { return localStorage.getItem('aioffice.helpSeen') !== '1'; } catch { return true; }
  });

  const closeHelp = () => {
    setShowHelp(false);
    try { localStorage.setItem('aioffice.helpSeen', '1'); } catch { /* ignore */ }
  };

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3000);
    return () => clearTimeout(t);
  }, [toast]);

  const activeCount = agents.filter(a => a.status === 'working').length;
  const totalCost = agents.reduce((s, a) => s + a.costToday, 0);

  const handleUpdateAgent = (updated: Agent) => {
    setAgents(prev => prev.map(a => a.id === updated.id ? updated : a));
  };

  const handleHireAgent = (newAgent: Agent) => {
    setAgents(prev => [...prev, newAgent]);
    setSelectedAgent(newAgent);
    setToast(`🎉 ${newAgent.name} joined the office — give them a task in the Run tab`);
  };

  const handleDeployTemplate = (templateId: string) => {
    const tpl = WORKFLOW_TEMPLATES.find(t => t.id === templateId);
    if (!tpl) return;
    const stamp = Date.now();
    const ids = tpl.agents.map((_, i) => `${tpl.id}-${stamp}-${i}`);
    const created: Agent[] = tpl.agents.map((role, i) => ({
      id: ids[i],
      name: role,
      role,
      emoji: i === 0 ? tpl.emoji : '🤖',
      avatar: role.charAt(0).toUpperCase(),
      status: 'idle',
      task: 'Ready for first task',
      progress: 0,
      level: 1,
      productivity: 75,
      accuracy: 80,
      costToday: 0,
      tasksCompleted: 0,
      department: tpl.name,
      x: 140 + i * 120,
      y: 380 + (i % 2) * 40,
      color: tpl.color,
      model: 'Claude Sonnet',
      temperature: 0.5,
      maxTokens: 4096,
      memory: 'Session Memory',
      tools: [],
      prompt: `You are the ${role} in the "${tpl.name}" team. ${tpl.description}.`,
      tokenUsage: 0,
      connectedTo: i < ids.length - 1 ? [ids[i + 1]] : [],
    }));
    setAgents(prev => [...prev, ...created]);
    setSelectedAgent(created[0]);
    setOfficeView(false);
    setToast(`✅ ${tpl.name} deployed — ${created.length} agents hired and connected`);
  };

  return (
    <div className="flex flex-col h-screen" style={{ background: '#0f1117' }}>
      <TopBar
        agents={agents}
        activeCount={activeCount}
        totalCost={totalCost}
        onHireAgent={() => setShowHireModal(true)}
        onSelectAgent={setSelectedAgent}
        onShowHelp={() => setShowHelp(true)}
      />

      <div className="flex flex-1 overflow-hidden">
        {/* Left: Agent list sidebar */}
        <div className="w-72 flex-shrink-0 overflow-hidden">
          <AgentSidebar
            agents={agents}
            selectedAgent={selectedAgent}
            onSelectAgent={setSelectedAgent}
            onDeployTemplate={handleDeployTemplate}
            onHireAgent={() => setShowHireModal(true)}
          />
        </div>

        {/* Center: Office */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* View toggle bar */}
          <div
            className="flex items-center gap-2 px-4 py-2 border-b text-xs flex-shrink-0"
            style={{ background: '#161b28', borderColor: '#2a3045' }}
          >
            <button
              onClick={() => setOfficeView(true)}
              className="flex items-center gap-1.5 px-3 py-1 rounded-lg transition-all"
              style={{
                background: officeView ? '#7c3aed33' : 'transparent',
                color: officeView ? '#a855f7' : '#6b7280',
                border: officeView ? '1px solid #7c3aed55' : '1px solid transparent',
              }}
            >
              🏢 Office View
            </button>
            <button
              onClick={() => setOfficeView(false)}
              className="flex items-center gap-1.5 px-3 py-1 rounded-lg transition-all"
              style={{
                background: !officeView ? '#7c3aed33' : 'transparent',
                color: !officeView ? '#a855f7' : '#6b7280',
                border: !officeView ? '1px solid #7c3aed55' : '1px solid transparent',
              }}
            >
              🔀 Workflow View
            </button>
            <div className="flex-1" />
            <span className="text-gray-600 hidden md:block">
              👆 Click any employee to give them a task
            </span>
          </div>

          {/* Canvas area */}
          <div className="flex-1 overflow-hidden relative">
            <AnimatePresence mode="wait">
              {officeView ? (
                <motion.div
                  key="office"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="w-full h-full"
                >
                  <IsometricOffice
                    agents={agents}
                    selectedAgent={selectedAgent}
                    onSelectAgent={setSelectedAgent}
                  />
                </motion.div>
              ) : (
                <motion.div
                  key="workflow"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="w-full h-full"
                >
                  <WorkflowView
                    agents={agents}
                    selectedAgent={selectedAgent}
                    onSelectAgent={setSelectedAgent}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Right: Config panel */}
        <div
          className="flex-shrink-0 overflow-hidden border-l"
          style={{ width: '340px', borderColor: '#2a3045' }}
        >
          <AnimatePresence mode="wait">
            {selectedAgent ? (
              <motion.div
                key={selectedAgent.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.2 }}
                className="h-full"
              >
                <ConfigPanel
                  agent={selectedAgent}
                  agents={agents}
                  onUpdate={handleUpdateAgent}
                />
              </motion.div>
            ) : (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="h-full flex items-center justify-center text-center p-6"
                style={{ background: '#1a1f2e' }}
              >
                <div>
                  <div className="text-4xl mb-3">👆</div>
                  <div className="text-sm text-gray-400 mb-1">Select an Agent</div>
                  <div className="text-xs text-gray-600">
                    Click an employee in the office or from the list to configure them
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            role="status"
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-xl text-sm text-white shadow-2xl"
            style={{ background: '#252d45', border: '1px solid #7c3aed66' }}
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Getting started guide */}
      <AnimatePresence>
        {showHelp && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ background: 'rgba(0,0,0,0.65)', backdropFilter: 'blur(4px)' }}
            onClick={e => { if (e.target === e.currentTarget) closeHelp(); }}
          >
            <motion.div
              initial={{ scale: 0.95, y: 10 }}
              animate={{ scale: 1, y: 0 }}
              className="w-full max-w-md rounded-2xl p-6"
              style={{ background: '#1a1f2e', border: '1px solid #2a3045' }}
            >
              <h2 className="text-lg font-bold text-white mb-1">Welcome to your AI Office 👋</h2>
              <p className="text-sm text-gray-400 mb-5">Three steps is all it takes:</p>
              <ol className="space-y-3 mb-6">
                {[
                  ['👆', 'Pick an employee', 'Click someone in the office or the list on the left.'],
                  ['▶', 'Give them a task', 'Type what you want in the Run tab and press Enter.'],
                  ['⚙️', 'Fine-tune (optional)', 'Change instructions, AI model or tools under Setup.'],
                ].map(([icon, title, desc], i) => (
                  <li key={title} className="flex gap-3 items-start">
                    <div
                      className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ background: '#7c3aed33', color: '#c4b5fd' }}
                    >
                      {icon}
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-white">{i + 1}. {title}</div>
                      <div className="text-xs text-gray-400">{desc}</div>
                    </div>
                  </li>
                ))}
              </ol>
              <p className="text-xs text-gray-500 mb-4">
                Need more staff? Use <span className="text-purple-300">+ Hire Agent</span>, or deploy a ready-made team from the
                <span className="text-gray-300"> Workflows</span> tab. The 🔔 shows who needs your attention.
              </p>
              <button
                onClick={closeHelp}
                autoFocus
                className="w-full py-2.5 rounded-xl font-semibold text-sm text-white"
                style={{ background: 'linear-gradient(135deg, #7c3aed, #a855f7)' }}
              >
                Got it, let's start
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {showHireModal && (
        <HireAgentModal
          onClose={() => setShowHireModal(false)}
          onHire={handleHireAgent}
        />
      )}
    </div>
  );
}

export default App;
