import { FormEvent, useMemo, useState } from 'react';
import useGraphStore from '../state/useGraphStore';

type Suggestion = {
  title: string;
  narrative: string;
  rationale: string;
};

function summarizeSuggestions(items: Suggestion[]) {
  if (!items.length) return '';
  const lines = items.map((s, idx) => `${idx + 1}) ${s.title}: ${s.rationale}`).join('\n');
  return `Here are ways to connect it:\n${lines}\nPick one and I will lay out the 3D view and analyze the connections.`;
}

function detectDomain(text: string) {
  const lower = text.toLowerCase();
  if (/(farm|agri|crop|field|irrig)/.test(lower)) {
    return {
      sensor: 'Soil sensors',
      gateway: 'LoRaWAN gateway',
      dashboard: 'Farmer dashboard',
      actuator: 'Pump actuator'
    };
  }
  if (/(factory|plant|robot|assembly)/.test(lower)) {
    return {
      sensor: 'Industrial sensors',
      gateway: 'MQTT gateway',
      dashboard: 'Operations dashboard',
      actuator: 'Machine actuator'
    };
  }
  if (/(energy|grid|meter|solar|ev)/.test(lower)) {
    return {
      sensor: 'Energy meters',
      gateway: 'Secure gateway',
      dashboard: 'Energy dashboard',
      actuator: 'Load controller'
    };
  }
  return {
    sensor: 'IoT sensors',
    gateway: 'Edge gateway',
    dashboard: 'System dashboard',
    actuator: 'Actuator'
  };
}

function buildSuggestions(prompt: string): Suggestion[] {
  const domain = detectDomain(prompt);
  const base = `${domain.sensor} -> ${domain.gateway}`;

  return [
    {
      title: 'Balanced edge + cloud',
      narrative: `${base} -> Edge analytics -> Cloud database -> ${domain.dashboard} -> Alerting service`,
      rationale: 'Keeps low-latency processing at the edge while storing and visualizing centrally.'
    },
    {
      title: 'Cloud-first managed',
      narrative: `${base} -> Cloud ingestion -> Data lake -> ${domain.dashboard}`,
      rationale: 'Simpler operations with managed ingestion and storage; good when latency is relaxed.'
    },
    {
      title: 'Closed-loop control',
      narrative: `${base} -> Edge rules engine -> ${domain.actuator} -> ${domain.dashboard}`,
      rationale: 'Adds an explicit control path so you can automate responses (e.g., pump/relay commands).'
    }
  ];
}

function PromptPanel() {
  const parseAndSet = useGraphStore((state) => state.parseAndSet);
  const refreshMetrics = useGraphStore((state) => state.refreshMetrics);
  const setShowMetrics = useGraphStore((state) => state.setShowMetrics);
  const currentNarrative = useGraphStore((state) => state.narrative);

  const [input, setInput] = useState(currentNarrative || '');
  const [messages, setMessages] = useState<
    { role: 'assistant' | 'user'; content: string }[]
  >([
    {
      role: 'assistant',
      content:
        'Tell me what you want to build. I will propose connection options and, once you confirm, I will generate the 3D model and validate the links.'
    }
  ]);

  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);

  const assistantSummary = useMemo(() => summarizeSuggestions(suggestions), [suggestions]);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const trimmed = input.trim() || 'IoT system with sensors to gateway, edge, cloud, dashboard';
    const nextSuggestions = buildSuggestions(trimmed);
    const summary = summarizeSuggestions(nextSuggestions) || 'Let me suggest some topologies.';
    setSuggestions(nextSuggestions);
    setMessages((prev) => [
      ...prev,
      { role: 'user', content: trimmed },
      { role: 'assistant', content: summary }
    ]);
  };

  const applySuggestion = (s: Suggestion) => {
    parseAndSet(s.narrative);
    refreshMetrics();
    setShowMetrics(true);
    setMessages((prev) => [
      ...prev,
      { role: 'assistant', content: `Building the 3D model for "${s.title}" and validating links now.` }
    ]);
  };

  const quickPrompts = [
    'Smart farm with soil sensors and irrigation pumps',
    'Factory line monitoring with robots and alerting',
    'Energy meters sending data for forecasting'
  ];

  return (
    <div className="panel">
      <h2>Chat with the IoT designer</h2>
      <p>Ask in plain language. I will suggest connection patterns and, with your OK, generate the 3D model and analysis.</p>

      <div className="chat-window">
        {messages.map((m, idx) => (
          <div
            key={idx}
            className={m.role === 'assistant' ? 'chat-bubble assistant' : 'chat-bubble user'}
          >
            <strong>{m.role === 'assistant' ? 'Assistant' : 'You'}:</strong> {m.content}
          </div>
        ))}
        {assistantSummary && (
          <div className="chat-bubble assistant">
            <strong>Assistant:</strong>
            <div style={{ whiteSpace: 'pre-wrap' }}>{assistantSummary}</div>
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit}>
        <textarea
          className="textarea"
          placeholder="e.g., I need a smart agriculture setup with pumps that turn on automatically."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <div className="button-row" style={{ flexWrap: 'wrap', gap: 8 }}>
          {quickPrompts.map((qp) => (
            <button
              key={qp}
              type="button"
              className="button tertiary"
              onClick={() => setInput(qp)}
            >
              {qp}
            </button>
          ))}
        </div>
        <div className="button-row">
          <button type="submit" className="button">
            Ask assistant
          </button>
        </div>
      </form>

      {suggestions.length > 0 && (
        <div className="suggestions">
          {suggestions.map((s) => (
            <div key={s.title} className="suggestion-card">
              <div className="suggestion-title">{s.title}</div>
              <div className="suggestion-body">{s.rationale}</div>
              <div className="suggestion-narrative">{s.narrative}</div>
              <div className="button-row">
                <button type="button" className="button" onClick={() => applySuggestion(s)}>
                  Build 3D model & analyze
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default PromptPanel;
