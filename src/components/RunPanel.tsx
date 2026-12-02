import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Agent } from '../data/agents';

interface Props {
  agent: Agent;
  onStatusChange: (agent: Agent) => void;
}

interface OutputLine {
  id: number;
  type: 'system' | 'thinking' | 'tool' | 'output' | 'success' | 'error';
  text: string;
  timestamp: string;
}

const TASK_SCRIPTS: Record<string, string[][]> = {
  'Research Analyst': [
    ['system', 'Initializing Research Agent...'],
    ['system', 'Loading knowledge base (147 chunks)'],
    ['tool', '🔍 Google Search: "AI market trends 2026"'],
    ['thinking', 'Analyzing search results from 12 sources...'],
    ['tool', '🕷️ Scraping: techcrunch.com/ai-report-2026'],
    ['thinking', 'Cross-referencing data points...'],
    ['tool', '📊 Google Sheets: Writing data to "Market Analysis"'],
    ['output', '## Research Report\n\nKey findings:\n• AI market projected at $847B by 2026\n• Agent-based systems growing 340% YoY\n• Top players: OpenAI, Anthropic, Google DeepMind'],
    ['success', 'Task completed — 203 tokens used — $0.04'],
  ],
  'Content Creator': [
    ['system', 'Content Creator Agent starting...'],
    ['system', 'Loading style guidelines & brand voice'],
    ['thinking', 'Analyzing research input from Research Agent...'],
    ['tool', '🔍 Google Search: "AI content best practices"'],
    ['thinking', 'Drafting article structure...'],
    ['output', '# The Rise of AI Agents in 2026\n\nThe landscape of artificial intelligence has fundamentally shifted...\n\n## Key Trends\n1. Multi-agent collaboration\n2. Real-time adaptation\n3. Cost efficiency improvements'],
    ['tool', '🎨 Image Generator: "futuristic AI office illustration"'],
    ['success', 'Article drafted — 1,240 words — $0.12'],
  ],
  'Sales Representative': [
    ['system', 'Sales Agent initializing...'],
    ['system', 'Loading CRM data — 2,847 contacts'],
    ['tool', '👥 CRM: Fetching hot leads (score > 80)'],
    ['thinking', 'Analyzing lead profiles...'],
    ['output', 'Top 3 Leads:\n• Acme Corp — Score: 94 — Budget: $50K\n• TechStart Inc — Score: 88 — Budget: $25K\n• GrowthCo — Score: 82 — Budget: $35K'],
    ['tool', '📧 Email: Sending personalized outreach x3'],
    ['thinking', 'Personalizing message for each prospect...'],
    ['tool', '👥 CRM: Updating lead status & next steps'],
    ['success', '3 emails sent — Pipeline: $110K — $0.08'],
  ],
  'Customer Support': [
    ['system', 'Support Agent online...'],
    ['system', 'Loading ticket queue — 12 open tickets'],
    ['tool', '👥 CRM: Fetching ticket #4821 details'],
    ['thinking', 'Understanding customer issue...'],
    ['tool', '📚 Knowledge Base: Searching "payment gateway error"'],
    ['output', 'Resolution for Ticket #4821:\n\nCustomer Issue: Payment declined on checkout\nRoot Cause: Expired card on file\nSolution: Sent password reset + payment update link\nStatus: RESOLVED ✓'],
    ['tool', '📧 Email: Sending resolution confirmation'],
    ['tool', '👥 CRM: Closing ticket — CSAT survey sent'],
    ['success', 'Ticket resolved in 2.3s — CSAT: 5/5 — $0.02'],
  ],
  'default': [
    ['system', 'Agent initializing...'],
    ['system', 'Loading context and tools...'],
    ['thinking', 'Processing task parameters...'],
    ['tool', '🔧 Executing primary task...'],
    ['thinking', 'Analyzing results...'],
    ['output', 'Task execution complete.\n\nAll objectives have been met successfully.\nResults have been saved and forwarded.'],
    ['success', 'Task completed successfully — $0.06'],
  ],
};

const TASK_SUGGESTIONS: Record<string, string[]> = {
  'Research Analyst': ['Research AI market trends', 'Compare top 3 competitors', 'Summarize latest news'],
  'Content Creator': ['Write a blog post', 'Draft 5 social captions', 'Write a newsletter'],
  'Sales Representative': ['Email my hottest leads', 'Follow up last week\'s demos', 'Update the pipeline'],
  'Customer Support': ['Answer open tickets', 'Summarize today\'s complaints', 'Draft FAQ answers'],
  'default': ['Do your current task', 'Summarize what you did today', 'Prepare a status report'],
};

