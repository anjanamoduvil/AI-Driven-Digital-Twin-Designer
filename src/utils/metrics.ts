import { GraphState, LinkMetric, NodeMetric } from '../types/graph';

function statusFromLatency(latencyMs: number): 'ok' | 'warn' | 'error' {
  if (latencyMs < 80) return 'ok';
  if (latencyMs < 140) return 'warn';
  return 'error';
}

export function generateMetrics(graph: GraphState): {
  nodeMetrics: Record<string, NodeMetric>;
  linkMetrics: Record<string, LinkMetric>;
} {
  const nodeMetrics: Record<string, NodeMetric> = {};
  const linkMetrics: Record<string, LinkMetric> = {};

  graph.nodes.forEach((n, idx) => {
    const throughput = 100 + (idx * 37) % 120; // deterministic pseudo-random
    const latencyMs = 50 + ((idx * 53) % 120);
    nodeMetrics[n.id] = {
      throughput,
      latencyMs,
      status: statusFromLatency(latencyMs)
    };
  });

  graph.links.forEach((l, idx) => {
    const throughput = 120 + (idx * 61) % 150;
    const latencyMs = 40 + ((idx * 47) % 130);
    linkMetrics[l.id] = {
      throughput,
      latencyMs,
      status: statusFromLatency(latencyMs)
    };
  });

  return { nodeMetrics, linkMetrics };
}
