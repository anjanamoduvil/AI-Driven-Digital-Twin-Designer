import { IoTNode, Link } from '../types/graph';

export function validateGraph(nodes: IoTNode[], links: Link[]) {
  const errors: string[] = [];
  const warnings: string[] = [];
  const info: string[] = [];

  const nodeIds = new Set(nodes.map((n) => n.id));
  const nameSet = new Set<string>();

  nodes.forEach((n) => {
    if (nameSet.has(n.name.toLowerCase())) {
      warnings.push(`Duplicate node name: ${n.name}`);
    }
    nameSet.add(n.name.toLowerCase());
  });

  links.forEach((l) => {
    if (!nodeIds.has(l.from) || !nodeIds.has(l.to)) {
      errors.push(`Link ${l.id} references missing node(s).`);
    }
    if (l.from === l.to) {
      warnings.push(`Link ${l.id} loops to itself.`);
    }
  });

  if (links.length === 0) {
    warnings.push('No connections defined. Add links to simulate data flow.');
  }

  if (nodes.length > 0 && links.length > 0) {
    info.push('Topology looks defined; run deeper checks when backend AI is connected.');
  }

  return { errors, warnings, info };
}