const LINE_COLORS: Record<string, string> = {
  system: '#6b7280',
  thinking: '#a855f7',
  tool: '#60a5fa',
  output: '#e2e8f0',
  success: '#4ade80',
  error: '#f87171',
};

const LINE_PREFIXES: Record<string, string> = {
  system: '⚙ ',
  thinking: '💭 ',
  tool: '',
  output: '',
  success: '✓ ',
  error: '✗ ',
};

export default function RunPanel({ agent, onStatusChange }: Props) {
  const [running, setRunning] = useState(false);
  const [lines, setLines] = useState<OutputLine[]>([]);
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);
  const [taskText, setTaskText] = useState('');
  const stopRef = useRef(false);
  const suggestions = TASK_SUGGESTIONS[agent.role] || TASK_SUGGESTIONS['default'];
  const outputRef = useRef<HTMLDivElement>(null);
  const lineId = useRef(0);

  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [lines]);

  const getScript = () => {
    return TASK_SCRIPTS[agent.role] || TASK_SCRIPTS['default'];
  };

  const handleRun = async () => {
    if (running) return;
    setRunning(true);
    setDone(false);
    setLines([]);
    setProgress(0);
    stopRef.current = false;

    const task = taskText.trim() || agent.task;
    onStatusChange({ ...agent, status: 'working', progress: 0, task });

    const script: string[][] = [['system', `Task: ${task}`], ...getScript()];
    const totalSteps = script.length;

    for (let i = 0; i < script.length; i++) {
      const [type, text] = script[i];
      await new Promise(r => setTimeout(r, 400 + Math.random() * 600));
      if (stopRef.current) return;

      const now = new Date();
      const timestamp = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}:${now.getSeconds().toString().padStart(2, '0')}`;

      setLines(prev => [...prev, {
        id: lineId.current++,
        type: type as OutputLine['type'],
        text,
        timestamp,
      }]);

      const pct = Math.round(((i + 1) / totalSteps) * 100);
      setProgress(pct);
      onStatusChange({ ...agent, status: 'working', progress: pct, task });
    }

    setRunning(false);
    setDone(true);
    setTaskText('');
    onStatusChange({
      ...agent,
      status: 'idle',
      progress: 100,
      task: `Done: ${task}`,
      tasksCompleted: agent.tasksCompleted + 1,
    });
  };

  const handleStop = () => {
    stopRef.current = true;
    setRunning(false);
    setLines(prev => [...prev, {
      id: lineId.current++,
      type: 'error',
      text: 'Task stopped by user',
      timestamp: new Date().toTimeString().slice(0, 8),
    }]);
    onStatusChange({ ...agent, status: 'idle', progress: 0 });
  };

  return (
    <div className="flex flex-col gap-3">
      {/* Error banner with one-click fix */}
      {agent.status === 'error' && !running && (
        <div
          className="rounded-xl p-3 text-xs flex items-center gap-2"
          style={{ background: '#f8717118', border: '1px solid #f8717144', color: '#fca5a5' }}
        >
          <span className="text-base">⚠️</span>
          <span className="flex-1">{agent.task}</span>
          <button
            onClick={handleRun}
            className="px-2.5 py-1 rounded-lg font-semibold"
            style={{ background: '#f8717133', color: '#fecaca' }}
          >
            Retry
          </button>
        </div>
      )}

      {/* Task input */}
      <div>
        <label htmlFor="task-input" className="text-xs text-gray-400 mb-1.5 block">
          What should {agent.name.split(' ')[0]} do?
        </label>
        <textarea
          id="task-input"
          value={taskText}
          onChange={e => setTaskText(e.target.value)}
          onKeyDown={e => {
            if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleRun(); }
          }}
          disabled={running}
          rows={2}
          placeholder={`e.g. ${suggestions[0]} (or leave empty for: ${agent.task})`}
          className="w-full px-3 py-2 rounded-xl text-sm text-white outline-none resize-none disabled:opacity-60 focus:ring-2"
          style={{ background: '#252d45', border: '1px solid #2a3045', ['--tw-ring-color' as string]: agent.color + '88' }}
        />
        <div className="flex flex-wrap gap-1.5 mt-2">
          {suggestions.map(sug => (
            <button
              key={sug}
              onClick={() => setTaskText(sug)}
              disabled={running}
              className="text-xs px-2.5 py-1 rounded-full transition-colors hover:text-white disabled:opacity-50"
              style={{ background: agent.color + '18', color: agent.color, border: `1px solid ${agent.color}33` }}
            >
              {sug}
            </button>
          ))}
        </div>
      </div>

      {/* Run controls */}
      <div className="flex gap-2">
        <motion.button
          onClick={handleRun}
          disabled={running}
          whileHover={{ scale: running ? 1 : 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-semibold text-sm transition-all disabled:opacity-60"
          style={{
            background: running
              ? 'linear-gradient(135deg, #374151, #4b5563)'
              : `linear-gradient(135deg, ${agent.color}, ${agent.color}cc)`,
            color: 'white',
            boxShadow: running ? 'none' : `0 0 20px ${agent.color}44`,
          }}
        >
          {running ? (
            <>
              <span className="inline-block spin-slow">⚙️</span>
              <span>Running...</span>
            </>
          ) : (
            <>
              <span>▶</span>
              <span>{taskText.trim() ? 'Run task' : 'Run current task'}</span>
            </>
          )}
        </motion.button>

        {running && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            onClick={handleStop}
            className="px-4 py-3 rounded-xl text-sm font-semibold transition-all hover:opacity-90"
            style={{ background: '#f8717133', color: '#f87171', border: '1px solid #f8717155' }}
          >
            ■ Stop
          </motion.button>
        )}

        {lines.length > 0 && !running && (
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onClick={() => { setLines([]); setDone(false); setProgress(0); }}
            className="px-4 py-3 rounded-xl text-sm text-gray-500 hover:text-gray-300 transition-colors"
            style={{ background: '#252d45', border: '1px solid #2a3045' }}
          >
            Clear
          </motion.button>
        )}
      </div>

      {/* Progress bar */}
      {(running || done) && (
        <div>
          <div className="flex justify-between text-xs text-gray-500 mb-1">
            <span>{running ? 'Executing...' : done ? 'Completed' : ''}</span>
            <span>{progress}%</span>
          </div>
          <div className="h-2 rounded-full overflow-hidden" style={{ background: '#252d45' }}>
            <motion.div
              className="h-full rounded-full"
              style={{
                background: done
                  ? 'linear-gradient(90deg, #4ade80, #86efac)'
                  : `linear-gradient(90deg, ${agent.color}, ${agent.color}aa)`,
              }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </div>
      )}

      {/* Output terminal */}
      <AnimatePresence>
        {lines.length > 0 && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="rounded-xl overflow-hidden"
            style={{ border: '1px solid #2a3045' }}
          >
            {/* Terminal header */}
            <div
              className="flex items-center gap-2 px-3 py-2 border-b"
              style={{ background: '#161b28', borderColor: '#2a3045' }}
            >
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500 opacity-70" />
                <div className="w-3 h-3 rounded-full bg-yellow-500 opacity-70" />
                <div className="w-3 h-3 rounded-full bg-green-500 opacity-70" />
              </div>
              <span className="text-xs text-gray-500 flex-1 text-center font-mono">
                {agent.name} — Task Output
              </span>
              {running && (
                <div className="w-2 h-2 rounded-full bg-green-400 pulse-dot" />
              )}
            </div>

            {/* Terminal body */}
            <div
              ref={outputRef}
              className="p-3 space-y-1 overflow-y-auto font-mono text-xs"
              style={{
                background: '#0a0e1a',
                maxHeight: '320px',
                minHeight: '120px',
              }}
            >
              {lines.map(line => (
                <motion.div
                  key={line.id}
                  initial={{ opacity: 0, x: -4 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.15 }}
                >
                  {line.type === 'output' ? (
                    <div className="my-2 p-3 rounded-lg" style={{ background: '#1e2436', border: '1px solid #2a3045' }}>
                      {line.text.split('\n').map((l, i) => (
                        <div key={i} style={{ color: '#e2e8f0', lineHeight: '1.6' }}>{l}</div>
                      ))}
                    </div>
                  ) : (
                    <div className="flex gap-2">
                      <span className="text-gray-600 flex-shrink-0">{line.timestamp}</span>
                      <span style={{ color: LINE_COLORS[line.type] }}>
                        {LINE_PREFIXES[line.type]}{line.text}
                      </span>
                    </div>
                  )}
                </motion.div>
              ))}

              {/* Blinking cursor while running */}
              {running && (
                <div className="flex gap-2">
                  <span className="text-gray-600">{new Date().toTimeString().slice(0, 8)}</span>
                  <span className="text-purple-400 animate-pulse">█</span>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Empty state */}
      {lines.length === 0 && !running && (
        <div
          className="rounded-xl p-6 text-center"
          style={{ background: '#252d45', border: '1px dashed #2a3045' }}
        >
          <div className="text-3xl mb-2">▶</div>
          <div className="text-sm text-gray-400 mb-1">Ready to run</div>
          <div className="text-xs text-gray-600">
            Type a task above (or pick a suggestion) and press Enter
          </div>
        </div>
      )}
    </div>
  );
}
