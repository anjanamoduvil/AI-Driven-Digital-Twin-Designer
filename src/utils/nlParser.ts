import { GraphState, IoTNode, Link, NodeKind } from '../types/graph';

const kindKeywords: Record<NodeKind, string[]> = {
  sensor: ['sensor', 'device', 'meter', 'probe'],
  gateway: ['gateway', 'hub', 'broker'],
  edge: ['edge', 'fog', 'on-prem'],
  cloud: ['cloud', 'aws', 'azure', 'gcp', 'remote'],
  database: ['database', 'db', 'storage', 'store'],
  dashboard: ['dashboard', 'ui', 'visualization', 'monitor'],
  actuator: ['actuator', 'control', 'switch'],
  service: ['service', 'api', 'microservice', 'function']
};

function guessKind(label: string): NodeKind {
  const lower = label.toLowerCase();
  for (const [kind, keys] of Object.entries(kindKeywords) as [NodeKind, string[]][]) {
    if (keys.some((k) => lower.includes(k))) {
      return kind;
    }
  }
  return 'service';
}

function generatePositions(count: number): [number, number, number][] {
  const radius = 4.5;
  const positions: [number, number, number][] = [];
  for (let i = 0; i < count; i += 1) {
    const angle = (i / Math.max(count, 1)) * Math.PI * 2;
    positions.push([
      Math.cos(angle) * radius,
      Math.sin(angle) * 1.2 + (i % 2 === 0 ? 0.2 : -0.2),
      Math.sin(angle) * radius
    ]);
  }
  return positions;
}

function extractCandidates(narrative: string): string[] {
  const arrowSplits = narrative.split(/->|➡|→/).map((s) => s.trim());
  if (arrowSplits.length > 1) {
    return arrowSplits.filter(Boolean);
  }
  const matches = narrative.split(/[,.;]/).flatMap((part) => part.split(/and|to|into/i));
  return matches
    .map((s) => s.trim())
    .filter((s) => s.length > 1)
    .map((s) => s.replace(/^(a|an|the)\s+/i, ''))
    .slice(0, 8);
}

export function parseNarrative(narrative: string): GraphState {
  const trimmed = narrative.trim();
  const fallback = [
    'Edge gateway',
    'Sensor cluster',
    'Database store',
    'Dashboard',
    'Alerting service'
  ];
  const labels = (trimmed ? extractCandidates(trimmed) : fallback).filter(Boolean);
  const uniqueLabels = Array.from(new Set(labels));
  const positions = generatePositions(uniqueLabels.length);

  const nodes: IoTNode[] = uniqueLabels.map((label, idx) => ({
    id: `node-${idx}`,
    name: label,
    kind: guessKind(label),
    position: positions[idx] ?? [0, 0, 0],
    description: `Auto-inferred ${guessKind(label)} from narrative.`
  }));

  const links: Link[] = [];
  for (let i = 0; i < nodes.length - 1; i += 1) {
    links.push({
      id: `link-${i}`,
      from: nodes[i].id,
      to: nodes[i + 1].id,
      bandwidth: 'auto',
      animated: true,
      status: 'ok'
    });
  }

  return {
    nodes,
    links,
    narrative: trimmed || 'Auto-generated starter topology'
  };
}
